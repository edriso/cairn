/*
 * Pure focus-timer state machine: short single-task blocks with a short rest.
 * It models one tick (one second). Driven by a hook; kept pure for testing.
 */

export type FocusMode = 'focus' | 'rest';

export interface FocusConfig {
  focusMinutes: number;
  restMinutes: number;
}

export interface FocusTimerState {
  mode: FocusMode;
  secondsLeft: number;
}

export interface FocusTickResult {
  state: FocusTimerState;
  // True on the tick a focus block finishes (time to log a completed block).
  blockCompleted: boolean;
  // True whenever a phase ends; the UI pauses so the user chooses to continue.
  phaseEnded: boolean;
}

export function phaseSeconds(mode: FocusMode, config: FocusConfig): number {
  return (mode === 'focus' ? config.focusMinutes : config.restMinutes) * 60;
}

export function initFocusTimer(config: FocusConfig): FocusTimerState {
  return { mode: 'focus', secondsLeft: phaseSeconds('focus', config) };
}

/** Advances the timer by one second. */
export function tickFocusTimer(state: FocusTimerState, config: FocusConfig): FocusTickResult {
  if (state.secondsLeft > 1) {
    return {
      state: { mode: state.mode, secondsLeft: state.secondsLeft - 1 },
      blockCompleted: false,
      phaseEnded: false,
    };
  }

  // This tick ends the current phase. A finished focus phase moves to rest and
  // counts a completed block; a finished rest phase moves back to focus.
  if (state.mode === 'focus') {
    return {
      state: { mode: 'rest', secondsLeft: phaseSeconds('rest', config) },
      blockCompleted: true,
      phaseEnded: true,
    };
  }
  return {
    state: { mode: 'focus', secondsLeft: phaseSeconds('focus', config) },
    blockCompleted: false,
    phaseEnded: true,
  };
}
