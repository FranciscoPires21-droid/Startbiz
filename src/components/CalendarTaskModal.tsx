import React, { useState, useEffect } from 'react';
import {
  Check,
  Trash2,
  Clock,
  Repeat,
  FileText,
  Palette,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import {
  AppLanguage,
  CalendarCategoryColor,
  CalendarRepeatRule,
  CalendarTargetView,
  ScheduledCalendarBlock,
} from '../types';
import {
  CALENDAR_COLOR_STYLES,
  getTaskBlockDefinition,
  getTimeSlotsForRange,
} from '../data/calendarTasks';
import { t } from '../i18n/translations';
import { Button, FieldLabel, Input, Modal, Select, Textarea } from './ui';

interface CalendarTaskModalProps {
  isOpen: boolean;
  editingBlock: ScheduledCalendarBlock | null;
  defaultDayIndex?: number;
  defaultTimeSlot?: string;
  startHour?: number;
  endHour?: number;
  language: AppLanguage;
  onClose: () => void;
  onSave: (
    blockData: Omit<ScheduledCalendarBlock, 'instanceId'>,
    existingInstanceId?: string
  ) => void;
  onDelete?: (instanceId: string) => void;
  onOpenTool?: (targetView: CalendarTargetView) => void;
}

const COLOR_KEYS: CalendarCategoryColor[] = [
  'indigo',
  'violet',
  'cyan',
  'emerald',
  'amber',
  'rose',
  'slate',
];

const REPEAT_OPTIONS: { value: CalendarRepeatRule; label: string }[] = [
  { value: 'none', label: 'Sem repetição' },
  { value: 'daily', label: 'Todos os dias (Seg–Dom)' },
  { value: 'weekdays', label: 'Dias úteis (Seg–Sex)' },
  { value: 'weekly', label: 'Semanal (este dia)' },
];

export const CalendarTaskModal: React.FC<CalendarTaskModalProps> = ({
  isOpen,
  editingBlock,
  defaultDayIndex = 0,
  defaultTimeSlot = '09:00',
  startHour = 8,
  endHour = 20,
  language,
  onClose,
  onSave,
  onDelete,
  onOpenTool,
}) => {
  const strings = t(language);
  const timeSlots = getTimeSlotsForRange(startHour, endHour);

  const isCustom = !editingBlock || editingBlock.taskTypeId === 'custom';
  const def = editingBlock ? getTaskBlockDefinition(editingBlock.taskTypeId) : undefined;

  const [customTitle, setCustomTitle] = useState('');
  const [dayIndex, setDayIndex] = useState<number>(defaultDayIndex);
  const [timeSlot, setTimeSlot] = useState<string>(defaultTimeSlot);
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [categoryColor, setCategoryColor] = useState<CalendarCategoryColor>('indigo');
  const [notes, setNotes] = useState('');
  const [repeatRule, setRepeatRule] = useState<CalendarRepeatRule>('none');
  const [completed, setCompleted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    if (editingBlock) {
      setCustomTitle(editingBlock.customTitle || '');
      setDayIndex(editingBlock.dayIndex);
      setTimeSlot(editingBlock.timeSlot);
      setDurationMinutes(editingBlock.durationMinutes || 60);
      setCategoryColor(
        editingBlock.categoryColor || def?.defaultColor || 'indigo'
      );
      setNotes(editingBlock.notes || '');
      setRepeatRule(editingBlock.repeatRule || 'none');
      setCompleted(Boolean(editingBlock.completed));
    } else {
      setCustomTitle('');
      setDayIndex(defaultDayIndex);
      setTimeSlot(
        timeSlots.includes(defaultTimeSlot) ? defaultTimeSlot : timeSlots[0] || '09:00'
      );
      setDurationMinutes(60);
      setCategoryColor('indigo');
      setNotes('');
      setRepeatRule('none');
      setCompleted(false);
    }
  }, [isOpen, editingBlock, defaultDayIndex, defaultTimeSlot]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCustom && !customTitle.trim()) {
      setErrorMsg('Escreve um título para a tarefa.');
      return;
    }

    onSave(
      {
        taskTypeId: editingBlock ? editingBlock.taskTypeId : 'custom',
        customTitle: isCustom ? customTitle.trim() : undefined,
        dayIndex,
        timeSlot,
        durationMinutes,
        categoryColor,
        notes: notes.trim(),
        repeatRule,
        completed,
        completedAt: completed
          ? editingBlock?.completedAt || new Date().toISOString()
          : undefined,
      },
      editingBlock?.instanceId
    );
    onClose();
  };

  const titleDisplay = editingBlock
    ? editingBlock.taskTypeId === 'custom'
      ? 'Editar Tarefa Personalizada'
      : strings.taskTitles[editingBlock.taskTypeId] || def?.title || 'Editar Bloco'
    : 'Nova Tarefa no Calendário';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      labelledBy="calendar-task-modal-title"
      title={titleDisplay}
      description={def ? strings.taskDescs[def.id] || def.shortDesc : undefined}
    >
      <form id="calendar-task-form" onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-medium text-rose-700 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        {isCustom && (
          <Input
            label="Título da Tarefa"
            required
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="Ex: Contactar fornecedor, Gravar Reels, Rever faturas..."
            autoFocus
          />
        )}

        {/* Dia, Hora e Duração */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            label="Dia"
            value={dayIndex}
            onChange={(e) => setDayIndex(Number(e.target.value))}
          >
            {strings.daysFull.map((dLabel, idx) => (
              <option key={idx} value={idx}>
                {dLabel}
              </option>
            ))}
          </Select>

          <div>
            <FieldLabel className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-zinc-400" />
              <span>Horário</span>
            </FieldLabel>
            <Select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="tabular-nums"
            >
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </Select>
          </div>

          <Select
            label="Duração"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            className="tabular-nums"
          >
            <option value={30}>30 min</option>
            <option value={60}>1 hora (60m)</option>
            <option value={90}>1h 30m</option>
            <option value={120}>2 horas</option>
          </Select>
        </div>

        {/* Categoria / Cor */}
        <div>
          <FieldLabel className="flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-zinc-400" />
            <span>Categoria</span>
          </FieldLabel>
          <div className="flex flex-wrap gap-2">
            {COLOR_KEYS.map((key) => {
              const style = CALENDAR_COLOR_STYLES[key];
              const selected = categoryColor === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategoryColor(key)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors ${
                    selected
                      ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                  <span>{style.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Repetição */}
        <div>
          <FieldLabel className="flex items-center gap-1.5">
            <Repeat className="w-3.5 h-3.5 text-zinc-400" />
            <span>Repetição</span>
          </FieldLabel>
          <Select
            value={repeatRule}
            onChange={(e) => setRepeatRule(e.target.value as CalendarRepeatRule)}
            hint={
              !editingBlock && (repeatRule === 'daily' || repeatRule === 'weekdays')
                ? 'Será replicada automaticamente nos dias selecionados à hora escolhida.'
                : undefined
            }
          >
            {REPEAT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </div>

        {/* Notas e Descrição */}
        <div>
          <FieldLabel className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-zinc-400" />
            <span>Descrição / Notas</span>
          </FieldLabel>
          <Textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Detalhes, checklist rápida ou links..."
            className="resize-none"
          />
        </div>

        {/* Estado concluído */}
        {editingBlock && (
          <button
            type="button"
            onClick={() => setCompleted((v) => !v)}
            className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
              completed
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-500/15 dark:border-emerald-500/35 dark:text-emerald-200'
                : 'bg-zinc-50 border-zinc-200 text-zinc-700 dark:bg-[#18181B] dark:border-zinc-800 dark:text-zinc-200'
            }`}
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {completed ? 'Tarefa marcada como concluída' : 'Marcar tarefa como concluída'}
              </span>
            </span>
            <span className="text-[11px] uppercase tracking-wider">
              {completed ? 'Concluída' : 'Pendente'}
            </span>
          </button>
        )}

        {/* Rodapé de Ações */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2">
            {editingBlock && onDelete && (
              <Button
                variant="secondary"
                size="md"
                onClick={() => onDelete(editingBlock.instanceId)}
                leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-500" />}
                className="text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30 hover:bg-rose-50 dark:hover:bg-rose-500/10"
              >
                Apagar
              </Button>
            )}

            {def && onOpenTool && (
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  onClose();
                  onOpenTool(def.targetView);
                }}
                leftIcon={<ExternalLink className="w-3.5 h-3.5" />}
              >
                Abrir Ferramenta
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <Button variant="secondary" size="md" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<Check className="w-3.5 h-3.5" />}
            >
              Guardar
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
