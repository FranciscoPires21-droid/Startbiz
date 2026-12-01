import React, { useEffect, useState, useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  Edit3,
  Layers,
  Plus,
  Printer,
  Repeat,
  RotateCcw,
  Sparkles,
  Target,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import {
  AppLanguage,
  CalendarSettings,
  CalendarTaskId,
  DeviceMode,
  ExperienceMode,
  ScheduledCalendarBlock,
  ThemeMode,
} from '../types';
import {
  CALENDAR_TASK_BLOCKS,
  ESSENTIAL_TASK_IDS,
  WEEK_DAYS,
  getHighlightedHourSlot,
  getTimeSlotsForRange,
  getWeekDayDateLabels,
} from '../data/calendarTasks';
import { t } from '../i18n/translations';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { exportCalendarPng } from '../utils/calendarExporter';
import { generateCalendarFromFreeHours } from '../utils/calendarGenerator';
import { buildBlocksFromModalSave, resolveBlockVisual } from '../utils/calendarHelpers';
import { KIDS_CALENDAR_GUIDE } from '../data/kidsModeContent';
import { DynamicIcon } from './DynamicIcon';
import { CalendarTaskModal } from './CalendarTaskModal';
import { ConfirmDialog } from './ConfirmDialog';
import { Button, Card, Modal, Select } from './ui';

interface CalendarBuilderViewProps {
  initialBlocks: ScheduledCalendarBlock[];
  initialCalendarSettings?: CalendarSettings;
  companyName: string;
  language: AppLanguage;
  theme: ThemeMode;
  deviceMode: DeviceMode;
  experienceMode: ExperienceMode;
  onConfirmCalendar: (
    blocks: ScheduledCalendarBlock[],
    calendarSettings: CalendarSettings
  ) => void;
  onBackToLanding: () => void;
  isEditingExisting?: boolean;
  autoOpenGenerator?: boolean;
  onConsumeAutoOpenGenerator?: () => void;
}

type DragPayload =
  | { source: 'palette'; taskTypeId: CalendarTaskId }
  | { source: 'grid'; instanceId: string };

export const CalendarBuilderView: React.FC<CalendarBuilderViewProps> = ({
  initialBlocks,
  initialCalendarSettings,
  companyName,
  language,
  theme,
  deviceMode,
  experienceMode,
  onConfirmCalendar,
  isEditingExisting = false,
  autoOpenGenerator = false,
  onConsumeAutoOpenGenerator,
}) => {
  const strings = t(language);
  const isMobile = useIsMobileViewport(deviceMode);
  const isKidsMode = experienceMode === 'kids';

  const [placedBlocks, setPlacedBlocks] = useState<ScheduledCalendarBlock[]>(
    initialBlocks || []
  );
  const [calendarSettings, setCalendarSettings] = useState<CalendarSettings>(
    initialCalendarSettings || { startHour: 8, endHour: 20 }
  );
  const [selectedPaletteTask, setSelectedPaletteTask] = useState<CalendarTaskId | null>(
    'company_identity'
  );
  const [selectedMobileDay, setSelectedMobileDay] = useState<number>(0);
  const [dragOverCell, setDragOverCell] = useState<string | null>(null);
  const [activeDrag, setActiveDrag] = useState<DragPayload | null>(null);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState<ScheduledCalendarBlock | null>(null);
  const [modalDefaultSlot, setModalDefaultSlot] = useState<string>('09:00');
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  // Gerar Calendário automático pelas horas livres
  const [generateModalOpen, setGenerateModalOpen] = useState(false);
  const [freeDays, setFreeDays] = useState<number[]>([0, 1, 2, 3, 4]);
  const [freeStartHour, setFreeStartHour] = useState<number>(17);
  const [freeEndHour, setFreeEndHour] = useState<number>(20);
  const [maxTasksPerDay, setMaxTasksPerDay] = useState<number>(2);
  const [includeOptionals, setIncludeOptionals] = useState<boolean>(true);
  const [generateMode, setGenerateMode] = useState<'replace' | 'merge'>('replace');
  const [generatorFeedback, setGeneratorFeedback] = useState<string | null>(null);
  const [showMobileMoreActions, setShowMobileMoreActions] = useState(false);

  useEffect(() => {
    if (autoOpenGenerator) {
      setGeneratorFeedback(null);
      setGenerateModalOpen(true);
      onConsumeAutoOpenGenerator?.();
    }
  }, [autoOpenGenerator, onConsumeAutoOpenGenerator]);

  const timeSlots = useMemo(
    () => getTimeSlotsForRange(calendarSettings.startHour, calendarSettings.endHour),
    [calendarSettings]
  );

  const weekDateLabels = useMemo(() => getWeekDayDateLabels(language), [language]);
  const highlightedSlot = useMemo(() => getHighlightedHourSlot(timeSlots), [timeSlots]);

  const placedEssentialIds = useMemo(() => {
    const set = new Set<CalendarTaskId>();
    placedBlocks.forEach((b) => {
      if (b.taskTypeId !== 'custom' && ESSENTIAL_TASK_IDS.includes(b.taskTypeId)) {
        set.add(b.taskTypeId);
      }
    });
    return set;
  }, [placedBlocks]);

  const missingEssentialBlocks = useMemo(() => {
    return CALENDAR_TASK_BLOCKS.filter(
      (def) => def.isEssential && !placedEssentialIds.has(def.id)
    );
  }, [placedEssentialIds]);

  const isCalendarValid = missingEssentialBlocks.length === 0;

  const blockCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    placedBlocks.forEach((b) => {
      counts[b.taskTypeId] = (counts[b.taskTypeId] || 0) + 1;
    });
    return counts;
  }, [placedBlocks]);

  const completedCount = useMemo(
    () => placedBlocks.filter((b) => Boolean(b.completed)).length,
    [placedBlocks]
  );

  const essentialPct = Math.round(
    (placedEssentialIds.size / ESSENTIAL_TASK_IDS.length) * 100
  );

  const completionPct =
    placedBlocks.length > 0
      ? Math.round((completedCount / placedBlocks.length) * 100)
      : essentialPct;

  const addBlockToCell = (
    taskTypeId: CalendarTaskId,
    dayIndex: number,
    timeSlot: string
  ) => {
    const newBlock: ScheduledCalendarBlock = {
      instanceId: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      taskTypeId,
      dayIndex,
      timeSlot,
      durationMinutes: 60,
      repeatRule: 'none',
      completed: false,
    };
    setPlacedBlocks((prev) => [...prev, newBlock]);
  };

  const moveBlockToCell = (
    instanceId: string,
    dayIndex: number,
    timeSlot: string
  ) => {
    setPlacedBlocks((prev) =>
      prev.map((b) =>
        b.instanceId === instanceId ? { ...b, dayIndex, timeSlot } : b
      )
    );
  };

  const toggleBlockComplete = (instanceId: string) => {
    setPlacedBlocks((prev) =>
      prev.map((b) =>
        b.instanceId === instanceId
          ? {
              ...b,
              completed: !b.completed,
              completedAt: !b.completed ? new Date().toISOString() : undefined,
            }
          : b
      )
    );
  };

  const removeBlock = (instanceId: string) => {
    setPlacedBlocks((prev) => prev.filter((b) => b.instanceId !== instanceId));
  };

  const handlePaletteDragStart = (
    e: React.DragEvent,
    taskTypeId: CalendarTaskId
  ) => {
    const payload: DragPayload = { source: 'palette', taskTypeId };
    setActiveDrag(payload);
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleGridDragStart = (e: React.DragEvent, instanceId: string) => {
    const payload: DragPayload = { source: 'grid', instanceId };
    setActiveDrag(payload);
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleCellDrop = (
    e: React.DragEvent,
    dayIndex: number,
    timeSlot: string
  ) => {
    e.preventDefault();
    setDragOverCell(null);

    let payload: DragPayload | null = activeDrag;
    try {
      const raw = e.dataTransfer.getData('application/json');
      if (raw) {
        payload = JSON.parse(raw) as DragPayload;
      }
    } catch {
      // Fallback
    }

    if (!payload) return;

    if (payload.source === 'palette') {
      addBlockToCell(payload.taskTypeId, dayIndex, timeSlot);
    } else if (payload.source === 'grid') {
      moveBlockToCell(payload.instanceId, dayIndex, timeSlot);
    }
    setActiveDrag(null);
  };

  const handleCellClick = (dayIndex: number, timeSlot: string) => {
    if (selectedPaletteTask) {
      addBlockToCell(selectedPaletteTask, dayIndex, timeSlot);
    }
  };

  const handleDownload = async () => {
    setExportError(null);
    const res = await exportCalendarPng({
      blocks: placedBlocks,
      companyName,
      language,
      theme,
      calendarSettings,
    });
    if (!res.ok) {
      setExportError(res.error || 'Não foi possível exportar o calendário em PNG.');
    }
  };

  const essentialBlocks = CALENDAR_TASK_BLOCKS.filter((b) => b.isEssential);
  const optionalBlocks = CALENDAR_TASK_BLOCKS.filter((b) => !b.isEssential);

  return (
    <div
      className={`w-full mx-auto px-4 py-6 space-y-5 ${
        isMobile ? 'max-w-md pb-24' : 'sm:px-6 lg:px-8 max-w-[1440px]'
      }`}
    >
      {/* Barra de Ações do Calendário (sem o título "Cria o teu Calendário") */}
      {isMobile ? (
        <div className="print:hidden space-y-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300 leading-snug">
              {strings.calendarBuilderHint}
            </p>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            data-testid="btn-open-generate-calendar"
            onClick={() => {
              setGeneratorFeedback(null);
              setGenerateModalOpen(true);
            }}
            leftIcon={<Wand2 className="w-4 h-4" />}
          >
            Gerar Calendário
          </Button>

          <Button
            id="btn-confirm-calendar"
            variant={isCalendarValid ? 'secondary' : 'ghost'}
            size="md"
            fullWidth
            disabled={!isCalendarValid}
            onClick={() => onConfirmCalendar(placedBlocks, calendarSettings)}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="min-h-[44px] border border-zinc-200 dark:border-zinc-800"
          >
            {isEditingExisting ? strings.saveAndReturn : strings.goToHome}
          </Button>

          <div>
            <button
              type="button"
              onClick={() => setShowMobileMoreActions((prev) => !prev)}
              aria-expanded={showMobileMoreActions}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] text-xs font-semibold text-zinc-700 dark:text-zinc-200 flex items-center justify-between cursor-pointer"
            >
              <span>Mais opções do calendário</span>
              <ChevronDown
                className={`w-4 h-4 text-zinc-400 transition-transform ${
                  showMobileMoreActions ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showMobileMoreActions && (
              <div className="mt-2 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] space-y-2">
                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  data-testid="btn-instant-week-preset"
                  onClick={() => {
                    const res = generateCalendarFromFreeHours({
                      freeDays: [0, 1, 2, 3, 4],
                      freeStartHour: 9,
                      freeEndHour: 17,
                      maxTasksPerDay: 2,
                      includeOptionals: false,
                      mode: 'replace',
                      existingBlocks: placedBlocks,
                    });
                    setPlacedBlocks(res.blocks);
                    setCalendarSettings(res.calendarSettings);
                    setGeneratorFeedback(
                      `Semana preenchida em 1 clique com ${res.placedCount} blocos essenciais.`
                    );
                    setShowMobileMoreActions(false);
                  }}
                  leftIcon={<Zap className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />}
                  className="min-h-[44px]"
                >
                  {strings.quickCalendarPreset}
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  data-testid="btn-new-custom-task"
                  onClick={() => {
                    setEditingBlock(null);
                    setModalDefaultSlot(timeSlots[1] || timeSlots[0] || '09:00');
                    setTaskModalOpen(true);
                    setShowMobileMoreActions(false);
                  }}
                  leftIcon={<Plus className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />}
                  className="min-h-[44px]"
                >
                  {strings.addCustomTask}
                </Button>

                {placedBlocks.length > 0 && (
                  <>
                    <Button
                      variant="secondary"
                      size="md"
                      fullWidth
                      data-testid="btn-download-calendar-builder"
                      onClick={handleDownload}
                      leftIcon={<Download className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />}
                      className="min-h-[44px]"
                    >
                      {strings.downloadCalendar}
                    </Button>

                    <Button
                      variant="ghost"
                      size="md"
                      fullWidth
                      onClick={() => {
                        setShowMobileMoreActions(false);
                        setConfirmClearOpen(true);
                      }}
                      leftIcon={<RotateCcw className="w-4 h-4" />}
                      className="min-h-[44px]"
                    >
                      {strings.clear}
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="print:hidden flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {strings.calendarBuilderHint}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Button
              variant="primary"
              size="md"
              data-testid="btn-open-generate-calendar"
              onClick={() => {
                setGeneratorFeedback(null);
                setGenerateModalOpen(true);
              }}
              leftIcon={<Wand2 className="w-4 h-4" />}
            >
              Gerar Calendário
            </Button>

            <Button
              variant="secondary"
              size="md"
              data-testid="btn-instant-week-preset"
              onClick={() => {
                const res = generateCalendarFromFreeHours({
                  freeDays: [0, 1, 2, 3, 4],
                  freeStartHour: 9,
                  freeEndHour: 17,
                  maxTasksPerDay: 2,
                  includeOptionals: false,
                  mode: 'replace',
                  existingBlocks: placedBlocks,
                });
                setPlacedBlocks(res.blocks);
                setCalendarSettings(res.calendarSettings);
                setGeneratorFeedback(
                  `Semana preenchida em 1 clique com ${res.placedCount} blocos essenciais.`
                );
              }}
              leftIcon={<Zap className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />}
            >
              {strings.quickCalendarPreset}
            </Button>

            <Button
              variant="secondary"
              size="md"
              data-testid="btn-new-custom-task"
              onClick={() => {
                setEditingBlock(null);
                setModalDefaultSlot(timeSlots[1] || timeSlots[0] || '09:00');
                setTaskModalOpen(true);
              }}
              leftIcon={<Plus className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />}
            >
              {strings.addCustomTask}
            </Button>

            {placedBlocks.length > 0 && (
              <>
                <Button
                  variant="secondary"
                  size="md"
                  data-testid="btn-download-calendar-builder"
                  onClick={handleDownload}
                  leftIcon={<Download className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
                  title={strings.downloadCalendar}
                >
                  <span className="hidden sm:inline">{strings.downloadCalendar}</span>
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => window.print()}
                  leftIcon={<Printer className="w-3.5 h-3.5" />}
                  className="hidden md:inline-flex"
                  title={strings.printCalendar}
                >
                  {strings.printCalendar}
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  onClick={() => setConfirmClearOpen(true)}
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  title={strings.clear}
                >
                  <span className="hidden xl:inline">{strings.clear}</span>
                </Button>
              </>
            )}

            <Button
              id="btn-confirm-calendar"
              variant={isCalendarValid ? 'primary' : 'secondary'}
              size="md"
              disabled={!isCalendarValid}
              onClick={() => onConfirmCalendar(placedBlocks, calendarSettings)}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {isEditingExisting ? strings.saveAndReturn : strings.goToHome}
            </Button>
          </div>
        </div>
      )}

      {exportError && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{exportError}</span>
          </div>
          <button
            type="button"
            onClick={() => setExportError(null)}
            className="p-1 hover:bg-rose-100 dark:hover:bg-rose-500/20 rounded-lg cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {generatorFeedback && (
        <div
          role="status"
          className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{generatorFeedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setGeneratorFeedback(null)}
            className="p-1 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 rounded-lg cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Guia Versão Kids para Montar o Calendário */}
      {isKidsMode && (
        <div
          data-testid="kids-calendar-guide"
          className="print:hidden bg-[#111113] text-white rounded-xl border border-emerald-500/40 p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4"
        >
          <img
            src="/assets/aistudio/mascot_fox.webp"
            alt="Mascote Versão Kids"
            referrerPolicy="no-referrer"
            decoding="async"
            className="w-12 h-12 rounded-xl bg-[#18181B] border border-amber-400/60 object-contain p-1 shrink-0"
          />
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-400 text-zinc-950 text-[11px] font-bold">
                <Sparkles className="w-3 h-3" />
                Versão Kids
              </span>
              <h2 className="text-sm sm:text-base font-bold text-white">
                {KIDS_CALENDAR_GUIDE.bannerTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {KIDS_CALENDAR_GUIDE.bannerExplanation}
            </p>
            <p className="text-xs font-semibold text-amber-300 leading-relaxed">
              {KIDS_CALENDAR_GUIDE.bannerFunnyExample}
            </p>
          </div>
        </div>
      )}

      {/* Conteúdo adaptado a Computador ou Telemóvel */}
      {isMobile ? (
        <div className="space-y-4">
          <Card padding="md" className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5 text-zinc-900 dark:text-zinc-50">
                <Target className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                <span>{strings.requirementsTitle}</span>
              </span>
              <span
                className={`tabular-nums ${
                  isCalendarValid
                    ? 'text-[#047857] dark:text-[#10B981]'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {placedEssentialIds.size} / {ESSENTIAL_TASK_IDS.length}
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#047857] dark:bg-[#10B981] transition-all"
                style={{ width: `${essentialPct}%` }}
              />
            </div>
            {!isCalendarValid && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {missingEssentialBlocks.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedPaletteTask(m.id)}
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border cursor-pointer ${
                      selectedPaletteTask === m.id
                        ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                        : 'bg-emerald-50/70 dark:bg-emerald-500/10 text-[#047857] dark:text-[#10B981] border-emerald-200 dark:border-emerald-500/30'
                    }`}
                  >
                    + {strings.taskTitles[m.id]}
                  </button>
                ))}
              </div>
            )}

            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Horário</span>
              </span>
              <div className="flex items-center gap-1.5 tabular-nums">
                <select
                  value={calendarSettings.startHour}
                  onChange={(e) =>
                    setCalendarSettings((s) => ({
                      startHour: Number(e.target.value),
                      endHour: Math.max(Number(e.target.value) + 2, s.endHour),
                    }))
                  }
                  className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold"
                >
                  {[5, 6, 7, 8, 9, 10, 11].map((h) => (
                    <option key={h} value={h}>
                      {String(h).padStart(2, '0')}:00
                    </option>
                  ))}
                </select>
                <span>–</span>
                <select
                  value={calendarSettings.endHour}
                  onChange={(e) =>
                    setCalendarSettings((s) => ({
                      ...s,
                      endHour: Number(e.target.value),
                    }))
                  }
                  className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold"
                >
                  {[17, 18, 19, 20, 21, 22, 23].map((h) => (
                    <option key={h} value={h}>
                      {String(h).padStart(2, '0')}:00
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Card>

          <Card padding="md" className="space-y-2.5">
            <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block">
              {strings.calendarBuilderHint}
            </span>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {CALENDAR_TASK_BLOCKS.map((block) => {
                const isSelected = selectedPaletteTask === block.id;
                const count = blockCounts[block.id] || 0;
                return (
                  <button
                    key={block.id}
                    type="button"
                    data-testid={`palette-block-${block.id}`}
                    onClick={() => setSelectedPaletteTask(block.id)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217] dark:border-[#10B981]'
                        : `${block.accentBg} ${block.accentBorder} ${block.accentText}`
                    }`}
                  >
                    <DynamicIcon name={block.iconName} className="w-3.5 h-3.5 shrink-0" />
                    <span>{strings.taskTitles[block.id]}</span>
                    {count > 0 && <span className="opacity-80 tabular-nums">({count})</span>}
                  </button>
                );
              })}
            </div>
          </Card>

          <div className="grid grid-cols-7 gap-1 bg-white dark:bg-[#111113] p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
            {WEEK_DAYS.map((day) => {
              const active = selectedMobileDay === day.index;
              const dayCount = placedBlocks.filter((b) => b.dayIndex === day.index).length;
              return (
                <button
                  key={day.index}
                  type="button"
                  onClick={() => setSelectedMobileDay(day.index)}
                  className={`min-h-[44px] rounded-lg text-xs font-bold flex flex-col items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#047857] text-white dark:bg-[#10B981] dark:text-[#032217]'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <span>{strings.daysShort[day.index]}</span>
                  {dayCount > 0 && (
                    <span className="text-[9px] tabular-nums opacity-80">{dayCount}</span>
                  )}
                </button>
              );
            })}
          </div>

          <Card padding="none" className="divide-y divide-zinc-100 dark:divide-zinc-800 overflow-hidden">
            {timeSlots.map((slot) => {
              const cellBlocks = placedBlocks.filter(
                (b) => b.dayIndex === selectedMobileDay && b.timeSlot === slot
              );
              return (
                <div
                  key={slot}
                  data-testid={`calendar-cell-${selectedMobileDay}-${slot}`}
                  onClick={() => handleCellClick(selectedMobileDay, slot)}
                  className="p-3 min-h-[54px] flex items-center gap-3 hover:bg-emerald-50/40 dark:hover:bg-emerald-500/10 cursor-pointer"
                >
                  <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 tabular-nums w-12 shrink-0">
                    {slot}
                  </span>

                  <div className="flex-1 flex flex-col gap-1.5">
                    {cellBlocks.length === 0 ? (
                      <span className="text-xs text-zinc-400 flex items-center gap-1">
                        <Plus className="w-3.5 h-3.5" />
                        {selectedPaletteTask ? strings.taskTitles[selectedPaletteTask] : ''}
                      </span>
                    ) : (
                      cellBlocks.map((placed) => {
                        const vis = resolveBlockVisual(placed, language);
                        return (
                          <div
                            key={placed.instanceId}
                            onClick={(e) => e.stopPropagation()}
                            className={`min-h-[42px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 ${vis.accentBg} ${vis.accentBorder} ${vis.accentText} ${
                              placed.completed ? 'opacity-65' : ''
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <button
                                type="button"
                                onClick={() => toggleBlockComplete(placed.instanceId)}
                                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                                  placed.completed
                                    ? 'bg-[#047857] border-[#047857] text-white'
                                    : 'bg-white/70 dark:bg-[#111113]/60 border-current/30'
                                }`}
                                aria-label="Marcar concluída"
                              >
                                {placed.completed && <Check className="w-3 h-3" />}
                              </button>
                              <DynamicIcon name={vis.iconName} className="w-3.5 h-3.5 shrink-0" />
                              <span className={`truncate ${placed.completed ? 'line-through' : ''}`}>
                                {vis.title}
                              </span>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingBlock(placed);
                                  setTaskModalOpen(true);
                                }}
                                className="p-1.5 rounded hover:bg-black/10 cursor-pointer"
                                aria-label={`Editar ${vis.title}`}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(placed.instanceId)}
                                className="p-1.5 rounded hover:bg-black/10 cursor-pointer"
                                aria-label={`Remover ${vis.title}`}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      ) : (
        /* MODO COMPUTADOR: Planeador Bento Arredondado + Paleta Lateral */
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Coluna Principal: Agenda Semanal em Células Bento Arredondadas */}
          <div className="xl:col-span-8 2xl:col-span-9 space-y-4">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-emerald-50/70 via-[#FAFAFA] to-zinc-100/80 dark:from-[#0C1713] dark:via-[#0D0D10] dark:to-[#131317] p-4 sm:p-5 space-y-4">
              {/* Cabeçalho do Planeador Semanal */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
                    {strings.weeklySchedule}
                  </h2>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                    · {placedBlocks.length} {strings.blocksCount} ({completedCount}{' '}
                    {strings.completedLabel})
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="text-zinc-500 dark:text-zinc-400 font-semibold">
                    Horários:
                  </span>
                  <select
                    aria-label="Hora de início"
                    value={calendarSettings.startHour}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCalendarSettings((s) => ({
                        startHour: val,
                        endHour: Math.max(val + 2, s.endHour),
                      }));
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-xs font-semibold text-zinc-800 dark:text-zinc-100 tabular-nums cursor-pointer"
                  >
                    {[5, 6, 7, 8, 9, 10, 11].map((h) => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, '0')}:00
                      </option>
                    ))}
                  </select>
                  <span className="text-zinc-400">–</span>
                  <select
                    aria-label="Hora de fim"
                    value={calendarSettings.endHour}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCalendarSettings((s) => ({
                        ...s,
                        endHour: val,
                      }));
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-xs font-semibold text-zinc-800 dark:text-zinc-100 tabular-nums cursor-pointer"
                  >
                    {[17, 18, 19, 20, 21, 22, 23].map((h) => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, '0')}:00
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grelha de Células Arredondadas (inspirada no estilo Weekly Planner) */}
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-1.5 min-w-[740px]">
                  <thead>
                    <tr>
                      <th className="w-20 py-2.5 px-3 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#141417]">
                        {strings.hourCol}
                      </th>
                      {WEEK_DAYS.map((day) => (
                        <th
                          key={day.index}
                          className="py-2.5 px-2 text-center rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#141417] min-w-[100px]"
                        >
                          <span className="block text-xs font-bold text-zinc-900 dark:text-zinc-50">
                            {strings.daysFull[day.index]}
                          </span>
                          <span className="block text-[11px] font-medium text-zinc-400 mt-0.5 tabular-nums">
                            {weekDateLabels[day.index]}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlots.map((slot) => {
                      const isHighlightedRow = slot === highlightedSlot;
                      return (
                        <tr key={slot}>
                          <td
                            className={`py-2.5 px-3 text-xs tabular-nums rounded-xl border align-top ${
                              isHighlightedRow
                                ? 'font-bold text-[#047857] dark:text-[#10B981] border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/80 dark:bg-emerald-500/10'
                                : 'font-semibold text-zinc-500 dark:text-zinc-400 border-zinc-200/85 dark:border-zinc-800 bg-white/85 dark:bg-[#111113]'
                            }`}
                          >
                            {slot}
                          </td>

                          {WEEK_DAYS.map((day) => {
                            const cellKey = `${day.index}-${slot}`;
                            const cellBlocks = placedBlocks.filter(
                              (b) => b.dayIndex === day.index && b.timeSlot === slot
                            );
                            const isOver = dragOverCell === cellKey;

                            return (
                              <td
                                key={cellKey}
                                data-testid={`calendar-cell-${day.index}-${slot}`}
                                onDragOver={(e) => {
                                  e.preventDefault();
                                  if (dragOverCell !== cellKey) setDragOverCell(cellKey);
                                }}
                                onDragLeave={() => {
                                  if (dragOverCell === cellKey) setDragOverCell(null);
                                }}
                                onDrop={(e) => handleCellDrop(e, day.index, slot)}
                                onClick={() => handleCellClick(day.index, slot)}
                                className={`p-1.5 align-top rounded-xl border min-h-[54px] h-[54px] transition-all ${
                                  isOver
                                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 ring-1 ring-emerald-500'
                                    : selectedPaletteTask
                                    ? isHighlightedRow
                                      ? 'bg-white/95 dark:bg-[#141417] border-emerald-200/80 dark:border-emerald-500/30 hover:border-emerald-400 cursor-crosshair'
                                      : 'bg-white/90 dark:bg-[#111113] border-zinc-200/85 dark:border-zinc-800 hover:border-emerald-400/70 hover:bg-emerald-50/30 dark:hover:bg-emerald-500/5 cursor-crosshair'
                                    : 'bg-white/90 dark:bg-[#111113] border-zinc-200/85 dark:border-zinc-800'
                                }`}
                              >
                                <div className="flex flex-col gap-1 min-h-[38px]">
                                  {cellBlocks.map((placed) => {
                                    const vis = resolveBlockVisual(placed, language);
                                    return (
                                      <div
                                        key={placed.instanceId}
                                        draggable
                                        onDragStart={(e) =>
                                          handleGridDragStart(e, placed.instanceId)
                                        }
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setEditingBlock(placed);
                                          setTaskModalOpen(true);
                                        }}
                                        className={`px-2 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center justify-between gap-1 cursor-grab active:cursor-grabbing ${vis.accentBg} ${vis.accentBorder} ${vis.accentText} ${
                                          placed.completed ? 'opacity-65' : ''
                                        }`}
                                        title={placed.notes || vis.title}
                                      >
                                        <div className="flex items-center gap-1.5 min-w-0">
                                          <button
                                            type="button"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              toggleBlockComplete(placed.instanceId);
                                            }}
                                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                                              placed.completed
                                                ? 'bg-[#047857] border-[#047857] text-white'
                                                : 'bg-white/75 dark:bg-[#111113]/50 border-current/30'
                                            }`}
                                            aria-label="Concluir"
                                          >
                                            {placed.completed && <Check className="w-2.5 h-2.5" />}
                                          </button>
                                          <DynamicIcon
                                            name={vis.iconName}
                                            className="w-3.5 h-3.5 shrink-0"
                                          />
                                          <span
                                            className={`truncate ${
                                              placed.completed ? 'line-through' : ''
                                            }`}
                                          >
                                            {vis.title}
                                          </span>
                                          {placed.repeatRule && placed.repeatRule !== 'none' && (
                                            <Repeat className="w-2.5 h-2.5 shrink-0 opacity-70" />
                                          )}
                                        </div>

                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            removeBlock(placed.instanceId);
                                          }}
                                          aria-label={`Remover ${vis.title}`}
                                          className="p-0.5 rounded hover:bg-black/10 cursor-pointer shrink-0 print:hidden"
                                        >
                                          <X className="w-3 h-3" />
                                        </button>
                                      </div>
                                    );
                                  })}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Resumo da Semana */}
            <Card className="print:hidden px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-tight">
                    Resumo da Semana
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Acompanha o teu progresso.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:pl-4 sm:border-l border-zinc-100 dark:border-zinc-800">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="tabular-nums">
                  <span className="text-xl font-bold text-zinc-950 dark:text-zinc-50 block leading-none">
                    {completedCount}
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    tarefas concluídas
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 lg:pl-4 lg:border-l border-zinc-100 dark:border-zinc-800">
                <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="tabular-nums">
                  <span className="text-xl font-bold text-zinc-950 dark:text-zinc-50 block leading-none">
                    {placedBlocks.length}
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    tarefas totais
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:pl-4 sm:border-l border-zinc-100 dark:border-zinc-800">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4" />
                </div>
                <div className="tabular-nums">
                  <span className="text-xl font-bold text-zinc-950 dark:text-zinc-50 block leading-none">
                    {completionPct}%
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    de progresso
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Paleta Lateral de Blocos */}
          <aside className="print:hidden xl:col-span-4 2xl:col-span-3 space-y-4 xl:sticky xl:top-20">
            <Card padding="md" className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                  <span>{strings.requirementsTitle}</span>
                </h2>
                <span className="text-sm font-bold tabular-nums text-[#047857] dark:text-[#10B981]">
                  {placedEssentialIds.size} / {ESSENTIAL_TASK_IDS.length}
                </span>
              </div>

              <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#047857] dark:bg-[#10B981] transition-all duration-300 rounded-full"
                  style={{ width: `${essentialPct}%` }}
                />
              </div>

              {isKidsMode && (
                <p className="text-[11px] text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-[#18181B] px-2.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 leading-snug">
                  {KIDS_CALENDAR_GUIDE.mandatoryHelp}
                </p>
              )}

              {isCalendarValid ? (
                <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{strings.calendarReady}</span>
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {missingEssentialBlocks.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedPaletteTask(m.id)}
                      className={`text-[11px] font-semibold rounded-md px-2.5 py-1 border transition-colors cursor-pointer ${
                        selectedPaletteTask === m.id
                          ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                          : 'bg-emerald-50/70 dark:bg-emerald-500/10 text-[#047857] dark:text-[#10B981] border-emerald-200 dark:border-emerald-500/30 hover:bg-emerald-100'
                      }`}
                    >
                      + {strings.taskTitles[m.id]}
                    </button>
                  ))}
                </div>
              )}
            </Card>

            <Card padding="md" className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                  <span className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {strings.essentialLabel}
                  </span>
                </div>
                <div className="space-y-2">
                  {essentialBlocks.map((block) => {
                    const count = blockCounts[block.id] || 0;
                    const isSelected = selectedPaletteTask === block.id;
                    return (
                      <div
                        key={block.id}
                        data-testid={`palette-block-${block.id}`}
                        draggable
                        onDragStart={(e) => handlePaletteDragStart(e, block.id)}
                        onClick={() =>
                          setSelectedPaletteTask(isSelected ? null : block.id)
                        }
                        className={`p-3 rounded-xl border transition-all cursor-grab active:cursor-grabbing select-none flex items-center justify-between gap-2.5 ${
                          isSelected
                            ? `${block.accentBg} border-[#047857] dark:border-[#10B981] ring-2 ring-emerald-500/25`
                            : `${block.accentBg} ${block.accentBorder}`
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-white/80 dark:bg-[#111113]/70 flex items-center justify-center shrink-0">
                            <DynamicIcon
                              name={block.iconName}
                              className={`w-4 h-4 ${block.accentText}`}
                            />
                          </div>
                          <div className="min-w-0">
                            <span
                              className={`text-xs font-bold block truncate ${block.accentText}`}
                            >
                              {strings.taskTitles[block.id]}
                            </span>
                            <span className="text-[11px] text-zinc-600 dark:text-zinc-300 block truncate">
                              {strings.taskDescs[block.id]}
                            </span>
                            {isKidsMode && (
                              <span className="text-[10px] font-medium text-zinc-700 dark:text-amber-200 block mt-0.5 leading-snug">
                                {KIDS_CALENDAR_GUIDE.paletteExamples[block.id]}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className={`text-[11px] font-bold tabular-nums ${
                              count > 0
                                ? 'text-[#047857] dark:text-[#10B981]'
                                : 'text-zinc-400'
                            }`}
                          >
                            {count > 0 ? `${count}×` : '∞'}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  {strings.optionalLabel}
                </span>
                <div className="space-y-2">
                  {optionalBlocks.map((block) => {
                    const count = blockCounts[block.id] || 0;
                    const isSelected = selectedPaletteTask === block.id;
                    return (
                      <div
                        key={block.id}
                        data-testid={`palette-block-${block.id}`}
                        draggable
                        onDragStart={(e) => handlePaletteDragStart(e, block.id)}
                        onClick={() =>
                          setSelectedPaletteTask(isSelected ? null : block.id)
                        }
                        className={`p-3 rounded-xl border transition-all cursor-grab active:cursor-grabbing select-none flex items-center justify-between gap-2.5 ${
                          isSelected
                            ? `${block.accentBg} border-[#047857] dark:border-[#10B981] ring-2 ring-emerald-500/25`
                            : `${block.accentBg} ${block.accentBorder}`
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-white/80 dark:bg-[#111113]/70 flex items-center justify-center shrink-0">
                            <DynamicIcon
                              name={block.iconName}
                              className={`w-4 h-4 ${block.accentText}`}
                            />
                          </div>
                          <div className="min-w-0">
                            <span
                              className={`text-xs font-bold block truncate ${block.accentText}`}
                            >
                              {strings.taskTitles[block.id]}
                            </span>
                            <span className="text-[11px] text-zinc-600 dark:text-zinc-300 block truncate">
                              {strings.taskDescs[block.id]}
                            </span>
                            {isKidsMode && (
                              <span className="text-[10px] font-medium text-zinc-700 dark:text-amber-200 block mt-0.5 leading-snug">
                                {KIDS_CALENDAR_GUIDE.paletteExamples[block.id]}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className={`text-[11px] font-bold tabular-nums ${
                              count > 0
                                ? 'text-[#047857] dark:text-[#10B981]'
                                : 'text-zinc-400'
                            }`}
                          >
                            {count > 0 ? `${count}×` : '∞'}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          </aside>
        </div>
      )}

      {/* Modal Criar / Editar Tarefa Personalizada */}
      <CalendarTaskModal
        isOpen={taskModalOpen}
        editingBlock={editingBlock}
        defaultDayIndex={isMobile ? selectedMobileDay : 0}
        defaultTimeSlot={modalDefaultSlot}
        startHour={calendarSettings.startHour}
        endHour={calendarSettings.endHour}
        language={language}
        onClose={() => setTaskModalOpen(false)}
        onSave={(blockData, existingId) => {
          setPlacedBlocks((prev) =>
            buildBlocksFromModalSave(prev, blockData, existingId)
          );
        }}
        onDelete={(id) => {
          setTaskModalOpen(false);
          setPendingDeleteId(id);
        }}
      />

      {/* Confirmação para Limpar Calendário */}
      <ConfirmDialog
        isOpen={confirmClearOpen}
        title="Limpar todo o calendário?"
        message="Todas as tarefas agendadas nesta empresa serão removidas. Podes voltar a colocá-las a qualquer momento."
        confirmLabel="Limpar Tudo"
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          setPlacedBlocks([]);
          setConfirmClearOpen(false);
        }}
      />

      {/* Confirmação para Apagar Tarefa Individual */}
      <ConfirmDialog
        isOpen={Boolean(pendingDeleteId)}
        title="Remover tarefa do calendário?"
        message="Esta tarefa será eliminada da semana desta empresa."
        confirmLabel="Remover"
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId) removeBlock(pendingDeleteId);
          setPendingDeleteId(null);
        }}
      />

      {/* Modal Gerar Calendário com Base nas Horas Livres */}
      <Modal
        isOpen={generateModalOpen}
        onClose={() => setGenerateModalOpen(false)}
        testId="generate-calendar-modal"
        labelledBy="generate-calendar-title"
        size="lg"
        headerLeft={
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="generate-calendar-title"
                className="text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50"
              >
                Gerar Calendário pelas Tuas Horas Livres
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Indica quando tens tempo disponível e a StartBiz distribui os blocos por ti.
              </p>
            </div>
          </div>
        }
        footer={
          <div className="flex items-center justify-end gap-2 w-full">
            <Button variant="secondary" size="md" onClick={() => setGenerateModalOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              size="md"
              data-testid="btn-confirm-generate-calendar"
              leftIcon={<Wand2 className="w-3.5 h-3.5" />}
              onClick={() => {
                const res = generateCalendarFromFreeHours({
                  freeDays,
                  freeStartHour,
                  freeEndHour,
                  maxTasksPerDay,
                  includeOptionals,
                  mode: generateMode,
                  existingBlocks: placedBlocks,
                });
                setPlacedBlocks(res.blocks);
                setCalendarSettings(res.calendarSettings);
                setGenerateModalOpen(false);
                setGeneratorFeedback(
                  `Calendário gerado com ${res.placedCount} novos blocos nas tuas horas livres (${String(
                    freeStartHour
                  ).padStart(2, '0')}:00–${String(freeEndHour).padStart(2, '0')}:00).`
                );
              }}
            >
              Gerar Agora
            </Button>
          </div>
        }
      >
        <div className="space-y-5">
          {/* 1. Dias livres */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
              1. Em que dias da semana tens horas livres?
            </label>
            <div className="grid grid-cols-7 gap-1.5">
              {WEEK_DAYS.map((day) => {
                const selected = freeDays.includes(day.index);
                return (
                  <button
                    key={day.index}
                    type="button"
                    data-testid={`gen-day-${day.index}`}
                    onClick={() =>
                      setFreeDays((prev) =>
                        prev.includes(day.index)
                          ? prev.length > 1
                            ? prev.filter((d) => d !== day.index)
                            : prev
                          : [...prev, day.index].sort((a, b) => a - b)
                      )
                    }
                    className={`min-h-[40px] rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217] dark:border-[#10B981]'
                        : 'bg-zinc-50 dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {strings.daysShort[day.index]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Janela de horas livres */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                2. Hora livre inicial
              </label>
              <Select
                data-testid="gen-start-hour"
                value={freeStartHour}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setFreeStartHour(val);
                  if (freeEndHour <= val) {
                    setFreeEndHour(Math.min(23, val + 2));
                  }
                }}
              >
                {Array.from({ length: 16 }, (_, i) => i + 6).map((h) => (
                  <option key={h} value={h}>
                    {String(h).padStart(2, '0')}:00
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                3. Hora livre final
              </label>
              <Select
                data-testid="gen-end-hour"
                value={freeEndHour}
                onChange={(e) => setFreeEndHour(Number(e.target.value))}
              >
                {Array.from({ length: 23 - freeStartHour }, (_, i) => freeStartHour + 1 + i).map(
                  (h) => (
                    <option key={h} value={h}>
                      {String(h).padStart(2, '0')}:00
                    </option>
                  )
                )}
              </Select>
            </div>
          </div>

          {/* 3. Tarefas por dia & opções */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                Máximo de blocos por dia
              </label>
              <Select
                value={maxTasksPerDay}
                onChange={(e) => setMaxTasksPerDay(Number(e.target.value))}
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'tarefa / dia' : 'tarefas / dia'}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                Modo de preenchimento
              </label>
              <Select
                value={generateMode}
                onChange={(e) =>
                  setGenerateMode(e.target.value as 'replace' | 'merge')
                }
              >
                <option value="replace">Criar agenda nova limpa</option>
                <option value="merge">Manter blocos atuais e completar</option>
              </Select>
            </div>
          </div>

          <label className="flex items-center gap-2.5 p-3 rounded-lg bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer">
            <input
              type="checkbox"
              checked={includeOptionals}
              onChange={(e) => setIncludeOptionals(e.target.checked)}
              className="w-4 h-4 accent-[#047857]"
            />
            <span>
              Incluir também blocos opcionais (Equipa, Auditoria, Plano &amp; Apresentação) se houver vagas livres
            </span>
          </label>
        </div>
      </Modal>
    </div>
  );
};
