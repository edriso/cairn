import { beforeEach, describe, expect, it } from 'vitest';
import type { PersistedState } from '@/types/domain';
import { createDefaultState, createLocalStorageRepository, type Repository } from './repository';

/** A tiny in-memory Storage so tests never touch the real localStorage. */
function memoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => Array.from(map.keys())[index] ?? null,
    removeItem: (key: string) => {
      map.delete(key);
    },
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  } as Storage;
}

describe('localStorage repository', () => {
  let storage: Storage;
  let repo: Repository;

  beforeEach(() => {
    storage = memoryStorage();
    repo = createLocalStorageRepository(storage);
  });

  it('returns sensible defaults when nothing is stored', () => {
    const state = repo.getState();
    expect(state.version).toBe(1);
    expect(state.settings.theme).toBe('dark');
    expect(state.settings.accent).toBe('#7c8bf5');
    expect(state.data.streak).toBe(0);
  });

  it('round-trips a saved state', () => {
    const saved: PersistedState = {
      ...createDefaultState(),
      data: { ...createDefaultState().data, intention: 'write tests', streak: 3 },
    };
    repo.saveState(saved);
    expect(repo.getState()).toEqual(saved);
  });

  it('falls back to defaults on corrupt JSON', () => {
    storage.setItem('cairn-v1', 'definitely not json');
    expect(repo.getState().data.streak).toBe(0);
  });

  it('falls back to defaults on a valid-JSON but wrong shape', () => {
    storage.setItem('cairn-v1', JSON.stringify({ version: 1, settings: {}, data: {} }));
    expect(repo.getState().settings.theme).toBe('dark');
  });

  it('appends a reflection and marks the day as reflected', () => {
    const updated = repo.addReflection({ prompt: 'How are you?', text: 'Okay.', at: 123 });
    expect(updated.data.reflections).toHaveLength(1);
    expect(updated.data.reflectedToday).toBe(true);
    // And it is actually persisted.
    expect(repo.getState().data.reflections[0].text).toBe('Okay.');
  });
});
