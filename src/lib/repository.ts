import { type PersistedState, persistedStateSchema, type Reflection } from '@/types/domain';
import { todayKey } from './date';

/*
 * The persistence seam. Components and the store never touch storage directly,
 * they go through this typed interface. Today it is backed by localStorage; a
 * backend or IndexedDB could slot in behind the same interface later.
 *
 * Persisted data is parsed with Zod, so a corrupt or out-of-date shape safely
 * falls back to sensible defaults instead of crashing the app.
 */

const STORAGE_KEY = 'cairn-v1';

export function createDefaultState(now: Date = new Date()): PersistedState {
  return {
    version: 1,
    settings: {
      theme: 'dark',
      accent: '#7c8bf5',
      focusPreset: '15 / 3',
      breathPattern: 'box',
    },
    data: {
      day: todayKey(now),
      intention: '',
      blocks: 0,
      urges: 0,
      streak: 0,
      reflectedToday: false,
      reflections: [],
      lastActiveDay: null,
    },
  };
}

export interface Repository {
  getState(): PersistedState;
  saveState(state: PersistedState): void;
  addReflection(reflection: Reflection): PersistedState;
  clear(): void;
}

export function createLocalStorageRepository(storage: Storage = localStorage): Repository {
  function getState(): PersistedState {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) {
        return createDefaultState();
      }
      const parsed = persistedStateSchema.safeParse(JSON.parse(raw));
      return parsed.success ? parsed.data : createDefaultState();
    } catch {
      return createDefaultState();
    }
  }

  function saveState(state: PersistedState): void {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private mode, quota). The app still works
      // for the current session; we just cannot persist.
    }
  }

  function addReflection(reflection: Reflection): PersistedState {
    const current = getState();
    const next: PersistedState = {
      ...current,
      data: {
        ...current.data,
        reflections: [...current.data.reflections, reflection],
        reflectedToday: true,
      },
    };
    saveState(next);
    return next;
  }

  function clear(): void {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }

  return { getState, saveState, addReflection, clear };
}

/** The app-wide repository instance, backed by the browser's localStorage. */
export const repository: Repository = createLocalStorageRepository();
