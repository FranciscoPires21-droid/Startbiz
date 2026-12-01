import { describe, expect, it } from 'vitest';
import { ESSENTIAL_TASK_IDS } from '../../data/calendarTasks';
import { generateCalendarFromFreeHours } from '../calendarGenerator';

describe('generateCalendarFromFreeHours', () => {
  it('places all 6 essential blocks cleanly within declared free days and hours', () => {
    const result = generateCalendarFromFreeHours({
      freeDays: [0, 2, 4], // Segunda, Quarta, Sexta
      freeStartHour: 14,
      freeEndHour: 18,
      maxTasksPerDay: 2,
      includeOptionals: false,
      mode: 'replace',
    });

    expect(result.missingEssentialCount).toBe(0);
    expect(result.placedCount).toBe(ESSENTIAL_TASK_IDS.length);
    expect(result.blocks).toHaveLength(ESSENTIAL_TASK_IDS.length);

    result.blocks.forEach((blk) => {
      expect([0, 2, 4]).toContain(blk.dayIndex);
      const hour = Number(blk.timeSlot.split(':')[0]);
      expect(hour).toBeGreaterThanOrEqual(14);
      expect(hour).toBeLessThanOrEqual(18);
    });
  });

  it('merges into existing schedule without overwriting occupied slots or duplicating existing task types', () => {
    const existing = [
      {
        instanceId: 'existing-1',
        taskTypeId: 'company_identity' as const,
        dayIndex: 1,
        timeSlot: '10:00',
        completed: true,
      },
    ];

    const result = generateCalendarFromFreeHours({
      freeDays: [1, 3],
      freeStartHour: 10,
      freeEndHour: 15,
      maxTasksPerDay: 3,
      includeOptionals: true,
      mode: 'merge',
      existingBlocks: existing,
    });

    expect(result.blocks[0].instanceId).toBe('existing-1');
    expect(result.missingEssentialCount).toBe(0);
    const slotKeys = result.blocks.map((b) => `${b.dayIndex}-${b.timeSlot}`);
    expect(new Set(slotKeys).size).toBe(slotKeys.length);
    const companyIdentityCount = result.blocks.filter(
      (b) => b.taskTypeId === 'company_identity'
    ).length;
    expect(companyIdentityCount).toBe(1);
  });

  it('falls back past maxTasksPerDay for essentials when user only selects one free day', () => {
    const result = generateCalendarFromFreeHours({
      freeDays: [5], // apenas Sábado
      freeStartHour: 9,
      freeEndHour: 17,
      maxTasksPerDay: 1,
      includeOptionals: false,
      mode: 'replace',
    });

    expect(result.missingEssentialCount).toBe(0);
    expect(result.blocks).toHaveLength(ESSENTIAL_TASK_IDS.length);
    expect(result.blocks.every((b) => b.dayIndex === 5)).toBe(true);
  });
});
