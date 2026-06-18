/** Shared client-side types mirroring the server's Mongoose models. */

export type Lang = 'en' | 'he';

export interface LocalizedText {
  en: string;
  he: string;
}

export interface Difficulty {
  level: number;
  label: LocalizedText;
}

export interface Income {
  amount: number;
  cadence: 'monthly' | 'weekly' | 'none';
  payDay: number;
  label: LocalizedText;
}

/** Wellbeing meters (0–100). Stress is inverted: high = bad. */
export interface Stats {
  health: number;
  happiness: number;
  stress: number;
}

/** Partial stat deltas (any subset) applied by an option or drift. */
export type StatDelta = Partial<Stats>;

/** A recurring fixed bill that auto-charges on schedule. */
export interface Bill {
  key: string;
  label: LocalizedText;
  amount: number;
  kind: 'weekly' | 'monthly' | 'utilities' | 'oneoff';
  dueDay: number;
  interval: number;
  category: string;
}

export interface Profile {
  _id: string;
  key: string;
  emoji: string;
  name: LocalizedText;
  difficulty: Difficulty;
  recommendedFor: 'beginner' | 'experienced';
  startingBalance: number;
  income: Income;
  shortDescription: LocalizedText;
  longDescription: LocalizedText;
  specialNeeds: LocalizedText[];
  specialChallenges: LocalizedText[];
  expenseModifiers: Record<string, number>;
  eventCostScale: number;
  startStats: Stats;
  statDrift: StatDelta;
  bills: Bill[];
  tags: string[];
  order: number;
}

export type EffectKind = 'delta' | 'expense' | 'invest' | 'none';

export interface Effect {
  kind: EffectKind;
  amount?: number;
  category?: string;
  stats?: StatDelta;
  resultText?: LocalizedText;
}

export interface EventOption {
  label: LocalizedText;
  effect: Effect;
}

export type EventType = 'good' | 'bad' | 'neutral' | 'choice' | 'investment';

export type EventScale = 'minor' | 'major';

export interface EventLine {
  _id: string;
  key: string;
  type: EventType;
  scale: EventScale;
  text: LocalizedText;
  weight: number;
  companyKey?: string;
  options: EventOption[];
  minDay: number;
  maxDay: number;
}

export interface Company {
  _id: string;
  key: string;
  name: string;
  emoji: string;
  description: LocalizedText;
  sector: LocalizedText;
  analystConfidence: number;
  upsidePct: number;
  downsidePct: number;
  volatility: LocalizedText;
  rating: string;
  order: number;
}

export interface Patch {
  _id: string;
  version: string;
  order: number;
  date: string;
  title: LocalizedText;
  message: LocalizedText;
}

/** A single rendered line in the BitLife-style feed. */
export interface FeedEntry {
  id: number;
  kind: 'day' | 'event' | 'result' | 'system' | 'recap' | 'minor';
  text: string; // already localized at render time
  tone?: 'good' | 'bad' | 'neutral';
  emoji?: string;
  /** Stat changes caused by this event, pre-formatted (e.g. "Happiness +3"). */
  statText?: string;
  /** For 'recap' entries: the day's net deltas to render as chips. */
  recap?: { balance: number; health: number; happiness: number; stress: number };
}
