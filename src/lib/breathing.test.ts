import { describe, expect, it } from 'vitest';
import { breathing } from './content';
import { initBreath, tickBreath } from './breathing';

const boxPhases = breathing.box.phases; // four 4-second phases

describe('breathing machine', () => {
  it('starts at the first phase with its full count', () => {
    expect(initBreath(boxPhases)).toEqual({ phaseIndex: 0, secondsLeft: 4, cycles: 0 });
  });

  it('counts down within a phase', () => {
    expect(tickBreath({ phaseIndex: 0, secondsLeft: 4, cycles: 0 }, boxPhases)).toEqual({
      phaseIndex: 0,
      secondsLeft: 3,
      cycles: 0,
    });
  });

  it('moves to the next phase when the count runs out', () => {
    expect(tickBreath({ phaseIndex: 0, secondsLeft: 1, cycles: 0 }, boxPhases)).toEqual({
      phaseIndex: 1,
      secondsLeft: 4,
      cycles: 0,
    });
  });

  it('counts a completed cycle when wrapping back to the first phase', () => {
    const lastPhase = boxPhases.length - 1;
    expect(tickBreath({ phaseIndex: lastPhase, secondsLeft: 1, cycles: 0 }, boxPhases)).toEqual({
      phaseIndex: 0,
      secondsLeft: 4,
      cycles: 1,
    });
  });
});
