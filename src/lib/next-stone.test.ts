import { describe, expect, it } from 'vitest';
import { computeNextStone, ritualStepStatus } from './next-stone';

describe('computeNextStone', () => {
  it('points to Arrive when there is no intention yet', () => {
    expect(computeNextStone({ hasIntention: false, reflected: false, hour: 10 })).toBe('arrive');
  });

  it('points to Focus during the day once an intention is set', () => {
    expect(computeNextStone({ hasIntention: true, reflected: false, hour: 10 })).toBe('focus');
  });

  it('points to Release in the evening when not yet reflected', () => {
    expect(computeNextStone({ hasIntention: true, reflected: false, hour: 20 })).toBe('release');
  });

  it('stays on Focus in the evening once already reflected', () => {
    expect(computeNextStone({ hasIntention: true, reflected: true, hour: 20 })).toBe('focus');
  });
});

describe('ritualStepStatus', () => {
  const ctx = { hasIntention: true, reflected: false, blocks: 1, hour: 12 };

  it('marks Arrive done once an intention exists', () => {
    expect(ritualStepStatus('arrive', ctx, 'focus')).toBe('done');
  });

  it('marks the current step as now', () => {
    expect(ritualStepStatus('focus', ctx, 'focus')).toBe('now');
  });

  it('marks Focus done when it is not next but blocks were completed', () => {
    expect(ritualStepStatus('focus', { ...ctx, blocks: 2 }, 'release')).toBe('done');
  });

  it('marks Release todo when it is not next and not reflected', () => {
    expect(ritualStepStatus('release', ctx, 'focus')).toBe('todo');
  });
});
