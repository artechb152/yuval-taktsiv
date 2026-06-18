import type { Profile, Company, Stats, FeedEntry, EventLine } from '../types';
import type { GameResult } from './engine';

/** A serialized in-progress run (single slot, stored in localStorage). */
export interface SaveData {
  profile: Profile;
  companies: Company[];
  balance: number;
  stats: Stats;
  day: number;
  feed: FeedEntry[];
  seen: string[];
  currentEvent: EventLine | null;
  status: string;
  win: boolean;
  score: number;
  cause: GameResult['cause'];
  savedAt: number;
}

const KEY = 'bms-save';

export const saveExists = (): boolean => {
  try {
    return !!localStorage.getItem(KEY);
  } catch {
    return false;
  }
};

export const writeSave = (data: SaveData): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage full / unavailable — ignore */
  }
};

export const readSave = (): SaveData | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SaveData) : null;
  } catch {
    return null;
  }
};

export const clearSave = (): void => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
};
