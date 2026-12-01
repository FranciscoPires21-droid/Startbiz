import {
  AppLanguage,
  CalendarCategoryColor,
  ScheduledCalendarBlock,
} from '../types';
import {
  CALENDAR_COLOR_STYLES,
  getTaskBlockDefinition,
} from '../data/calendarTasks';
import { t } from '../i18n/translations';

export function resolveBlockVisual(
  block: ScheduledCalendarBlock,
  language: AppLanguage
): {
  title: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  dot: string;
  iconName: string;
  isCustom: boolean;
} {
  const strings = t(language);
  const def = getTaskBlockDefinition(block.taskTypeId);
  const isCustom = block.taskTypeId === 'custom' || !def;
  const colorKey: CalendarCategoryColor =
    block.categoryColor || def?.defaultColor || 'indigo';
  const colorStyle = CALENDAR_COLOR_STYLES[colorKey];

  if (isCustom) {
    return {
      title: block.customTitle || 'Tarefa Personalizada',
      accentBg: colorStyle.bg,
      accentBorder: colorStyle.border,
      accentText: colorStyle.text,
      dot: colorStyle.dot,
      iconName: 'Calendar',
      isCustom: true,
    };
  }

  return {
    title: strings.taskTitles[def.id] || def.title,
    accentBg: block.categoryColor ? colorStyle.bg : def.accentBg,
    accentBorder: block.categoryColor ? colorStyle.border : def.accentBorder,
    accentText: block.categoryColor ? colorStyle.text : def.accentText,
    dot: block.categoryColor ? colorStyle.dot : def.badgeDot,
    iconName: def.iconName,
    isCustom: false,
  };
}

export function buildBlocksFromModalSave(
  existingBlocks: ScheduledCalendarBlock[],
  blockData: Omit<ScheduledCalendarBlock, 'instanceId'>,
  existingInstanceId?: string
): ScheduledCalendarBlock[] {
  if (existingInstanceId) {
    return existingBlocks.map((b) =>
      b.instanceId === existingInstanceId
        ? { ...b, ...blockData, instanceId: existingInstanceId }
        : b
    );
  }

  const daysToCreate: number[] =
    blockData.repeatRule === 'daily'
      ? [0, 1, 2, 3, 4, 5, 6]
      : blockData.repeatRule === 'weekdays'
      ? [0, 1, 2, 3, 4]
      : [blockData.dayIndex];

  const created: ScheduledCalendarBlock[] = daysToCreate.map((dIdx, i) => ({
    ...blockData,
    dayIndex: dIdx,
    instanceId: `blk-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
  }));

  return [...existingBlocks, ...created];
}
