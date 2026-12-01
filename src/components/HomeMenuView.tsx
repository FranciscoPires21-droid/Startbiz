import React, { useState, useMemo } from 'react';
import {
  Building2,
  Calendar,
  Edit3,
  MapPin,
  Download,
  Printer,
  Plus,
  Check,
  AlertTriangle,
  ArrowRight,
  Clock,
  Target,
  Activity,
  DollarSign,
  TrendingUp,
  Layers,
  Repeat,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Zap,
  X,
  BarChart3,
} from 'lucide-react';
import {
  AppLanguage,
  CalendarSettings,
  CalendarTargetView,
  CompanyProfile,
  DeviceMode,
  ExperienceMode,
  ScheduledCalendarBlock,
  ThemeMode,
} from '../types';
import {
  CALENDAR_TASK_BLOCKS,
  WEEK_DAYS,
  getHighlightedHourSlot,
  getTaskBlockDefinition,
  getTimeSlotsForRange,
  getTodayDayIndex,
  getWeekDayDateLabels,
} from '../data/calendarTasks';
import { hasRealCompanyData } from '../utils/storage';
import { computeCompanyProgress } from '../utils/progressEngine';
import { exportCalendarPng } from '../utils/calendarExporter';
import { buildBlocksFromModalSave, resolveBlockVisual } from '../utils/calendarHelpers';
import { KIDS_HOME_GUIDE } from '../data/kidsModeContent';
import { t } from '../i18n/translations';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { DynamicIcon } from './DynamicIcon';
import { BrandLogoRenderer } from './BrandLogoRenderer';
import { CalendarTaskModal } from './CalendarTaskModal';
import { ConfirmDialog } from './ConfirmDialog';
import { Badge, Button, Card } from './ui';
import { MicroWinStrip } from './MicroWinStrip';

interface HomeMenuViewProps {
  profile: CompanyProfile;
  companiesCount: number;
  language: AppLanguage;
  theme: ThemeMode;
  deviceMode: DeviceMode;
  experienceMode: ExperienceMode;
  onOpenCalendarTask: (targetView: CalendarTargetView) => void;
  onEditCalendar: () => void;
  onGenerateCalendar?: () => void;
  onUpdateCalendarBlocks: (
    blocks: ScheduledCalendarBlock[],
    settings?: CalendarSettings,
    logSummary?: string
  ) => void;
  onOpenCompanySwitcher: () => void;
  onNavigateTab: (tab: 'progress' | 'history' | 'settings') => void;
}

export const HomeMenuView: React.FC<HomeMenuViewProps> = ({
  profile,
  companiesCount,
  language,
  theme,
  deviceMode,
  experienceMode,
  onOpenCalendarTask,
  onEditCalendar,
  onGenerateCalendar,
  onUpdateCalendarBlocks,
  onOpenCompanySwitcher,
  onNavigateTab,
}) => {
  const strings = t(language);
  const isMobile = useIsMobileViewport(deviceMode);
  const isKidsMode = experienceMode === 'kids';
  const todayDayIdx = getTodayDayIndex();
  const [selectedMobileDay, setSelectedMobileDay] = useState<number>(todayDayIdx);

  // Calendar interactive state
  const [draggedInstanceId, setDraggedInstanceId] = useState<string | null>(null);
  const [dragOverCell, setDragOverCell] = useState<string | null>(null);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState<ScheduledCalendarBlock | null>(null);
  const [modalDefaultDay, setModalDefaultDay] = useState<number>(todayDayIdx);
  const [modalDefaultSlot, setModalDefaultSlot] = useState<string>('09:00');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [showAnalyticsSection, setShowAnalyticsSection] = useState(false);
  const [showDetailsSection, setShowDetailsSection] = useState(false);
  const [expandedActionIds, setExpandedActionIds] = useState<Record<string, boolean>>({});

  const companyExists = hasRealCompanyData(profile);
  const calendarBlocks = profile.weeklyCalendar || [];
  const calendarSettings = profile.calendarSettings || { startHour: 8, endHour: 20 };
  const timeSlots = useMemo(
    () => getTimeSlotsForRange(calendarSettings.startHour, calendarSettings.endHour),
    [calendarSettings]
  );
  const weekDateLabels = useMemo(() => getWeekDayDateLabels(language), [language]);
  const highlightedSlot = useMemo(() => getHighlightedHourSlot(timeSlots), [timeSlots]);

  const report = useMemo(() => computeCompanyProgress(profile), [profile]);
  const weeklyGoals = useMemo(
    () => (profile.goals || []).filter((g) => !g.horizon || g.horizon === 'semanal'),
    [profile.goals]
  );
  const recentActivities = useMemo(
    () => (profile.activityHistory || []).slice(0, 5),
    [profile.activityHistory]
  );

  // Real weekly bar-chart data from calendarBlocks
  const weeklySeries = useMemo(() => {
    const counts = WEEK_DAYS.map((day) => {
      const dayBlocks = calendarBlocks.filter((b) => b.dayIndex === day.index);
      const completed = dayBlocks.filter((b) => Boolean(b.completed)).length;
      const pending = dayBlocks.length - completed;
      return {
        index: day.index,
        short: strings.daysShort[day.index],
        total: dayBlocks.length,
        completed,
        pending,
      };
    });
    const maxVal = Math.max(1, ...counts.map((c) => c.total));
    return { counts, maxVal };
  }, [calendarBlocks, strings.daysShort]);

  // Donut chart geometry for weekly task completion
  const donutMetrics = useMemo(() => {
    const total = report.weeklyCalendarStats.total;
    const completed = report.weeklyCalendarStats.completed;
    const pending = Math.max(0, total - completed);
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const completedArc = total > 0 ? (completed / total) * circumference : 0;
    return { total, completed, pending, pct, radius, circumference, completedArc };
  }, [report.weeklyCalendarStats]);

  const handleDownloadCalendar = async () => {
    setExportError(null);
    const res = await exportCalendarPng({
      blocks: calendarBlocks,
      companyName: profile.name,
      language,
      theme,
      calendarSettings,
    });
    if (!res.ok) {
      setExportError(res.error || 'Não foi possível exportar o calendário em PNG.');
    }
  };

  const handleToggleBlockComplete = (block: ScheduledCalendarBlock) => {
    const vis = resolveBlockVisual(block, language);
    const nextDone = !block.completed;
    const updated = calendarBlocks.map((b) =>
      b.instanceId === block.instanceId
        ? {
            ...b,
            completed: nextDone,
            completedAt: nextDone ? new Date().toISOString() : undefined,
          }
        : b
    );
    onUpdateCalendarBlocks(
      updated,
      undefined,
      nextDone
        ? `Tarefa concluída: ${vis.title}`
        : `Tarefa reaberta: ${vis.title}`
    );
  };

  const handleDropMove = (dayIndex: number, timeSlot: string) => {
    setDragOverCell(null);
    if (!draggedInstanceId) return;
    const updated = calendarBlocks.map((b) =>
      b.instanceId === draggedInstanceId ? { ...b, dayIndex, timeSlot } : b
    );
    setDraggedInstanceId(null);
    onUpdateCalendarBlocks(updated, undefined, 'Tarefa movida no calendário');
  };

  const quickTools = CALENDAR_TASK_BLOCKS.slice(0, 6);

  const mobileGreeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Bom dia';
    if (hour >= 12 && hour < 20) return 'Boa tarde';
    return 'Boa noite';
  }, []);

  const mobileRecommendations = useMemo(() => {
    const rank: Record<string, number> = { alta: 0, media: 1, baixa: 2 };
    return [...report.nowActions]
      .sort((a, b) => (rank[a.urgency] ?? 9) - (rank[b.urgency] ?? 9))
      .slice(0, 4);
  }, [report.nowActions]);

  if (isMobile) {
    return (
      <div className="w-full max-w-md mx-auto px-4 py-5 pb-24 space-y-6">
        {/* A. Saudação + Empresa Selecionada */}
        <section
          data-testid="mobile-home-greeting"
          className="space-y-1.5"
        >
          <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {mobileGreeting}
          </p>
          <button
            type="button"
            onClick={onOpenCompanySwitcher}
            className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left cursor-pointer group"
          >
            <h1 className="text-2xl font-black tracking-tight text-zinc-950 dark:text-white truncate">
              {profile.name.trim() || 'Nova Empresa'}
            </h1>
            <ChevronRight className="w-5 h-5 text-zinc-400 group-hover:text-[#047857] dark:group-hover:text-[#10B981] shrink-0" />
          </button>
        </section>

        {/* B. Próximas tarefas (Recomendações ordenadas por importância) */}
        <section
          data-testid="mobile-home-recommendations"
          className="space-y-3"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-base font-extrabold tracking-tight text-zinc-950 dark:text-white">
              Próximas tarefas
            </h2>
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
              {mobileRecommendations.length > 0
                ? `${mobileRecommendations.length} prioritárias`
                : 'Tudo em dia'}
            </span>
          </div>

          {mobileRecommendations.length === 0 ? (
            <button
              type="button"
              onClick={() => onOpenCalendarTask('idea')}
              className="w-full min-h-[44px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-4 text-left space-y-1.5 cursor-pointer transition-colors hover:border-[#047857] dark:hover:border-[#10B981]"
            >
              <p className="text-sm font-bold text-zinc-950 dark:text-white">
                Sem tarefas urgentes pendentes
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                Podes rever a identidade ou gerar um novo plano semanal.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857] dark:text-[#10B981] pt-0.5">
                <span>Rever empresa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ) : (
            <div className="space-y-2.5">
              {mobileRecommendations.map((act) => {
                const urgencyLabel =
                  act.urgency === 'alta'
                    ? 'Urgente'
                    : act.urgency === 'media'
                    ? 'Importante'
                    : 'Recomendado';
                const urgencyColor =
                  act.urgency === 'alta'
                    ? 'text-rose-600 dark:text-rose-400'
                    : act.urgency === 'media'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-[#047857] dark:text-[#10B981]';
                const actionLabel = act.targetView
                  ? 'Abrir tarefa'
                  : act.calendarInstanceId
                  ? 'Concluir tarefa'
                  : 'Ver passo';

                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => {
                      if (act.targetView) {
                        onOpenCalendarTask(act.targetView);
                      } else if (act.calendarInstanceId) {
                        const blk = calendarBlocks.find(
                          (b) => b.instanceId === act.calendarInstanceId
                        );
                        if (blk) handleToggleBlockComplete(blk);
                      } else {
                        onEditCalendar();
                      }
                    }}
                    className="w-full min-h-[44px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-4 text-left space-y-1.5 cursor-pointer transition-colors hover:border-[#047857] dark:hover:border-[#10B981] active:scale-[0.99]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-zinc-950 dark:text-white truncate">
                        {act.title}
                      </h3>
                      <span className={`text-[11px] font-bold shrink-0 ${urgencyColor}`}>
                        {urgencyLabel}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {act.reason || 'Passo essencial para estruturar o teu negócio.'}
                    </p>

                    <div className="pt-0.5 flex items-center justify-between text-xs font-bold text-[#047857] dark:text-[#10B981]">
                      <span>{actionLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* C. Botão Principal: Gerar calendário */}
        <section className="pt-1">
          <button
            type="button"
            data-testid="mobile-btn-generate-calendar"
            onClick={() =>
              onGenerateCalendar ? onGenerateCalendar() : onEditCalendar()
            }
            className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] active:scale-[0.99] text-white dark:text-[#032217] font-extrabold text-base flex items-center justify-center gap-2.5 shadow-[0_10px_24px_rgba(4,120,87,0.22)] cursor-pointer transition-all"
          >
            <Calendar className="w-5 h-5 shrink-0" />
            <span>Gerar calendário</span>
          </button>
        </section>
      </div>
    );
  }

  return (
    <div
      className={`w-full mx-auto px-4 py-6 space-y-6 ${
        isMobile ? 'max-w-md pb-24' : 'max-w-[1440px] sm:px-6 lg:px-8 py-7 space-y-6'
      }`}
    >
      {/* Guia Especial Versão Kids no Menu Inicial */}
      {isKidsMode && (
        <section
          data-testid="kids-home-guide"
          className="bg-[#111113] text-white rounded-xl border border-emerald-500/40 p-5 flex flex-col sm:flex-row items-start gap-4 print:hidden"
        >
          <img
            src="/assets/aistudio/mascot_fox.webp"
            alt="Mascote Raposa Business Kids"
            referrerPolicy="no-referrer"
            decoding="async"
            className="w-14 h-14 rounded-xl bg-[#18181B] border border-amber-400/60 object-contain p-1 shrink-0"
          />
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-400 text-zinc-950 text-[11px] font-bold">
                <Sparkles className="w-3 h-3" />
                Versão Kids Ativa
              </span>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {KIDS_HOME_GUIDE.welcomeTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {KIDS_HOME_GUIDE.welcomeSubtitle}
            </p>
            <p className="text-xs font-semibold text-amber-300 leading-relaxed">
              {KIDS_HOME_GUIDE.funnyExample}
            </p>
          </div>
        </section>
      )}

      <MicroWinStrip
        profile={profile}
        currentView="home"
        onNavigate={(view) => onOpenCalendarTask(view as CalendarTargetView)}
      />

      {/* 1. CABEÇALHO DO PAINEL ANALÍTICO + IDENTIDADE DA EMPRESA */}
      <Card aria-labelledby="heading-company-data" padding="none">
        <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/70 dark:bg-[#141417]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <h1
              id="heading-company-data"
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] truncate"
            >
              {strings.companyDataTitle}
            </h1>
            <Badge variant="accent">{report.businessStatus}</Badge>
          </div>

          <Button
            variant="secondary"
            size="sm"
            data-testid="btn-switch-company"
            onClick={onOpenCompanySwitcher}
            leftIcon={<Layers className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
          >
            {companiesCount > 1 ? `Empresas (${companiesCount})` : 'Gerir Empresas'}
          </Button>
        </div>

        <div className="p-5 space-y-5">
          {!companyExists ? (
            <div
              data-testid="empty-company-state"
              className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {strings.companyEmptyTitle}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                  {strings.companyEmptyDesc}
                </p>
              </div>
              <Button
                variant="primary"
                size="md"
                onClick={() => onOpenCalendarTask('idea')}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                className="self-start shrink-0"
              >
                Começar Identidade
              </Button>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-13 h-13 rounded-xl bg-[#111113] p-2 flex items-center justify-center shrink-0 border border-zinc-800">
                  <BrandLogoRenderer
                    logoUrl={profile.brand?.uploadedLogoUrl}
                    iconName={profile.brand?.logoIcon || 'Building2'}
                    brandName={profile.name || 'StartBiz'}
                    size="sm"
                    variant="foil"
                    color="#10B981"
                  />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight truncate">
                      {profile.name.trim() || 'Empresa sem nome'}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-200">
                      {profile.businessArea}
                    </span>
                  </div>
                  {profile.brand.slogan.trim() && (
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 italic truncate">
                      &ldquo;{profile.brand.slogan}&rdquo;
                    </p>
                  )}
                  {profile.location.trim() && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{profile.location}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 shrink-0">
                {quickTools.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onOpenCalendarTask(tool.targetView)}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] hover:border-emerald-500/60 text-xs font-semibold text-zinc-700 dark:text-zinc-200 flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <DynamicIcon
                      name={tool.iconName}
                      className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981] shrink-0"
                    />
                    <span className="whitespace-nowrap">{strings.taskTitles[tool.id]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4 CARTÕES KPI EM GRAFITE ESCURO (inspirado no painel executivo da referência) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
            {/* KPI 1: Progresso Global */}
            <button
              type="button"
              onClick={() => onNavigateTab('progress')}
              className="p-4 sm:p-5 rounded-xl bg-[#111113] text-white border border-zinc-800 hover:border-emerald-500/60 text-left space-y-2.5 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                <span>Progresso Global</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-3xl font-black text-white tabular-nums tracking-tight">
                  {report.overallProgress}%
                </span>
                <span className="text-[11px] font-semibold text-[#10B981]">
                  8 departamentos →
                </span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10B981] transition-all"
                  style={{ width: `${report.overallProgress}%` }}
                />
              </div>
              {isKidsMode && (
                <p className="text-[11px] text-zinc-300 leading-snug pt-0.5">
                  {KIDS_HOME_GUIDE.sections.progress}
                </p>
              )}
            </button>

            {/* KPI 2: Tarefas de Hoje & Semana */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#111113] text-white border border-zinc-800 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                <span>{strings.todayTasksTitle}</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2 tabular-nums">
                <span className="text-3xl font-black text-white tracking-tight">
                  {report.weeklyCalendarStats.todayPending.length}
                </span>
                <span className="text-[11px] font-medium text-zinc-400">
                  Semana: {report.weeklyCalendarStats.completed}/{report.weeklyCalendarStats.total} ({report.weeklyCalendarStats.percent}%)
                </span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10B981] transition-all"
                  style={{ width: `${report.weeklyCalendarStats.percent}%` }}
                />
              </div>
            </div>

            {/* KPI 3: Objetivos Semanais */}
            <button
              type="button"
              onClick={() => onNavigateTab('progress')}
              className="p-4 sm:p-5 rounded-xl bg-[#111113] text-white border border-zinc-800 hover:border-emerald-500/60 text-left space-y-2 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                <span>{strings.weeklyGoalsTitle}</span>
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4" />
                </div>
              </div>
              {weeklyGoals.length === 0 ? (
                <div>
                  <span className="text-xl font-black text-zinc-200 block">0 definidos</span>
                  <span className="text-[11px] text-[#10B981] font-semibold">
                    + Criar objetivo →
                  </span>
                </div>
              ) : (
                <div className="tabular-nums">
                  <span className="text-3xl font-black text-white tracking-tight">
                    {weeklyGoals.filter((g) => g.isCompleted).length} / {weeklyGoals.length}
                  </span>
                  <p className="text-[11px] text-zinc-400 truncate mt-1">
                    {weeklyGoals.find((g) => !g.isCompleted)?.title || 'Todos concluídos!'}
                  </p>
                </div>
              )}
              {isKidsMode && (
                <p className="text-[11px] text-zinc-300 leading-snug pt-0.5">
                  {KIDS_HOME_GUIDE.sections.objectives}
                </p>
              )}
            </button>

            {/* KPI 4: Receitas e Despesas Reais */}
            <button
              type="button"
              onClick={() => onOpenCalendarTask('finances')}
              className="p-4 sm:p-5 rounded-xl bg-[#111113] text-white border border-zinc-800 hover:border-emerald-500/60 text-left space-y-2 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                <span>{strings.realFinanceTitle}</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              {report.realFinancials.hasRealData ? (
                <div className="tabular-nums">
                  <span
                    className={`text-3xl font-black block tracking-tight ${
                      report.realFinancials.netCashflow >= 0
                        ? 'text-[#10B981]'
                        : 'text-rose-400'
                    }`}
                  >
                    {report.realFinancials.netCashflow >= 0 ? '+' : ''}
                    {report.realFinancials.netCashflow.toLocaleString('pt-PT')}€
                  </span>
                  <span className="text-[11px] text-zinc-400 mt-1 block">
                    +{report.realFinancials.totalRevenue.toLocaleString('pt-PT')}€ · -
                    {report.realFinancials.totalExpenses.toLocaleString('pt-PT')}€
                  </span>
                </div>
              ) : (
                <div>
                  <span className="text-sm font-semibold text-zinc-300 block">
                    Sem movimentos ainda
                  </span>
                  <span className="text-[11px] text-[#10B981] font-medium">
                    Registar venda / despesa →
                  </span>
                </div>
              )}
              {isKidsMode && (
                <p className="text-[11px] text-zinc-300 leading-snug pt-0.5">
                  {KIDS_HOME_GUIDE.sections.finances}
                </p>
              )}
            </button>
          </div>
        </div>
      </Card>

      {/* 2. LINHA ANALÍTICA CENTRAL (MINIMIZADA POR DEFEITO — EXPANDE AO CLICAR) */}
      <Card padding="none">
        <button
          type="button"
          onClick={() => setShowAnalyticsSection((prev) => !prev)}
          aria-expanded={showAnalyticsSection}
          className="w-full px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-zinc-50/80 dark:hover:bg-[#141417] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div className="min-w-0 border-l-3 border-[#047857] dark:border-[#10B981] pl-3">
              <h2 className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-white tracking-tight truncate">
                Execução Semanal &amp; Estado do Calendário
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                Semana: {donutMetrics.completed}/{donutMetrics.total} blocos ({donutMetrics.pct}%)
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-[#10B981] shrink-0">
            <span>{showAnalyticsSection ? 'Minimizar gráficos' : 'Ver gráficos'}</span>
            {showAnalyticsSection ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {showAnalyticsSection && (
          <div
            className={`p-5 border-t border-zinc-200 dark:border-zinc-800 grid gap-5 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            {/* Esquerda: Ritmo Semanal (Concluídas vs Pendentes por Dia) */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Agendado vs Concluído por Dia
                </h3>

                <div className="flex items-center gap-4 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#047857] dark:bg-[#10B981]" />
                    Concluídas
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-amber-400" />
                    Pendentes
                  </span>
                </div>
              </div>

              <div className="relative pt-2">
                <div className="h-44 flex items-end justify-between gap-2 sm:gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-2 px-1 sm:px-3">
                  {weeklySeries.counts.map((d) => {
                    const completedH = Math.round((d.completed / weeklySeries.maxVal) * 100);
                    const pendingH = Math.round((d.pending / weeklySeries.maxVal) * 100);
                    const isToday = d.index === todayDayIdx;
                    return (
                      <div
                        key={d.index}
                        className="flex-1 flex flex-col items-center justify-end h-full gap-1.5 min-w-0"
                      >
                        <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-32">
                          <div
                            className="w-3 sm:w-4.5 rounded-t-md bg-[#047857] dark:bg-[#10B981] transition-all"
                            style={{
                              height: d.completed > 0 ? `${Math.max(10, completedH)}%` : '3px',
                              opacity: d.completed > 0 ? 1 : 0.18,
                            }}
                            title={`${d.short}: ${d.completed} concluídas`}
                          />
                          <div
                            className="w-3 sm:w-4.5 rounded-t-md bg-amber-400 dark:bg-amber-500 transition-all"
                            style={{
                              height: d.pending > 0 ? `${Math.max(10, pendingH)}%` : '3px',
                              opacity: d.pending > 0 ? 1 : 0.18,
                            }}
                            title={`${d.short}: ${d.pending} pendentes`}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-semibold tabular-nums ${
                            isToday
                              ? 'text-[#047857] dark:text-[#10B981]'
                              : 'text-zinc-500 dark:text-zinc-400'
                          }`}
                        >
                          {d.short}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-2.5 text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                  <span>Total na semana: {report.weeklyCalendarStats.total} blocos</span>
                  <span>Hoje: {strings.daysFull[todayDayIdx]}</span>
                </div>
              </div>
            </div>

            {/* Direita: Donut Chart — Taxa de Conclusão da Semana */}
            <div className="lg:col-span-4 lg:border-l lg:border-zinc-200 dark:lg:border-zinc-800 lg:pl-5 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Taxa de Conclusão
                </h3>
                <span className="text-xs font-semibold tabular-nums text-[#047857] dark:text-[#10B981]">
                  {donutMetrics.completed}/{donutMetrics.total}
                </span>
              </div>

              <div className="flex items-center justify-center py-1">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg
                    viewBox="0 0 132 132"
                    className="w-36 h-36 -rotate-90"
                    aria-label="Taxa de conclusão semanal"
                  >
                    <circle
                      cx="66"
                      cy="66"
                      r={donutMetrics.radius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="14"
                      className="text-zinc-200 dark:text-zinc-800"
                    />
                    {donutMetrics.total > 0 && (
                      <circle
                        cx="66"
                        cy="66"
                        r={donutMetrics.radius}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="14"
                        strokeDasharray={`${donutMetrics.circumference} ${donutMetrics.circumference}`}
                      />
                    )}
                    {donutMetrics.completedArc > 0 && (
                      <circle
                        cx="66"
                        cy="66"
                        r={donutMetrics.radius}
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="14"
                        strokeLinecap="round"
                        strokeDasharray={`${donutMetrics.completedArc} ${donutMetrics.circumference}`}
                      />
                    )}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
                    <span className="text-2xl font-bold text-zinc-950 dark:text-zinc-50 leading-none">
                      {donutMetrics.pct}%
                    </span>
                    <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-1">
                      concluído
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-zinc-100 dark:border-zinc-800 text-xs tabular-nums">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#10B981] shrink-0" />
                  <span className="text-zinc-600 dark:text-zinc-300 truncate">
                    Feitas ({donutMetrics.completed})
                  </span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-500 shrink-0" />
                  <span className="text-zinc-600 dark:text-zinc-300 truncate">
                    Pendentes ({donutMetrics.pending})
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* 3. SPOTLIGHT DESTACADO: "O QUE PRECISAS DE FAZER AGORA?" */}
      <section
        data-testid="what-now-spotlight"
        aria-labelledby="heading-what-now"
        className="rounded-2xl border-2 border-[#047857]/40 dark:border-[#10B981]/50 bg-emerald-50/60 dark:bg-[#0D1A15] p-5 sm:p-6 space-y-4 shadow-[0_12px_32px_rgba(4,120,87,0.08)] dark:shadow-[0_12px_32px_rgba(16,185,129,0.12)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-emerald-200 dark:border-emerald-500/25">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] flex items-center justify-center shrink-0 shadow-sm">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#047857] dark:text-[#10B981]">
                Ação Imediata · Próximo Passo
              </p>
              <h2
                id="heading-what-now"
                className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight"
              >
                {strings.whatNowTitle}
              </h2>
            </div>
          </div>

          <Badge variant="accent">
            {report.nowActions.length}{' '}
            {report.nowActions.length === 1 ? 'prioridade ativa' : 'prioridades ativas'}
          </Badge>
        </div>

        {isKidsMode && (
          <p className="text-xs text-emerald-900 dark:text-emerald-200 bg-white/80 dark:bg-[#111113] px-3.5 py-2.5 rounded-lg border border-emerald-200 dark:border-emerald-500/30 font-medium">
            {KIDS_HOME_GUIDE.sections.whatToDoNow}
          </p>
        )}

        {report.nowActions.length === 0 ? (
          <div className="p-4 rounded-lg bg-white dark:bg-[#111113] border border-emerald-200 dark:border-emerald-500/30 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-200">
            Todas as prioridades imediatas estão em dia! Continua a acompanhar as tuas vendas e metas semanais.
          </div>
        ) : (
          <div
            className={`grid gap-3 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {report.nowActions.map((act, index) => {
              const isActionExpanded = Boolean(expandedActionIds[act.id]);
              return (
                <div
                  key={act.id}
                  className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] flex flex-col gap-2.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-[#047857] dark:text-[#10B981] tabular-nums">
                          0{index + 1}.
                        </span>
                        <Badge
                          variant={
                            act.urgency === 'alta'
                              ? 'danger'
                              : act.urgency === 'media'
                              ? 'warning'
                              : 'neutral'
                          }
                        >
                          {act.urgency === 'alta'
                            ? 'Urgente'
                            : act.urgency === 'media'
                            ? 'Importante'
                            : 'Recomendado'}
                        </Badge>
                      </div>
                      <p className="text-base font-extrabold text-zinc-950 dark:text-white truncate">
                        {act.title}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {act.reason && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedActionIds((prev) => ({
                              ...prev,
                              [act.id]: !prev[act.id],
                            }))
                          }
                          aria-expanded={isActionExpanded}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                        >
                          <span>{isActionExpanded ? 'Ocultar' : 'Saiba mais'}</span>
                          {isActionExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                      {act.calendarInstanceId && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            const blk = calendarBlocks.find(
                              (b) => b.instanceId === act.calendarInstanceId
                            );
                            if (blk) handleToggleBlockComplete(blk);
                          }}
                        >
                          Concluir (+10)
                        </Button>
                      )}
                      {act.targetView && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => onOpenCalendarTask(act.targetView!)}
                          rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
                        >
                          Abrir
                        </Button>
                      )}
                    </div>
                  </div>

                  {isActionExpanded && act.reason && (
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-2 border-t border-zinc-100 dark:border-zinc-800">
                      {act.reason}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. LINHA ANALÍTICA INFERIOR: MINIMIZADA POR DEFEITO (EXPANDE AO CLICAR) */}
      <Card padding="none">
        <button
          type="button"
          onClick={() => setShowDetailsSection((prev) => !prev)}
          aria-expanded={showDetailsSection}
          className="w-full px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-zinc-50/80 dark:hover:bg-[#141417] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <Activity className="w-4 h-4" />
            </div>
            <div className="min-w-0 border-l-3 border-[#047857] dark:border-[#10B981] pl-3">
              <h2 className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-white tracking-tight truncate">
                Departamentos, Alertas &amp; Atividade Recente
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                Progresso: {report.overallProgress}% · {report.alerts.length} alertas ·{' '}
                {recentActivities.length} registos recentes
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-[#10B981] shrink-0">
            <span>{showDetailsSection ? 'Minimizar detalhe' : 'Saiba mais'}</span>
            {showDetailsSection ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {showDetailsSection && (
          <div
            className={`p-5 border-t border-zinc-200 dark:border-zinc-800 grid gap-5 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            {/* Esquerda: Barras Horizontais por Departamento + Alertas */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
                  Progresso por Departamento
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigateTab('progress')}
                  className="text-xs font-semibold text-[#047857] dark:text-[#10B981] hover:underline cursor-pointer"
                >
                  Ver detalhe →
                </button>
              </div>

              <div className="space-y-2.5">
                {report.departments.map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => onOpenCalendarTask(dept.targetView)}
                    className="w-full text-left group cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white truncate pr-2">
                        {dept.name}
                      </span>
                      <span className="font-bold tabular-nums text-zinc-900 dark:text-zinc-100 shrink-0">
                        {dept.percent}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-sm bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-sm transition-all ${
                          dept.percent >= 75
                            ? 'bg-[#047857] dark:bg-[#10B981]'
                            : dept.percent >= 40
                            ? 'bg-zinc-700 dark:bg-zinc-400'
                            : 'bg-zinc-400 dark:bg-zinc-600'
                        }`}
                        style={{ width: `${Math.max(dept.percent, 4)}%` }}
                      />
                    </div>
                  </button>
                ))}
              </div>

              {report.alerts.length > 0 && (
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                    {strings.alertsTitle}
                  </span>
                  {report.alerts.map((al) => (
                    <div
                      key={al.id}
                      onClick={() => al.targetView && onOpenCalendarTask(al.targetView)}
                      className={`p-2.5 rounded-lg border text-xs flex items-start gap-2 ${
                        al.targetView ? 'cursor-pointer hover:opacity-90' : ''
                      } ${
                        al.severity === 'critical'
                          ? 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-200'
                          : al.severity === 'warning'
                          ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-200'
                          : 'bg-zinc-50 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="font-semibold">{al.title}</p>
                        <p className="text-[11px] opacity-85 mt-0.5">{al.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Direita: Tabela de Próximas Tarefas & Atividade Recente */}
            <div className="lg:col-span-7 lg:border-l lg:border-zinc-200 dark:lg:border-zinc-800 lg:pl-5 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                  <span>
                    {strings.upcomingTasksTitle} &amp; {strings.recentActivityTitle}
                  </span>
                </h3>

                {report.weeklyCalendarStats.upcomingPending.length > 0 && (
                  <div className="overflow-x-auto border border-zinc-200 dark:border-zinc-800 rounded-lg">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-[#141417] border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                          <th className="py-2 px-3 font-semibold">Próxima Tarefa</th>
                          <th className="py-2 px-3 font-semibold">Dia</th>
                          <th className="py-2 px-3 font-semibold text-right">Hora</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {report.weeklyCalendarStats.upcomingPending.slice(0, 4).map((blk) => {
                          const vis = resolveBlockVisual(blk, language);
                          return (
                            <tr
                              key={blk.instanceId}
                              className="hover:bg-zinc-50/80 dark:hover:bg-[#18181B]/70"
                            >
                              <td className="py-2 px-3 font-semibold text-zinc-900 dark:text-zinc-100 truncate max-w-[220px]">
                                {vis.title}
                              </td>
                              <td className="py-2 px-3 text-zinc-600 dark:text-zinc-400">
                                {strings.daysFull[blk.dayIndex]}
                              </td>
                              <td className="py-2 px-3 text-right font-semibold tabular-nums text-[#047857] dark:text-[#10B981]">
                                {blk.timeSlot}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                    {strings.recentActivityTitle}
                  </span>
                  {recentActivities.length === 0 ? (
                    <p className="text-xs text-zinc-400 py-3 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                      As tuas ações aparecerão aqui automaticamente.
                    </p>
                  ) : (
                    <div className="divide-y divide-zinc-100 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-lg">
                      {recentActivities.map((act) => (
                        <div
                          key={act.id}
                          className="px-3 py-2 text-xs flex items-center justify-between gap-2"
                        >
                          <span className="font-semibold text-zinc-800 dark:text-zinc-100 truncate">
                            {act.title}
                          </span>
                          <span className="text-[11px] text-zinc-400 tabular-nums shrink-0">
                            {new Date(act.timestamp).toLocaleString('pt-PT', {
                              day: '2-digit',
                              month: '2-digit',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}{' '}
                            · {act.category}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => onNavigateTab('history')}
              >
                Ver histórico completo →
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* 5. MEU CALENDÁRIO INTERATIVO (Grelha Bento Arredondada) */}
      <Card aria-labelledby="heading-my-calendar" padding="none">
        <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 bg-zinc-50/70 dark:bg-[#141417]">
          <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
            <Calendar className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
            <h2
              id="heading-my-calendar"
              className="text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 truncate"
            >
              {strings.myCalendarTitle}
            </h2>
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
              {report.weeklyCalendarStats.completed}/{report.weeklyCalendarStats.total}{' '}
              {strings.completedLabel} ({report.weeklyCalendarStats.percent}%)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
            {!isMobile && (
              <div className="flex items-center gap-1 text-xs mr-1">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                <select
                  aria-label="Início do dia"
                  value={calendarSettings.startHour}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateCalendarBlocks(calendarBlocks, {
                      startHour: val,
                      endHour: Math.max(val + 2, calendarSettings.endHour),
                    });
                  }}
                  className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-xs font-semibold text-zinc-800 dark:text-zinc-100 tabular-nums"
                >
                  {[5, 6, 7, 8, 9, 10, 11].map((h) => (
                    <option key={h} value={h}>
                      {String(h).padStart(2, '0')}h
                    </option>
                  ))}
                </select>
                <span className="text-zinc-400">–</span>
                <select
                  aria-label="Fim do dia"
                  value={calendarSettings.endHour}
                  onChange={(e) => {
                    onUpdateCalendarBlocks(calendarBlocks, {
                      startHour: calendarSettings.startHour,
                      endHour: Number(e.target.value),
                    });
                  }}
                  className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-xs font-semibold text-zinc-800 dark:text-zinc-100 tabular-nums"
                >
                  {[17, 18, 19, 20, 21, 22, 23].map((h) => (
                    <option key={h} value={h}>
                      {String(h).padStart(2, '0')}h
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Button
              variant="primary"
              size="sm"
              data-testid="btn-home-new-task"
              onClick={() => {
                setEditingBlock(null);
                setModalDefaultDay(todayDayIdx);
                setModalDefaultSlot(timeSlots[1] || timeSlots[0] || '09:00');
                setTaskModalOpen(true);
              }}
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              {strings.addCustomTask}
            </Button>

            <Button
              variant="secondary"
              size="sm"
              data-testid="btn-download-calendar"
              onClick={handleDownloadCalendar}
              leftIcon={<Download className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
            >
              <span className="hidden sm:inline">{strings.downloadCalendar}</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => window.print()}
              leftIcon={<Printer className="w-3.5 h-3.5" />}
              className="hidden sm:inline-flex"
            >
              {strings.printCalendar}
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={onEditCalendar}
              leftIcon={<Edit3 className="w-3.5 h-3.5" />}
            >
              {strings.editCalendar}
            </Button>
          </div>
        </div>

        {exportError && (
          <div
            role="alert"
            className="mx-5 mt-3 p-3 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{exportError}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportError(null)}
              aria-label="Fechar aviso"
              className="p-1 hover:bg-rose-100 dark:hover:bg-rose-500/20 rounded-md cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {isMobile ? (
          <div>
            <div className="grid grid-cols-7 gap-1 p-2 border-b border-zinc-200 dark:border-zinc-800">
              {WEEK_DAYS.map((day) => {
                const active = selectedMobileDay === day.index;
                const dayCount = calendarBlocks.filter(
                  (b) => b.dayIndex === day.index
                ).length;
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

            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {timeSlots.map((slot) => {
                const cellBlocks = calendarBlocks.filter(
                  (b) => b.dayIndex === selectedMobileDay && b.timeSlot === slot
                );
                if (cellBlocks.length === 0) return null;
                return (
                  <div key={slot} className="p-3 flex items-start gap-3">
                    <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 tabular-nums w-12 shrink-0 pt-2">
                      {slot}
                    </span>
                    <div className="flex-1 flex flex-col gap-2">
                      {cellBlocks.map((placed) => {
                        const def = getTaskBlockDefinition(placed.taskTypeId);
                        const vis = resolveBlockVisual(placed, language);
                        return (
                          <div
                            key={placed.instanceId}
                            className={`min-h-[44px] w-full px-3 py-2 rounded-lg border text-left text-xs font-semibold flex items-center justify-between gap-2 ${vis.accentBg} ${vis.accentBorder} ${vis.accentText} ${
                              placed.completed ? 'opacity-65' : ''
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handleToggleBlockComplete(placed)}
                              className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                                placed.completed
                                  ? 'bg-[#047857] border-[#047857] text-white'
                                  : 'bg-white/80 dark:bg-[#111113]/70 border-current/30'
                              }`}
                              aria-label="Concluir"
                            >
                              {placed.completed && <Check className="w-3.5 h-3.5" />}
                            </button>

                            <button
                              type="button"
                              data-testid={def ? `home-calendar-block-${def.id}` : undefined}
                              onClick={() => {
                                if (def) {
                                  onOpenCalendarTask(def.targetView);
                                } else {
                                  setEditingBlock(placed);
                                  setTaskModalOpen(true);
                                }
                              }}
                              className="flex-1 flex items-center gap-2 min-w-0 text-left cursor-pointer"
                            >
                              <DynamicIcon name={vis.iconName} className="w-4 h-4 shrink-0" />
                              <span className={`truncate ${placed.completed ? 'line-through' : ''}`}>
                                {vis.title}
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setEditingBlock(placed);
                                setTaskModalOpen(true);
                              }}
                              className="p-1.5 rounded-md hover:bg-black/10 cursor-pointer shrink-0"
                              aria-label="Editar tarefa"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              {calendarBlocks.filter((b) => b.dayIndex === selectedMobileDay).length === 0 && (
                <div className="p-6 text-center space-y-2">
                  <p className="text-xs text-zinc-400">
                    Nenhuma tarefa planeada para {strings.daysFull[selectedMobileDay]}.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setEditingBlock(null);
                      setModalDefaultDay(selectedMobileDay);
                      setModalDefaultSlot('09:00');
                      setTaskModalOpen(true);
                    }}
                  >
                    + Adicionar tarefa neste dia
                  </Button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Vista de Computador: Grelha Semanal Bento Arredondada */
          <div className="p-3 sm:p-4 bg-gradient-to-br from-emerald-50/45 via-zinc-50 to-zinc-100/70 dark:from-[#0C1613] dark:via-[#0D0D10] dark:to-[#131317] overflow-x-auto">
            <table className="w-full border-separate border-spacing-1.5 min-w-[780px]">
              <thead>
                <tr>
                  <th className="w-20 py-2.5 px-3 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/95 dark:bg-[#141417]">
                    {strings.hourCol}
                  </th>
                  {WEEK_DAYS.map((day) => {
                    const isToday = day.index === todayDayIdx;
                    return (
                      <th
                        key={day.index}
                        className={`py-2.5 px-2 text-center rounded-xl border min-w-[115px] ${
                          isToday
                            ? 'text-[#047857] dark:text-[#10B981] border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/80 dark:bg-emerald-500/10'
                            : 'text-zinc-900 dark:text-zinc-100 border-zinc-200/80 dark:border-zinc-800 bg-white/95 dark:bg-[#141417]'
                        }`}
                      >
                        <span className="block text-xs font-bold">
                          {strings.daysFull[day.index]}
                          {isToday && (
                            <span className="ml-1 text-[10px] font-bold uppercase opacity-80">
                              (Hoje)
                            </span>
                          )}
                        </span>
                        <span className="block text-[11px] font-medium opacity-65 mt-0.5 tabular-nums">
                          {weekDateLabels[day.index]}
                        </span>
                      </th>
                    );
                  })}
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
                            ? 'font-bold text-[#047857] dark:text-[#10B981] border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/10'
                            : 'font-semibold text-zinc-500 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-800 bg-white/85 dark:bg-[#111113]'
                        }`}
                      >
                        {slot}
                      </td>
                      {WEEK_DAYS.map((day) => {
                        const cellKey = `${day.index}-${slot}`;
                        const cellBlocks = calendarBlocks.filter(
                          (b) => b.dayIndex === day.index && b.timeSlot === slot
                        );
                        const isOver = dragOverCell === cellKey;
                        return (
                          <td
                            key={cellKey}
                            onDragOver={(e) => {
                              e.preventDefault();
                              if (dragOverCell !== cellKey) setDragOverCell(cellKey);
                            }}
                            onDragLeave={() => {
                              if (dragOverCell === cellKey) setDragOverCell(null);
                            }}
                            onDrop={() => handleDropMove(day.index, slot)}
                            onDoubleClick={() => {
                              setEditingBlock(null);
                              setModalDefaultDay(day.index);
                              setModalDefaultSlot(slot);
                              setTaskModalOpen(true);
                            }}
                            className={`p-1.5 align-top rounded-xl border min-h-[54px] h-[54px] transition-colors ${
                              isOver
                                ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 ring-1 ring-emerald-500'
                                : isHighlightedRow
                                ? 'bg-white/95 dark:bg-[#141417] border-emerald-200/80 dark:border-emerald-500/25'
                                : 'bg-white/90 dark:bg-[#111113] border-zinc-200/80 dark:border-zinc-800'
                            }`}
                          >
                            <div className="flex flex-col gap-1.5">
                              {cellBlocks.map((placed) => {
                                const def = getTaskBlockDefinition(placed.taskTypeId);
                                const vis = resolveBlockVisual(placed, language);
                                return (
                                  <div
                                    key={placed.instanceId}
                                    draggable
                                    onDragStart={() => setDraggedInstanceId(placed.instanceId)}
                                    className={`group w-full px-2 py-1.5 rounded-lg border text-left text-xs font-semibold flex items-center justify-between gap-1 transition-all ${vis.accentBg} ${vis.accentBorder} ${vis.accentText} ${
                                      placed.completed ? 'opacity-65' : ''
                                    }`}
                                    title={
                                      placed.notes ||
                                      `${vis.title} (${placed.durationMinutes || 60}m)`
                                    }
                                  >
                                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleToggleBlockComplete(placed);
                                        }}
                                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                                          placed.completed
                                            ? 'bg-[#047857] border-[#047857] text-white'
                                            : 'bg-white/75 dark:bg-[#111113]/60 border-current/30'
                                        }`}
                                        aria-label="Concluir tarefa"
                                      >
                                        {placed.completed && <Check className="w-2.5 h-2.5" />}
                                      </button>

                                      <button
                                        type="button"
                                        data-testid={
                                          def ? `home-calendar-block-${def.id}` : undefined
                                        }
                                        onClick={() => {
                                          if (def) {
                                            onOpenCalendarTask(def.targetView);
                                          } else {
                                            setEditingBlock(placed);
                                            setTaskModalOpen(true);
                                          }
                                        }}
                                        className="flex items-center gap-1.5 min-w-0 flex-1 text-left cursor-pointer"
                                      >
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
                                      </button>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setEditingBlock(placed);
                                        setTaskModalOpen(true);
                                      }}
                                      className="p-0.5 rounded opacity-60 group-hover:opacity-100 hover:bg-black/10 cursor-pointer shrink-0 print:hidden"
                                      aria-label={`Editar ${vis.title}`}
                                    >
                                      <Edit3 className="w-3 h-3" />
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
        )}
      </Card>

      {/* Modal de Criação / Edição de Tarefa */}
      <CalendarTaskModal
        isOpen={taskModalOpen}
        editingBlock={editingBlock}
        defaultDayIndex={modalDefaultDay}
        defaultTimeSlot={modalDefaultSlot}
        startHour={calendarSettings.startHour}
        endHour={calendarSettings.endHour}
        language={language}
        onClose={() => setTaskModalOpen(false)}
        onSave={(blockData, existingId) => {
          const nextBlocks = buildBlocksFromModalSave(
            calendarBlocks,
            blockData,
            existingId
          );
          onUpdateCalendarBlocks(
            nextBlocks,
            undefined,
            existingId
              ? 'Tarefa atualizada no calendário'
              : `Nova tarefa adicionada: ${blockData.customTitle || 'Bloco'}`
          );
        }}
        onDelete={(id) => {
          setTaskModalOpen(false);
          setPendingDeleteId(id);
        }}
        onOpenTool={onOpenCalendarTask}
      />

      {/* Confirmação para Apagar Tarefa */}
      <ConfirmDialog
        isOpen={Boolean(pendingDeleteId)}
        title="Apagar tarefa do calendário?"
        message="Esta ação remove a tarefa agendada desta semana."
        confirmLabel="Apagar"
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId) {
            const next = calendarBlocks.filter((b) => b.instanceId !== pendingDeleteId);
            onUpdateCalendarBlocks(next, undefined, 'Tarefa removida do calendário');
          }
          setPendingDeleteId(null);
        }}
      />
    </div>
  );
};
