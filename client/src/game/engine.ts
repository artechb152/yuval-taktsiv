import type { Profile, EventOption, Company, Stats, StatDelta, Bill } from '../types';

/** A month is 30 days. Survive past day 29 (i.e. finish day 30) in the black to win. */
export const MONTH_LENGTH = 30;

export const clampStat = (v: number): number => Math.max(0, Math.min(100, Math.round(v)));

export function applyStatDelta(stats: Stats, delta: StatDelta): Stats {
  return {
    health: clampStat(stats.health + (delta.health ?? 0)),
    happiness: clampStat(stats.happiness + (delta.happiness ?? 0)),
    stress: clampStat(stats.stress + (delta.stress ?? 0)),
  };
}

function modifierFor(profile: Profile, category?: string): number {
  if (!category) return 1;
  const m = profile.expenseModifiers?.[category];
  return typeof m === 'number' ? m : 1;
}

/** Global dials: how hard stats swing, and how much bigger the daily MAJOR
 *  decision hits the wallet vs the small auto-events. */
export const STAT_IMPACT = 1.25;
export const MAJOR_MONEY_MULT = 1.3;

export interface ResolvedOption {
  delta: number;
  stats: StatDelta;
  invested?: boolean;
  won?: boolean;
}

/** Scale every present stat field by STAT_IMPACT (rounded, ≥1 magnitude kept). */
function amplify(stats: StatDelta): StatDelta {
  const f = (v?: number) => (v === undefined ? undefined : Math.round(v * STAT_IMPACT));
  const out: StatDelta = {};
  if (stats.health !== undefined) out.health = f(stats.health);
  if (stats.happiness !== undefined) out.happiness = f(stats.happiness);
  if (stats.stress !== undefined) out.stress = f(stats.stress);
  return out;
}

/**
 * Default wellbeing deltas when an option has no explicit `stats`. Almost
 * everything is hand-authored now, so defaults stay minimal: money-only by
 * default (no surprise stat swings), with the lone exception of investments,
 * whose emotional swing depends on the roll.
 */
function defaultStats(option: EventOption, won?: boolean): StatDelta {
  if (option.effect.kind === 'invest') {
    return won ? { happiness: 3, stress: -2 } : { happiness: -3, stress: 4 };
  }
  return {};
}

/**
 * Resolve a chosen option into a balance delta + wellbeing deltas.
 *  - delta  : raw signed amount.
 *  - expense: -(amount × character modifier).
 *  - invest : `amount` is a PERCENT of `balance`; roll analystConfidence →
 *             win +upside% / lose −downside% of the invested sum. Gated to
 *             positive balance (no money → no-op).
 */
export function resolveOption(
  option: EventOption,
  profile: Profile,
  balance: number,
  company?: Company,
  rng: () => number = Math.random,
  isMajor = false
): ResolvedOption {
  const { effect } = option;
  const scale = (profile.eventCostScale ?? 1) * (isMajor ? MAJOR_MONEY_MULT : 1);
  let delta = 0;
  let invested: boolean | undefined;
  let won: boolean | undefined;

  switch (effect.kind) {
    case 'delta':
      delta = Math.round((effect.amount ?? 0) * scale);
      break;
    case 'expense':
      delta = -Math.round((effect.amount ?? 0) * modifierFor(profile, effect.category) * scale);
      break;
    case 'invest': {
      if (company && balance > 0) {
        const stake = Math.round((balance * (effect.amount ?? 0)) / 100);
        if (stake > 0) {
          won = rng() < company.analystConfidence;
          delta = won
            ? Math.round((stake * company.upsidePct) / 100)
            : -Math.round((stake * company.downsidePct) / 100);
          invested = true;
        }
      }
      break;
    }
    case 'none':
    default:
      delta = 0;
  }

  const stats = amplify(effect.stats ?? defaultStats(option, won));
  return { delta, stats, invested, won };
}

/** The actual dollar stake an invest option would risk right now (for popups). */
export function investStake(pct: number, balance: number): number {
  return balance > 0 ? Math.round((balance * pct) / 100) : 0;
}

/* ------------------------------- bills ------------------------------- */

/** Is a bill due on `day`? */
function billDueOn(bill: Bill, day: number): boolean {
  switch (bill.kind) {
    case 'monthly':
    case 'oneoff':
      return day === bill.dueDay;
    case 'weekly':
      return day >= bill.dueDay && (day - bill.dueDay) % 7 === 0;
    case 'utilities':
      return day >= bill.dueDay && (day - bill.dueDay) % Math.max(1, bill.interval) === 0;
  }
}

/** The next day (>= fromDay, within the month) a bill is due, or null. */
function nextDueDay(bill: Bill, fromDay: number): number | null {
  for (let d = Math.max(fromDay, 1); d <= MONTH_LENGTH; d++) {
    if (billDueOn(bill, d)) return d;
  }
  return null;
}

export interface DueBill {
  bill: Bill;
  amount: number;
  day: number;
}

/** Bills charged on `day`, with character-scaled amounts. */
export function billsDueOn(profile: Profile, day: number): DueBill[] {
  return profile.bills
    .filter((b) => billDueOn(b, day))
    .map((b) => ({ bill: b, day, amount: Math.round(b.amount * modifierFor(profile, b.category)) }));
}

/** Upcoming bills for the side panel: each bill's next due day + scaled amount, soonest first. */
export function upcomingBills(profile: Profile, day: number): DueBill[] {
  return profile.bills
    .map((b) => {
      const nd = nextDueDay(b, day);
      return nd === null ? null : { bill: b, day: nd, amount: Math.round(b.amount * modifierFor(profile, b.category)) };
    })
    .filter((x): x is DueBill => x !== null)
    .sort((a, b) => a.day - b.day);
}

/* --------------------------- income & feedback --------------------------- */

/** Base income credited at the start of `day` (0 if not a payday). */
export function incomeForDay(profile: Profile, day: number): number {
  const { cadence, payDay, amount } = profile.income;
  if (cadence === 'monthly') return day === payDay ? amount : 0;
  if (cadence === 'weekly') return day >= payDay && (day - payDay) % 7 === 0 ? amount : 0;
  return 0;
}

/** Feedback: high stress shaves a little off take-home income (burnout tax).
 *  Kept gentle so low-income characters don't spiral into an unwinnable hole. */
export function effectiveIncome(base: number, stats: Stats): number {
  if (stats.stress >= 88) return Math.round(base * 0.85);
  if (stats.stress >= 72) return Math.round(base * 0.93);
  return base;
}

/** Feedback: daily stress from financial pressure (broke / overdraft). */
export function stressFromBalance(balance: number): number {
  if (balance < -800) return 3;
  if (balance < 0) return 2;
  if (balance < 200) return 1;
  return 0;
}

/** Feedback: chance the player impulse-spends when miserable (low happiness). */
export function impulseSpendChance(stats: Stats): number {
  if (stats.happiness <= 8) return 0.6;
  if (stats.happiness <= 20) return 0.35;
  return 0;
}

/** Feedback: chance a medical scare fires when health is low. */
export function medicalRiskChance(stats: Stats): number {
  if (stats.health <= 15) return 0.5;
  if (stats.health <= 30) return 0.28;
  return 0;
}

/* ------------------------------- scoring ------------------------------- */

export interface GameResult {
  win: boolean;
  score: number;
  cause: 'survived' | 'bankrupt' | 'collapsed';
}

export function scoreGame(balance: number, stats: Stats, profile: Profile, collapsed = false): GameResult {
  if (collapsed) {
    return { win: false, score: Math.max(0, Math.round(balance / 4)), cause: 'collapsed' };
  }
  const win = balance >= 0;
  const wellness = stats.health + stats.happiness + (100 - stats.stress);
  const winBonus = win ? 500 + profile.difficulty.level * 250 : 0;
  const wellnessBonus = win ? Math.round(wellness * 2) : Math.round(wellness * 0.5);
  const score = Math.max(0, Math.round(balance) + winBonus + wellnessBonus);
  return { win, score, cause: win ? 'survived' : 'bankrupt' };
}

// U+2066 LTR-ISOLATE … U+2069 POP-ISOLATE: makes a money token render strictly
// left-to-right ("-$45", not "45$-") even inside right-to-left Hebrew text.
const iso = (s: string) => `⁦${s}⁩`;

export function formatMoney(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  return iso(`${sign}$${Math.abs(Math.round(amount)).toLocaleString('en-US')}`);
}

/** Money with an explicit +/- sign (for deltas), LTR-isolated. */
export function signedMoney(amount: number): string {
  const sign = amount >= 0 ? '+' : '-';
  return iso(`${sign}$${Math.abs(Math.round(amount)).toLocaleString('en-US')}`);
}

/** A signed integer (for stat deltas), LTR-isolated. */
export function signedInt(n: number): string {
  return iso(`${n >= 0 ? '+' : ''}${n}`);
}
