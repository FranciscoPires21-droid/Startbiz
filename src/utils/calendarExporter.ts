import {
  AppLanguage,
  CalendarSettings,
  ScheduledCalendarBlock,
  ThemeMode,
} from '../types';
import {
  CALENDAR_COLOR_STYLES,
  getTaskBlockDefinition,
  getTimeSlotsForRange,
} from '../data/calendarTasks';
import { t } from '../i18n/translations';
import {
  ExportPngResult,
  exportCanvasAsPng,
  sanitizeFilename,
} from './pngExporter';

interface ExportCalendarOptions {
  blocks: ScheduledCalendarBlock[];
  companyName: string;
  language: AppLanguage;
  theme: ThemeMode;
  calendarSettings?: CalendarSettings;
}

const TASK_HEX_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  company_identity: { bg: '#EEF2FF', border: '#818CF8', text: '#312E81' },
  brand_identity: { bg: '#F5F3FF', border: '#A78BFA', text: '#4C1D95' },
  manage_money: { bg: '#ECFDF5', border: '#34D399', text: '#064E3B' },
  manage_stock: { bg: '#FFFBEB', border: '#FBBF24', text: '#78350F' },
  clients: { bg: '#F0F9FF', border: '#38BDF8', text: '#0C4A6E' },
  marketing: { bg: '#FFF1F2', border: '#FB7185', text: '#881337' },
  team: { bg: '#F0FDFA', border: '#2DD4BF', text: '#134E4A' },
  audit_test: { bg: '#F1F5F9', border: '#94A3B8', text: '#1E293B' },
  business_plan: { bg: '#EFF6FF', border: '#60A5FA', text: '#1E3A8A' },
  presentation: { bg: '#FAF5FF', border: '#C084FC', text: '#581C87' },
};

export function exportCalendarPng({
  blocks,
  companyName,
  language,
  theme,
  calendarSettings,
}: ExportCalendarOptions): Promise<ExportPngResult> {
  const strings = t(language);
  const slots = getTimeSlotsForRange(
    calendarSettings?.startHour ?? 8,
    calendarSettings?.endHour ?? 20
  );
  const width = 1600;
  const headerHeight = 110;
  const tableHeaderHeight = 52;
  const rowHeight = 72;
  const paddingX = 40;
  const timeColWidth = 96;
  const height = headerHeight + tableHeaderHeight + slots.length * rowHeight + 44;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return Promise.resolve({
      ok: false,
      error: 'Não foi possível inicializar a exportação do calendário.',
    });
  }

  const isDark = theme === 'dark';

  ctx.fillStyle = isDark ? '#071126' : '#F8FAFC';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = isDark ? '#FFFFFF' : '#0F172A';
  ctx.font = '800 32px "Plus Jakarta Sans", Arial, sans-serif';
  const titleText = companyName.trim()
    ? `${companyName.trim()} — ${strings.myCalendarTitle}`
    : `StartBiz — ${strings.myCalendarTitle}`;
  ctx.fillText(titleText, paddingX, 54);

  const completedCount = blocks.filter((b) => b.completed).length;
  ctx.fillStyle = isDark ? '#CBD5E1' : '#64748B';
  ctx.font = '500 16px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `${strings.weeklySchedule} · ${blocks.length} ${strings.blocksCount} · ${completedCount} ${strings.completedLabel}`,
    paddingX,
    84
  );

  const tableX = paddingX;
  const tableY = headerHeight;
  const tableW = width - paddingX * 2;
  const dayColW = (tableW - timeColWidth) / 7;

  ctx.fillStyle = isDark ? '#0D1B3A' : '#FFFFFF';
  ctx.fillRect(tableX, tableY, tableW, tableHeaderHeight + slots.length * rowHeight);

  ctx.fillStyle = isDark ? '#102247' : '#F1F5F9';
  ctx.fillRect(tableX, tableY, tableW, tableHeaderHeight);

  ctx.strokeStyle = isDark ? '#1E3461' : '#E2E8F0';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(tableX, tableY, tableW, tableHeaderHeight + slots.length * rowHeight);

  ctx.fillStyle = isDark ? '#FFFFFF' : '#334155';
  ctx.font = '700 15px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(strings.hourCol, tableX + timeColWidth / 2, tableY + tableHeaderHeight / 2);

  for (let d = 0; d < 7; d++) {
    const colX = tableX + timeColWidth + d * dayColW;
    ctx.beginPath();
    ctx.moveTo(colX, tableY);
    ctx.lineTo(colX, tableY + tableHeaderHeight + slots.length * rowHeight);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#FFFFFF' : '#0F172A';
    ctx.fillText(strings.daysFull[d], colX + dayColW / 2, tableY + tableHeaderHeight / 2);
  }

  slots.forEach((slot, rIdx) => {
    const rowY = tableY + tableHeaderHeight + rIdx * rowHeight;

    ctx.strokeStyle = isDark ? '#1E3461' : '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(tableX, rowY);
    ctx.lineTo(tableX + tableW, rowY);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#CBD5E1' : '#64748B';
    ctx.font = '700 14px "Plus Jakarta Sans", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(slot, tableX + timeColWidth / 2, rowY + rowHeight / 2);

    for (let d = 0; d < 7; d++) {
      const cellBlocks = blocks.filter((b) => b.dayIndex === d && b.timeSlot === slot);
      if (cellBlocks.length === 0) continue;

      const cellX = tableX + timeColWidth + d * dayColW;
      const maxVisible = Math.min(cellBlocks.length, 2);
      const itemHeight = (rowHeight - 12 - (maxVisible - 1) * 4) / maxVisible;

      cellBlocks.slice(0, 2).forEach((blk, idx) => {
        const def = getTaskBlockDefinition(blk.taskTypeId);
        const colors = blk.categoryColor
          ? CALENDAR_COLOR_STYLES[blk.categoryColor].hex
          : def
          ? TASK_HEX_COLORS[def.id] || TASK_HEX_COLORS.company_identity
          : CALENDAR_COLOR_STYLES.indigo.hex;

        const bx = cellX + 6;
        const by = rowY + 6 + idx * (itemHeight + 4);
        const bw = dayColW - 12;

        ctx.fillStyle = colors.bg;
        ctx.strokeStyle = colors.border;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, itemHeight, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = colors.text;
        ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const rawLabel =
          blk.taskTypeId === 'custom'
            ? blk.customTitle || 'Tarefa'
            : strings.taskTitles[blk.taskTypeId] || def?.title || 'Tarefa';
        const prefix = blk.completed ? '✓ ' : '';
        const durSuffix = blk.durationMinutes && blk.durationMinutes !== 60 ? ` (${blk.durationMinutes}m)` : '';
        ctx.fillText(`${prefix}${rawLabel}${durSuffix}`, bx + 8, by + itemHeight / 2, bw - 16);
      });
    }
  });

  const slug = sanitizeFilename(companyName, 'startbiz');
  return exportCanvasAsPng(canvas, `${slug}_calendario.png`);
}
