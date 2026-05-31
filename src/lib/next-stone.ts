import type { RitualStepId } from './content';

/*
 * Pure logic for the home "ritual": which single movement is next, and the
 * status of each of the three steps. Kept out of the component so it is testable.
 */

export type StepStatus = 'now' | 'done' | 'todo';

export interface RitualContext {
  hasIntention: boolean;
  reflected: boolean;
  blocks: number;
  hour: number;
}

/** The one movement the home screen should guide the user toward next. */
export function computeNextStone(
  ctx: Pick<RitualContext, 'hasIntention' | 'reflected' | 'hour'>,
): RitualStepId {
  if (!ctx.hasIntention) {
    return 'arrive';
  }
  if (ctx.hour >= 18 && !ctx.reflected) {
    return 'release';
  }
  return 'focus';
}

/** The status of one ritual step, given the current context and the next step. */
export function ritualStepStatus(
  id: RitualStepId,
  ctx: RitualContext,
  nextId: RitualStepId,
): StepStatus {
  if (id === 'arrive') {
    return ctx.hasIntention ? 'done' : 'now';
  }
  if (id === 'focus') {
    if (nextId === 'focus') {
      return 'now';
    }
    return ctx.blocks > 0 ? 'done' : 'todo';
  }
  // release
  if (ctx.reflected) {
    return 'done';
  }
  return nextId === 'release' ? 'now' : 'todo';
}
