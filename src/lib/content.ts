/*
 * Cairn content, ported faithfully from the design prototype.
 *
 * Evidence distilled from Pomodoro research, the UT Austin "phone presence"
 * study (Ward 2017), mindfulness/attention RCTs (Norris 2018, Chin 2021), and
 * the ~23-minute refocus-cost finding. It is general guidance, not medical care.
 */
import type { BreathPatternId } from '@/types/domain';

export type RitualStepId = 'arrive' | 'focus' | 'release';

export interface RitualStep {
  id: RitualStepId;
  title: string;
  verb: string;
  line: string;
}

export interface BreathPhase {
  label: string;
  secs: number;
  // The orb scale for this phase: 1 expanded (inhale/hold-in), 0.46 contracted.
  scale: number;
}

export interface BreathingPattern {
  id: BreathPatternId;
  name: string;
  ratio: string;
  blurb: string;
  phases: BreathPhase[];
}

export type GroundingSense = 'see' | 'feel' | 'hear' | 'smell' | 'good';

export interface GroundingStep {
  n: number;
  sense: GroundingSense;
  prompt: string;
  hint: string;
}

export interface Grounding {
  name: string;
  blurb: string;
  steps: GroundingStep[];
}

// ---- The daily ritual: three movements ------------------------------------
export const ritual: RitualStep[] = [
  {
    id: 'arrive',
    title: 'Arrive',
    verb: "Set today's intention",
    line: 'Name one thing that matters today. Small is fine, small is the point.',
  },
  {
    id: 'focus',
    title: 'Focus',
    verb: 'Take a focus block',
    line: 'A short, single-task block toward what you named. Phone in another room.',
  },
  {
    id: 'release',
    title: 'Release',
    verb: 'Reflect & set it down',
    line: "A line or two on the day, then let it go. You're done for now.",
  },
];

// ---- Breathing patterns ---------------------------------------------------
export const breathing: Record<BreathPatternId, BreathingPattern> = {
  box: {
    id: 'box',
    name: 'Box breathing',
    ratio: '4 · 4 · 4 · 4',
    blurb: 'Even, square breaths. Steadies a racing mind, used by people who work under pressure.',
    phases: [
      { label: 'Breathe in', secs: 4, scale: 1 },
      { label: 'Hold', secs: 4, scale: 1 },
      { label: 'Breathe out', secs: 4, scale: 0.46 },
      { label: 'Hold', secs: 4, scale: 0.46 },
    ],
  },
  relax: {
    id: 'relax',
    name: '4 · 7 · 8',
    ratio: '4 · 7 · 8',
    blurb: 'A longer exhale tells your body the threat is over. Best for winding down fast.',
    phases: [
      { label: 'Breathe in', secs: 4, scale: 1 },
      { label: 'Hold', secs: 7, scale: 1 },
      { label: 'Breathe out', secs: 8, scale: 0.46 },
    ],
  },
};

// ---- 5-4-3-2-1 grounding ---------------------------------------------------
export const grounding: Grounding = {
  name: '5 · 4 · 3 · 2 · 1',
  blurb: 'Drop out of the spiral and back into the room through your senses.',
  steps: [
    {
      n: 5,
      sense: 'see',
      prompt: 'Find five things you can see.',
      hint: 'Look slowly. Name each one to yourself.',
    },
    {
      n: 4,
      sense: 'feel',
      prompt: 'Notice four things you can feel.',
      hint: 'Your feet, the chair, the air, fabric on your skin.',
    },
    {
      n: 3,
      sense: 'hear',
      prompt: 'Listen for three things you can hear.',
      hint: 'Near and far. Even the quiet ones.',
    },
    {
      n: 2,
      sense: 'smell',
      prompt: 'Find two things you can smell.',
      hint: 'Or two scents you like, from memory.',
    },
    {
      n: 1,
      sense: 'good',
      prompt: 'Name one good thing about yourself.',
      hint: "It counts. You're still here, still trying.",
    },
  ],
};

// ---- Reflection prompts (rotate) ------------------------------------------
export const prompts: string[] = [
  "What's one thing that went okay today?",
  'What pulled hardest at your attention?',
  "What's one small win, however tiny?",
  'What can you set down before tomorrow?',
  'How does your body feel right now?',
  "What would 'enough' look like for today?",
];

// ---- One-line reframes (pause + home) -------------------------------------
export const reframes: string[] = [
  "You don't have to do it all. Just the next stone.",
  "Attention is a muscle. You're training it right now.",
  'The urge crests and fades, usually inside ninety seconds.',
  'Slow is smooth, and smooth is fast.',
  "One block. That's the whole job right now.",
  'Rest is part of the work, not a break from it.',
  'You can start again at any moment. This is the moment.',
  'Pressure is just energy with nowhere to go yet. Breathe, then aim it.',
];

// ---- Calm, evidence-based notes -------------------------------------------
export const notes: string[] = [
  'It takes about 23 minutes to refocus after a distraction. Guarding one block guards your whole hour.',
  "Even ten minutes of slow breathing measurably sharpens attention, you don't need to be an expert.",
  'A phone in sight, even face-down on silent, quietly drains focus. Out of the room beats on the desk.',
  'The pull to check your phone tends to peak and pass within ninety seconds. Ride the wave; it breaks.',
  "Focus isn't something you have, it's something you build, one block at a time.",
];

export const copy = {
  tagline: 'One stone at a time.',
  safety:
    'Cairn is a tool for everyday focus and calm, not medical care. If stress, low mood, or anxiety feels persistent or overwhelming, please reach out to a doctor or a mental-health professional. Asking for help is its own kind of strength.',
};
