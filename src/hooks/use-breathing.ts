import { useCallback, useEffect, useRef, useState } from 'react';
import type { BreathPhase } from '@/lib/content';
import { type BreathState, initBreath, tickBreath } from '@/lib/breathing';
import { useInterval } from './use-interval';

export interface UseBreathing {
  state: BreathState;
  running: boolean;
  toggle: () => void;
}

/**
 * Drives the pure breathing machine with a one-second interval. The component
 * reads `state.phaseIndex` and `state.secondsLeft` to animate the orb.
 */
export function useBreathing(phases: BreathPhase[]): UseBreathing {
  const [state, setState] = useState<BreathState>(() => initBreath(phases));
  const [running, setRunning] = useState(true);

  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Restart if the pattern (its phases) changes.
  useEffect(() => {
    setState(initBreath(phases));
    setRunning(true);
  }, [phases]);

  useInterval(
    () => {
      setState(tickBreath(stateRef.current, phases));
    },
    running ? 1000 : null,
  );

  const toggle = useCallback(() => setRunning((value) => !value), []);

  return { state, running, toggle };
}
