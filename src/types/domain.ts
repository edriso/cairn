import { z } from 'zod';

/** The focus block presets, shown as "focus / rest" minutes. */
export const FOCUS_PRESET_IDS = ['15 / 3', '25 / 5', '50 / 10'] as const;

export const themeSchema = z.enum(['dark', 'light']);
export type Theme = z.infer<typeof themeSchema>;

export const focusPresetSchema = z.enum(FOCUS_PRESET_IDS);
export type FocusPresetId = z.infer<typeof focusPresetSchema>;

export const breathPatternSchema = z.enum(['box', 'relax']);
export type BreathPatternId = z.infer<typeof breathPatternSchema>;

/** User preferences. The accent stays in the cool family (validated as hex). */
export const settingsSchema = z.object({
  theme: themeSchema,
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  focusPreset: focusPresetSchema,
  breathPattern: breathPatternSchema,
});
export type Settings = z.infer<typeof settingsSchema>;

/** A single private journal entry. `at` is an epoch millisecond timestamp. */
export const reflectionSchema = z.object({
  prompt: z.string(),
  text: z.string(),
  at: z.number(),
});
export type Reflection = z.infer<typeof reflectionSchema>;

/** The daily state. Counters reset each day; streak and reflections carry over. */
export const dailyDataSchema = z.object({
  // The calendar day this data belongs to, as "YYYY-MM-DD".
  day: z.string(),
  intention: z.string(),
  blocks: z.number().int().nonnegative(),
  urges: z.number().int().nonnegative(),
  streak: z.number().int().nonnegative(),
  reflectedToday: z.boolean(),
  reflections: z.array(reflectionSchema),
  // The last day the user did anything, used to advance or break the streak.
  lastActiveDay: z.string().nullable(),
});
export type DailyData = z.infer<typeof dailyDataSchema>;

/** Everything we persist, wrapped with a version for safe future migrations. */
export const persistedStateSchema = z.object({
  version: z.literal(1),
  settings: settingsSchema,
  data: dailyDataSchema,
});
export type PersistedState = z.infer<typeof persistedStateSchema>;
