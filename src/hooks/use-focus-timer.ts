import { useCallback, useEffect, useRef, useState } from 'react';
import {
  type FocusConfig,
  type FocusTimerState,
  initFocusTimer,
  phaseSeconds,
  tickFocusTimer,
} from '@/lib/focus-timer';
import { useInterval } from './use-interval';

export interface UseFocusTimer {
  state: FocusTimerState;
  running: boolean;
  toggle: () => void;
  reset: () => void;
  // Jump straight to a fresh, paused focus block (used to skip a rest).
  startFocusBlock: () => void;
}

/**
 * Drives the pure focus-timer machine with a one-second interval. When a focus
 * block finishes it calls `onBlockComplete`, and the timer pauses at the end of
 * every phase so the person chooses when to continue.
 */
export function useFocusTimer(config: FocusConfig, onBlockComplete: () => void): UseFocusTimer {
  const [state, setState] = useState<FocusTimerState>(() => initFocusTimer(config));
  const [running, setRunning] = useState(false);

  // Keep refs to the latest values so the interval never reads stale data, and
  // so ticking causes no side effects inside a state updater.
  const stateRef = useRef(state);
  const onCompleteRef = useRef(onBlockComplete);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  useEffect(() => {
    onCompleteRef.current = onBlockComplete;
  }, [onBlockComplete]);

  // Reset cleanly if the chosen preset changes. `config` is a stable reference
  // from a constant record, so this only runs when the preset actually changes.
  useEffect(() => {
    setState(initFocusTimer(config));
    setRunning(false);
  }, [config]);

  useInterval(
    () => {
      const result = tickFocusTimer(stateRef.current, config);
      setState(result.state);
      if (result.phaseEnded) {
        setRunning(false);
      }
      if (result.blockCompleted) {
        onCompleteRef.current();
      }
    },
    running ? 1000 : null,
  );

  const toggle = useCallback(() => setRunning((value) => !value), []);
  const reset = useCallback(() => {
    setState((current) => ({
      mode: current.mode,
      secondsLeft: phaseSeconds(current.mode, config),
    }));
    setRunning(false);
  }, [config]);
  const startFocusBlock = useCallback(() => {
    setState(initFocusTimer(config));
    setRunning(false);
  }, [config]);

  return { state, running, toggle, reset, startFocusBlock };
}
