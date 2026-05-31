import { useEffect, useRef } from 'react';

/**
 * A declarative setInterval. Pass `delay = null` to pause it. The latest
 * callback is always used, so you do not have to worry about stale closures.
 */
export function useInterval(callback: () => void, delay: number | null): void {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) {
      return;
    }
    const id = window.setInterval(() => savedCallback.current(), delay);
    return () => window.clearInterval(id);
  }, [delay]);
}
