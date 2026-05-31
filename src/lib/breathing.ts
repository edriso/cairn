import type { BreathPhase } from './content';

/*
 * Pure breathing phase machine. It walks through a pattern's phases one second
 * at a time and counts completed cycles. Driven by a hook; kept pure for tests.
 */

export interface BreathState {
  phaseIndex: number;
  secondsLeft: number;
  cycles: number;
}

export function initBreath(phases: BreathPhase[]): BreathState {
  return { phaseIndex: 0, secondsLeft: phases[0].secs, cycles: 0 };
}

/** Advances the breathing machine by one second. */
export function tickBreath(state: BreathState, phases: BreathPhase[]): BreathState {
  if (state.secondsLeft > 1) {
    return { ...state, secondsLeft: state.secondsLeft - 1 };
  }

  // Move to the next phase, wrapping around and counting a completed cycle.
  const nextIndex = (state.phaseIndex + 1) % phases.length;
  const cycles = nextIndex === 0 ? state.cycles + 1 : state.cycles;
  return {
    phaseIndex: nextIndex,
    secondsLeft: phases[nextIndex].secs,
    cycles,
  };
}
