import { CALENDAR_TASK_BLOCKS, ESSENTIAL_TASK_IDS } from '../data/calendarTasks';
import { CalendarSettings, CalendarTaskId, ScheduledCalendarBlock } from '../types';

export interface FreeHoursCalendarConfig {
  freeDays: number[]; // 0 = Segunda ... 6 = Domingo
  freeStartHour: number; // e.g. 9
  freeEndHour: number; // e.g. 18 (exclusive or inclusive up to endHour)
  maxTasksPerDay: number; // e.g. 2
  includeOptionals: boolean;
  mode: 'replace' | 'merge';
  existingBlocks?: ScheduledCalendarBlock[];
}

export interface GeneratedCalendarResult {
  blocks: ScheduledCalendarBlock[];
  calendarSettings: CalendarSettings;
  placedCount: number;
  missingEssentialCount: number;
}

const OPTIONAL_TASK_IDS: CalendarTaskId[] = CALENDAR_TASK_BLOCKS.filter(
  (b) => !b.isEssential
).map((b) => b.id);

export function generateCalendarFromFreeHours(
  config: FreeHoursCalendarConfig
): GeneratedCalendarResult {
  const validDays = Array.from(
    new Set(
      (config.freeDays || [])
        .filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
    )
  ).sort((a, b) => a - b);

  const daysToUse = validDays.length > 0 ? validDays : [0, 1, 2, 3, 4];
  const startHour = Math.max(5, Math.min(20, Math.floor(config.freeStartHour || 9)));
  const endHour = Math.max(startHour + 1, Math.min(23, Math.floor(config.freeEndHour || 18)));
  const maxPerDay = Math.max(1, Math.min(6, Math.floor(config.maxTasksPerDay || 2)));

  const freeSlots: string[] = [];
  for (let h = startHour; h <= endHour; h++) {
    freeSlots.push(`${String(h).padStart(2, '0')}:00`);
  }

  const baseBlocks: ScheduledCalendarBlock[] =
    config.mode === 'merge' && Array.isArray(config.existingBlocks)
      ? [...config.existingBlocks]
      : [];

  // Track occupied slots and already placed task types when merging
  const occupiedKeys = new Set(
    baseBlocks.map((b) => `${b.dayIndex}-${b.timeSlot}`)
  );
  const existingTaskIds = new Set<string>(
    baseBlocks.map((b) => b.taskTypeId)
  );
  const dayLoad = new Map<number, number>();
  daysToUse.forEach((d) => {
    dayLoad.set(
      d,
      baseBlocks.filter((b) => b.dayIndex === d).length
    );
  });

  // Build candidate slots distributed round-robin across free days and free hours
  const candidateSlots: { dayIndex: number; timeSlot: string }[] = [];
  for (let sIdx = 0; sIdx < freeSlots.length; sIdx++) {
    for (let dIdx = 0; dIdx < daysToUse.length; dIdx++) {
      const dayIndex = daysToUse[dIdx];
      const timeSlot = freeSlots[sIdx];
      const key = `${dayIndex}-${timeSlot}`;
      if (!occupiedKeys.has(key)) {
        candidateSlots.push({ dayIndex, timeSlot });
      }
    }
  }

  const missingEssentials = ESSENTIAL_TASK_IDS.filter(
    (id) => !existingTaskIds.has(id)
  );
  const optionalsToAdd = config.includeOptionals
    ? OPTIONAL_TASK_IDS.filter((id) => !existingTaskIds.has(id))
    : [];

  const queue: CalendarTaskId[] = [...missingEssentials, ...optionalsToAdd];

  const generated: ScheduledCalendarBlock[] = [];
  const usedSlotKeys = new Set<string>(occupiedKeys);

  // First pass: respect maxPerDay while distributing essentials evenly
  // Second pass (for essentials only): allow exceeding maxPerDay if user has few days/slots
  const placeTask = (taskTypeId: CalendarTaskId, ignoreDailyCap: boolean): boolean => {
    // Sort candidate slots so least-loaded free days come first
    const available = candidateSlots.filter((slot) => {
      const key = `${slot.dayIndex}-${slot.timeSlot}`;
      if (usedSlotKeys.has(key)) return false;
      if (!ignoreDailyCap && (dayLoad.get(slot.dayIndex) || 0) >= maxPerDay) {
        return false;
      }
      return true;
    });

    if (available.length === 0) return false;

    available.sort((a, b) => {
      const loadDiff = (dayLoad.get(a.dayIndex) || 0) - (dayLoad.get(b.dayIndex) || 0);
      if (loadDiff !== 0) return loadDiff;
      return a.timeSlot.localeCompare(b.timeSlot);
    });

    const chosen = available[0];
    const chosenKey = `${chosen.dayIndex}-${chosen.timeSlot}`;
    usedSlotKeys.add(chosenKey);
    dayLoad.set(chosen.dayIndex, (dayLoad.get(chosen.dayIndex) || 0) + 1);

    generated.push({
      instanceId: `blk-gen-${Date.now()}-${generated.length}-${Math.random()
        .toString(36)
        .slice(2, 6)}`,
      taskTypeId,
      dayIndex: chosen.dayIndex,
      timeSlot: chosen.timeSlot,
      durationMinutes: 60,
      repeatRule: 'none',
      completed: false,
    });
    return true;
  };

  for (const taskId of queue) {
    const isEssential = ESSENTIAL_TASK_IDS.includes(taskId);
    const placed = placeTask(taskId, false);
    if (!placed && isEssential) {
      placeTask(taskId, true);
    }
  }

  const finalBlocks = [...baseBlocks, ...generated];
  const minPlacedHour = finalBlocks.reduce((min, b) => {
    const h = Number(b.timeSlot.split(':')[0]);
    return Number.isFinite(h) ? Math.min(min, h) : min;
  }, startHour);
  const maxPlacedHour = finalBlocks.reduce((max, b) => {
    const h = Number(b.timeSlot.split(':')[0]);
    return Number.isFinite(h) ? Math.max(max, h) : max;
  }, endHour);

  const finalSettings: CalendarSettings = {
    startHour: Math.max(5, Math.min(11, Math.min(8, minPlacedHour))),
    endHour: Math.max(17, Math.min(23, Math.max(20, maxPlacedHour))),
  };

  const placedEssentialIds = new Set(
    finalBlocks
      .map((b) => b.taskTypeId)
      .filter((id): id is CalendarTaskId => ESSENTIAL_TASK_IDS.includes(id as CalendarTaskId))
  );

  return {
    blocks: finalBlocks,
    calendarSettings: finalSettings,
    placedCount: generated.length,
    missingEssentialCount: ESSENTIAL_TASK_IDS.filter(
      (id) => !placedEssentialIds.has(id)
    ).length,
  };
}
