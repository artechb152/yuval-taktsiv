import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import type { Profile, Company, EventLine, EventOption, FeedEntry, Stats } from '../types';
import { useSettings } from './SettingsContext';
import { api } from '../api/api';
import { sfx } from '../audio/sfx';
import { strings } from '../i18n/strings';
import { writeSave, readSave, clearSave } from '../game/save';
import {
  MONTH_LENGTH,
  resolveOption,
  incomeForDay,
  effectiveIncome,
  stressFromBalance,
  impulseSpendChance,
  medicalRiskChance,
  billsDueOn,
  applyStatDelta,
  scoreGame,
  signedMoney,
  signedInt,
  type GameResult,
} from '../game/engine';

export type GameStatus = 'idle' | 'awaiting-start' | 'loading' | 'event' | 'finished';

interface GameState {
  profile: Profile | null;
  balance: number;
  stats: Stats;
  day: number;
  feed: FeedEntry[];
  status: GameStatus;
  currentEvent: EventLine | null;
  win: boolean;
  score: number;
  cause: GameResult['cause'];
  /** Bumps whenever balance changes, so the UI can flash impact. */
  lastDelta: number;
}

interface GameContextValue extends GameState {
  startGame: (profile: Profile, companies: Company[]) => void;
  startDay: () => Promise<void>;
  chooseOption: (option: EventOption) => void;
  finishGame: () => void;
  getCompany: (key?: string) => Company | undefined;
  /** Persist the current run to localStorage (single slot). */
  saveRun: () => void;
  /** Restore a saved run into state. Returns true if a save was loaded. */
  resumeRun: () => boolean;
  isLastDay: boolean;
}

const GameContext = createContext<GameContextValue | null>(null);

const ZERO: Stats = { health: 0, happiness: 0, stress: 0 };
const INITIAL: GameState = {
  profile: null, balance: 0, stats: { ...ZERO }, day: 0, feed: [], status: 'idle',
  currentEvent: null, win: false, score: 0, cause: 'survived', lastDelta: 0,
};

// Small RNG helpers (UI-side flavour, not gameplay-critical).
const randInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

export function GameProvider({ children }: { children: ReactNode }) {
  const { lang } = useSettings();
  const [state, setState] = useState<GameState>(INITIAL);
  const stateRef = useRef(state);
  stateRef.current = state;

  const companiesRef = useRef<Record<string, Company>>({});
  const seenRef = useRef<string[]>([]);
  const feedIdRef = useRef(0);
  const dayStartRef = useRef<{ balance: number; stats: Stats }>({ balance: 0, stats: { ...ZERO } });

  const nextId = () => ++feedIdRef.current;
  const entry = (e: Omit<FeedEntry, 'id'>): FeedEntry => ({ id: nextId(), ...e });

  /** Format the net stat change between two stat snapshots, localized. */
  const statText = (before: Stats, after: Stats): string | undefined => {
    const parts: string[] = [];
    const dh = after.health - before.health;
    const dhap = after.happiness - before.happiness;
    const ds = after.stress - before.stress;
    if (dh) parts.push(`${strings.statHealth[lang]} ${signedInt(dh)}`);
    if (dhap) parts.push(`${strings.statHappiness[lang]} ${signedInt(dhap)}`);
    if (ds) parts.push(`${strings.statStress[lang]} ${signedInt(ds)}`);
    return parts.length ? parts.join(' · ') : undefined;
  };
  // Keep the FULL set of events seen this run so the server never re-serves one
  // (until the eligible pool is exhausted, when the route allows late repeats).
  const remember = (key: string) => {
    if (!seenRef.current.includes(key)) seenRef.current = [...seenRef.current, key];
  };

  const startGame = (profile: Profile, companies: Company[]) => {
    clearSave(); // starting fresh discards any prior save
    companiesRef.current = Object.fromEntries(companies.map((c) => [c.key, c]));
    seenRef.current = [];
    feedIdRef.current = 0;
    setState({
      ...INITIAL,
      profile,
      balance: profile.startingBalance,
      stats: { ...profile.startStats },
      status: 'awaiting-start',
      feed: [
        {
          id: nextId(),
          kind: 'system',
          text:
            lang === 'he'
              ? `נכנסת לנעליו של: ${profile.name.he}. בהצלחה.`
              : `You step into the shoes of: ${profile.name.en}. Good luck.`,
        },
      ],
    });
  };

  const finishWith = (balance: number, stats: Stats, collapsed: boolean, extraFeed: FeedEntry[] = []) => {
    const profile = stateRef.current.profile;
    if (!profile) return;
    const { win, score, cause } = scoreGame(balance, stats, profile, collapsed);
    if (win) sfx.win();
    else sfx.lose();
    setState((prev) => ({
      ...prev, balance, stats, currentEvent: null, status: 'finished', win, score, cause,
      feed: [...prev.feed, ...extraFeed],
    }));
  };

  const startDay = async () => {
    const cur = stateRef.current;
    if (!cur.profile) return;
    if (cur.status === 'loading' || cur.status === 'event') return;

    const profile = cur.profile;
    const nextDay = cur.day + 1;
    if (nextDay > MONTH_LENGTH) {
      finishWith(cur.balance, cur.stats, false);
      return;
    }

    dayStartRef.current = { balance: cur.balance, stats: { ...cur.stats } };

    let balance = cur.balance;
    let stats = { ...cur.stats };
    const feed: FeedEntry[] = [...cur.feed, entry({ kind: 'day', text: `${strings.day[lang]} ${nextDay}` })];

    // 1. Passive drift + financial-pressure stress.
    stats = applyStatDelta(stats, profile.statDrift);
    const fs = stressFromBalance(balance);
    if (fs > 0) stats = applyStatDelta(stats, { stress: fs });

    // 2. Fixed bills due today.
    for (const due of billsDueOn(profile, nextDay)) {
      balance -= due.amount;
      const billStress = due.amount >= 500 ? 5 : due.amount >= 200 ? 3 : 1;
      stats = applyStatDelta(stats, { stress: billStress });
      feed.push(entry({ kind: 'system', tone: 'bad', text: `${due.bill.label[lang]} — ${signedMoney(-due.amount)}` }));
    }

    // 3. Payday (reduced if stressed).
    const base = incomeForDay(profile, nextDay);
    if (base > 0) {
      const inc = effectiveIncome(base, stats);
      balance += inc;
      const note = inc < base ? ` (${strings.stressTax[lang]})` : '';
      feed.push(entry({ kind: 'system', tone: 'good', text: `${strings.incomeArrived[lang]} (${signedMoney(inc)})${note}.` }));
    }

    setState((prev) => ({ ...prev, day: nextDay, balance, stats, status: 'loading', feed, lastDelta: balance - cur.balance }));

    // 4. Minor auto-events (2–4 distinct).
    const minorCount = randInt(2, 4);
    let minors: EventLine[] = [];
    try {
      minors = await api.getRandomEvents(profile.key, nextDay, seenRef.current, 'minor', minorCount);
    } catch {
      minors = [];
    }
    const minorFeed: FeedEntry[] = [];
    for (const ev of minors) {
      remember(ev.key);
      const opt = ev.options[0];
      if (!opt) continue;
      const before = { ...stats };
      const r = resolveOption(opt, profile, balance);
      balance += r.delta;
      stats = applyStatDelta(stats, r.stats);
      const moneyTag = r.delta !== 0 ? ` (${signedMoney(r.delta)})` : '';
      // Tone reflects the net good/bad of the event (money + happiness − stress).
      const score = r.delta + (r.stats.happiness ?? 0) * 5 + (r.stats.health ?? 0) * 5 - (r.stats.stress ?? 0) * 5;
      const tone: FeedEntry['tone'] = score > 0 ? 'good' : score < 0 ? 'bad' : 'neutral';
      minorFeed.push(entry({ kind: 'minor', text: `${ev.text[lang]}${moneyTag}`, tone, statText: statText(before, stats) }));
    }

    // 5. Feedback: impulse spend (low happiness) and medical scare (low health).
    const scale = profile.eventCostScale ?? 1;
    if (Math.random() < impulseSpendChance(stats)) {
      const spend = Math.round(randInt(20, 60) * scale);
      balance -= spend;
      stats = applyStatDelta(stats, { happiness: 2 });
      minorFeed.push(entry({ kind: 'minor', tone: 'bad', text: `${strings.impulseSpend[lang]} (${signedMoney(-spend)})` }));
    }
    if (Math.random() < medicalRiskChance(stats)) {
      const bill = Math.round(randInt(60, 140) * scale);
      balance -= bill;
      stats = applyStatDelta(stats, { health: -3, stress: 3 });
      minorFeed.push(entry({ kind: 'minor', tone: 'bad', text: `${strings.medicalScare[lang]} (${signedMoney(-bill)})` }));
    }

    // Collapse if the day's grind bottomed out Health before the major even hits.
    if (stats.health <= 0) {
      finishWith(balance, stats, true, minorFeed);
      return;
    }

    // 6. The day's one major decision.
    try {
      const major = await api.getRandomEvent(profile.key, nextDay, seenRef.current, 'major');
      remember(major.key);
      sfx.sting();
      setState((prev) => ({
        ...prev,
        balance,
        stats,
        currentEvent: major,
        status: 'event',
        lastDelta: balance - dayStartRef.current.balance,
        feed: [...prev.feed, ...minorFeed, entry({ kind: 'event', text: major.text[lang], tone: toneFor(major.type) })],
      }));
    } catch {
      // No major available — close the day with a recap.
      setState((prev) => ({ ...prev, balance, stats, feed: [...prev.feed, ...minorFeed] }));
      pushRecap();
    }
  };

  /** Append the end-of-day recap comparing now vs the day-start snapshot. */
  const pushRecap = (extra?: FeedEntry) => {
    setState((prev) => {
      const s = dayStartRef.current;
      const recap = {
        balance: prev.balance - s.balance,
        health: prev.stats.health - s.stats.health,
        happiness: prev.stats.happiness - s.stats.happiness,
        stress: prev.stats.stress - s.stats.stress,
      };
      return {
        ...prev,
        status: 'awaiting-start',
        feed: [...prev.feed, ...(extra ? [extra] : []), entry({ kind: 'recap', text: `${strings.recapTitle[lang]} — ${strings.day[lang]} ${prev.day}`, recap })],
      };
    });
  };

  const chooseOption = (option: EventOption) => {
    const cur = stateRef.current;
    if (!cur.profile || !cur.currentEvent) return;

    sfx.click();
    const company = cur.currentEvent.companyKey ? companiesRef.current[cur.currentEvent.companyKey] : undefined;
    const resolved = resolveOption(option, cur.profile, cur.balance, company, undefined, true);
    const balance = cur.balance + resolved.delta;
    const stats = applyStatDelta(cur.stats, resolved.stats);
    if (resolved.delta > 0) sfx.gain();
    else if (resolved.delta < 0) sfx.loss();

    const parts: string[] = [];
    if (resolved.invested) parts.push(resolved.won ? strings.investWon[lang] : strings.investLost[lang]);
    if (option.effect.resultText) parts.push(option.effect.resultText[lang]);
    // Always show the explicit charge/payout right here (don't wait for the recap).
    if (resolved.delta !== 0) parts.push(`(${signedMoney(resolved.delta)})`);

    const tone: FeedEntry['tone'] = resolved.delta > 0 ? 'good' : resolved.delta < 0 ? 'bad' : 'neutral';
    const resultEntry = entry({ kind: 'result', text: parts.join(' '), tone, statText: statText(cur.stats, stats) });

    if (stats.health <= 0) {
      finishWith(balance, stats, true, [resultEntry]);
      return;
    }
    setState((prev) => ({ ...prev, balance, stats, currentEvent: null, lastDelta: resolved.delta }));
    pushRecap(resultEntry);
  };

  const finishGame = () => {
    const cur = stateRef.current;
    clearSave(); // a finished run shouldn't be resumable
    finishWith(cur.balance, cur.stats, false);
  };

  const saveRun = () => {
    const cur = stateRef.current;
    if (!cur.profile) return;
    writeSave({
      profile: cur.profile,
      companies: Object.values(companiesRef.current),
      balance: cur.balance,
      stats: cur.stats,
      day: cur.day,
      feed: cur.feed,
      seen: seenRef.current,
      currentEvent: cur.currentEvent,
      status: cur.status === 'loading' ? 'awaiting-start' : cur.status,
      win: cur.win,
      score: cur.score,
      cause: cur.cause,
      savedAt: 0,
    });
  };

  const resumeRun = (): boolean => {
    const s = readSave();
    if (!s) return false;
    companiesRef.current = Object.fromEntries(s.companies.map((c) => [c.key, c]));
    seenRef.current = s.seen ?? [];
    feedIdRef.current = s.feed.reduce((m, f) => Math.max(m, f.id), 0);
    dayStartRef.current = { balance: s.balance, stats: { ...s.stats } };
    setState({
      profile: s.profile,
      balance: s.balance,
      stats: s.stats,
      day: s.day,
      feed: s.feed,
      status: (s.status as GameStatus) === 'event' && s.currentEvent ? 'event' : 'awaiting-start',
      currentEvent: s.currentEvent ?? null,
      win: s.win,
      score: s.score,
      cause: s.cause,
      lastDelta: 0,
    });
    return true;
  };

  const getCompany = (key?: string) => (key ? companiesRef.current[key] : undefined);
  const isLastDay = state.day >= MONTH_LENGTH;

  return (
    <GameContext.Provider value={{ ...state, startGame, startDay, chooseOption, finishGame, getCompany, saveRun, resumeRun, isLastDay }}>
      {children}
    </GameContext.Provider>
  );
}

function toneFor(type: EventLine['type']): FeedEntry['tone'] {
  if (type === 'good') return 'good';
  if (type === 'bad') return 'bad';
  return 'neutral';
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
