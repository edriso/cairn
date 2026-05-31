import { create } from 'zustand';
import { todayKey } from '@/lib/date';
import { repository } from '@/lib/repository';
import { nextStreak, rollOverDaily } from '@/lib/streak';
import type {
  BreathPatternId,
  DailyData,
  FocusPresetId,
  Reflection,
  Settings,
  Theme,
} from '@/types/domain';

interface CairnState {
  settings: Settings;
  data: DailyData;
  // Ritual + activity actions (each one keeps the streak honest).
  setIntention: (intention: string) => void;
  addBlock: () => void;
  addUrgeRidden: () => void;
  addReflection: (entry: Reflection) => void;
  // Settings actions.
  setTheme: (theme: Theme) => void;
  setAccent: (accent: string) => void;
  setFocusPreset: (preset: FocusPresetId) => void;
  setBreathPattern: (pattern: BreathPatternId) => void;
}

// Load once from the repository and roll over to today if the day changed.
const persisted = repository.getState();
const initialData = rollOverDaily(persisted.data);

/**
 * Applies an activity to the daily data: rolls over to today if needed, runs
 * the update, then advances the streak and records that the user was active.
 */
function applyActivity(data: DailyData, update: (data: DailyData) => DailyData): DailyData {
  const now = new Date();
  const rolled = rollOverDaily(data, now);
  const updated = update(rolled);
  return { ...updated, streak: nextStreak(rolled, now), lastActiveDay: todayKey(now) };
}

export const useCairnStore = create<CairnState>((set) => ({
  settings: persisted.settings,
  data: initialData,

  setIntention: (intention) =>
    set((state) => ({ data: applyActivity(state.data, (d) => ({ ...d, intention })) })),
  addBlock: () =>
    set((state) => ({ data: applyActivity(state.data, (d) => ({ ...d, blocks: d.blocks + 1 })) })),
  addUrgeRidden: () =>
    set((state) => ({ data: applyActivity(state.data, (d) => ({ ...d, urges: d.urges + 1 })) })),
  addReflection: (entry) =>
    set((state) => ({
      data: applyActivity(state.data, (d) => ({
        ...d,
        reflections: [...d.reflections, entry],
        reflectedToday: true,
      })),
    })),

  setTheme: (theme) => set((state) => ({ settings: { ...state.settings, theme } })),
  setAccent: (accent) => set((state) => ({ settings: { ...state.settings, accent } })),
  setFocusPreset: (preset) =>
    set((state) => ({ settings: { ...state.settings, focusPreset: preset } })),
  setBreathPattern: (pattern) =>
    set((state) => ({ settings: { ...state.settings, breathPattern: pattern } })),
}));

// Persist every change back through the repository seam.
useCairnStore.subscribe((state) => {
  repository.saveState({ version: 1, settings: state.settings, data: state.data });
});
