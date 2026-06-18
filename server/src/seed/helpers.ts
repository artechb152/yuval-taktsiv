import { LocalizedText } from '../models/shared';

/** Compact bilingual string builder used throughout the seed data. */
export const t = (en: string, he: string): LocalizedText => ({ en, he });
