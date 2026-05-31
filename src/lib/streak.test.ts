import { describe, expect, it } from 'vitest';
import type { DailyData } from '@/types/domain';
import { nextStreak, rollOverDaily } from './streak';

// A fixed local date: 10 March 2026, midday. Day key is "2026-03-10".
const NOW = new Date(2026, 2, 10, 12, 0, 0);

function data(overrides: Partial<DailyData> = {}): DailyData {
  return {
    day: '2026-03-10',
    intention: '',
    blocks: 0,
    urges: 0,
    streak: 0,
    reflectedToday: false,
    reflections: [],
    lastActiveDay: null,
    ...overrides,
  };
}

describe('nextStreak', () => {
  it('starts a streak at 1 on the first ever activity', () => {
    expect(nextStreak(data({ lastActiveDay: null, streak: 0 }), NOW)).toBe(1);
  });

  it('does not change when already active today', () => {
    expect(nextStreak(data({ lastActiveDay: '2026-03-10', streak: 4 }), NOW)).toBe(4);
  });

  it('continues the streak when the last activity was yesterday', () => {
    expect(nextStreak(data({ lastActiveDay: '2026-03-09', streak: 4 }), NOW)).toBe(5);
  });

  it('resets to 1 after a missed day', () => {
    expect(nextStreak(data({ lastActiveDay: '2026-03-08', streak: 4 }), NOW)).toBe(1);
  });
});

describe('rollOverDaily', () => {
  it('returns the same data when the day has not changed', () => {
    const today = data({ day: '2026-03-10', blocks: 3 });
    expect(rollOverDaily(today, NOW)).toBe(today);
  });

  it('resets daily counters on a new day but keeps streak and reflections', () => {
    const yesterday = data({
      day: '2026-03-09',
      intention: 'ship the thing',
      blocks: 3,
      urges: 2,
      reflectedToday: true,
      streak: 5,
      reflections: [{ prompt: 'p', text: 't', at: 1 }],
      lastActiveDay: '2026-03-09',
    });

    const rolled = rollOverDaily(yesterday, NOW);

    expect(rolled.day).toBe('2026-03-10');
    expect(rolled.intention).toBe('');
    expect(rolled.blocks).toBe(0);
    expect(rolled.urges).toBe(0);
    expect(rolled.reflectedToday).toBe(false);
    // Preserved across the day boundary.
    expect(rolled.streak).toBe(5);
    expect(rolled.reflections).toHaveLength(1);
    expect(rolled.lastActiveDay).toBe('2026-03-09');
  });
});
