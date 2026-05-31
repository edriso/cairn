import type { FocusPresetId } from '@/types/domain';

/** Focus block presets: the focus minutes and the short rest that follows. */
export interface FocusPreset {
  id: FocusPresetId;
  focusMinutes: number;
  restMinutes: number;
}

export const FOCUS_PRESETS: Record<FocusPresetId, FocusPreset> = {
  '15 / 3': { id: '15 / 3', focusMinutes: 15, restMinutes: 3 },
  '25 / 5': { id: '25 / 5', focusMinutes: 25, restMinutes: 5 },
  '50 / 10': { id: '50 / 10', focusMinutes: 50, restMinutes: 10 },
};

export const FOCUS_PRESET_ORDER: FocusPresetId[] = ['15 / 3', '25 / 5', '50 / 10'];

/** The accent options. All stay in the cool family, per the design system. */
export interface AccentOption {
  id: string;
  label: string;
  value: string;
}

export const ACCENT_OPTIONS: AccentOption[] = [
  { id: 'indigo', label: 'Indigo', value: '#7c8bf5' },
  { id: 'ocean', label: 'Ocean', value: '#5aa6e8' },
  { id: 'teal', label: 'Teal', value: '#34c2bf' },
  { id: 'violet', label: 'Violet', value: '#8f7cf2' },
  { id: 'lavender', label: 'Lavender', value: '#b99fe0' },
];
