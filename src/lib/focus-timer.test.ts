import { describe, expect, it } from 'vitest';
import { type FocusConfig, initFocusTimer, phaseSeconds, tickFocusTimer } from './focus-timer';

const config: FocusConfig = { focusMinutes: 15, restMinutes: 3 };

describe('focus-timer', () => {
  it('starts in focus mode with the full focus duration', () => {
    expect(initFocusTimer(config)).toEqual({ mode: 'focus', secondsLeft: 900 });
  });

  it('counts down within a phase without events', () => {
    const result = tickFocusTimer({ mode: 'focus', secondsLeft: 900 }, config);
    expect(result.state.secondsLeft).toBe(899);
    expect(result.blockCompleted).toBe(false);
    expect(result.phaseEnded).toBe(false);
  });

  it('completes a block and switches to rest at the end of a focus phase', () => {
    const result = tickFocusTimer({ mode: 'focus', secondsLeft: 1 }, config);
    expect(result.state).toEqual({ mode: 'rest', secondsLeft: phaseSeconds('rest', config) });
    expect(result.blockCompleted).toBe(true);
    expect(result.phaseEnded).toBe(true);
  });

  it('switches back to focus at the end of a rest phase, without counting a block', () => {
    const result = tickFocusTimer({ mode: 'rest', secondsLeft: 1 }, config);
    expect(result.state).toEqual({ mode: 'focus', secondsLeft: 900 });
    expect(result.blockCompleted).toBe(false);
    expect(result.phaseEnded).toBe(true);
  });
});
