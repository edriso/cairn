import type { DailyData } from '@/types/domain';
import { addDays, todayKey } from './date';

/*
 * Pure streak and day-rollover logic. Kept out of components so it is easy to
 * test. The streak counts consecutive days with at least one activity.
 */

/**
 * The streak value after the user does something `now`.
 * - Same day as last activity: unchanged (one bump per day).
 * - The day right after the last activity: +1 (the streak continues).
 * - Any larger gap (or a first ever activity): resets to 1.
 */
export function nextStreak(data: Pick<DailyData, 'streak' | 'lastActiveDay'>, now: Date): number {
  const today = todayKey(now);
  const yesterday = todayKey(addDays(now, -1));

  if (data.lastActiveDay === today) {
    return data.streak;
  }
  if (data.lastActiveDay === yesterday) {
    return data.streak + 1;
  }
  return 1;
}

/**
 * Resets the daily counters when the calendar day has changed. The streak,
 * reflections, and lastActiveDay are left untouched here (the streak only
 * changes when the user is active again).
 */
export function rollOverDaily(data: DailyData, now: Date = new Date()): DailyData {
  const today = todayKey(now);
  if (data.day === today) {
    return data;
  }
  return {
    ...data,
    day: today,
    intention: '',
    blocks: 0,
    urges: 0,
    reflectedToday: false,
  };
}
