import type { Profile, EventLine, Company, Patch } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed (${res.status}): ${path}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  checkHealth: () => get<{ status: string; message: string }>('/health'),
  getProfiles: () => get<Profile[]>('/profiles'),
  getProfile: (key: string) => get<Profile>(`/profiles/${key}`),
  getCompanies: () => get<Company[]>('/companies'),
  getPatches: () => get<Patch[]>('/patches'),
  /** Pull one weighted-random eligible event (optionally filtered by scale). */
  getRandomEvent: (character: string, day: number, exclude: string[], scale?: 'minor' | 'major') =>
    get<EventLine>(
      `/events/random?character=${encodeURIComponent(character)}&day=${day}` +
        `&exclude=${encodeURIComponent(exclude.join(','))}` +
        (scale ? `&scale=${scale}` : '')
    ),
  /** Pull several DISTINCT weighted-random events of a scale (for the day's minors). */
  getRandomEvents: (character: string, day: number, exclude: string[], scale: 'minor' | 'major', count: number) =>
    get<EventLine[]>(
      `/events/random?character=${encodeURIComponent(character)}&day=${day}` +
        `&exclude=${encodeURIComponent(exclude.join(','))}&scale=${scale}&count=${count}`
    ),
};
