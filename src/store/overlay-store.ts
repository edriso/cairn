import { create } from 'zustand';
import type { BreathPatternId } from '@/types/domain';

/**
 * The full-screen overlay currently open, modelled as a discriminated union so
 * each kind carries exactly the data it needs. `null` means nothing is open.
 */
export type Overlay =
  | { type: 'focus' }
  | { type: 'breathe'; patternId: BreathPatternId }
  | { type: 'ground' }
  | { type: 'pause' }
  | { type: 'settings' };

interface OverlayState {
  overlay: Overlay | null;
  openFocus: () => void;
  openBreathe: (patternId: BreathPatternId) => void;
  openGround: () => void;
  openPause: () => void;
  openSettings: () => void;
  close: () => void;
}

export const useOverlayStore = create<OverlayState>((set) => ({
  overlay: null,
  openFocus: () => set({ overlay: { type: 'focus' } }),
  openBreathe: (patternId) => set({ overlay: { type: 'breathe', patternId } }),
  openGround: () => set({ overlay: { type: 'ground' } }),
  openPause: () => set({ overlay: { type: 'pause' } }),
  openSettings: () => set({ overlay: { type: 'settings' } }),
  close: () => set({ overlay: null }),
}));
