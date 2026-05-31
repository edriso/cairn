import { useEffect } from 'react';

/**
 * Applies the saved theme and accent to the page. The accent is the one signal
 * color in the whole design, so it is set as a CSS variable and everything else
 * derives from it.
 */
export function useApplyTheme(theme: string, accent: string): void {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.setProperty('--accent', accent);
  }, [theme, accent]);
}
