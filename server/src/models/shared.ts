import { Schema } from 'mongoose';

/** A piece of text available in both English and Hebrew. */
export interface LocalizedText {
  en: string;
  he: string;
}

/**
 * Reusable embedded schema for bilingual strings. `_id: false` keeps these
 * lightweight — they are value objects, not documents in their own right.
 */
export const LocalizedTextSchema = new Schema<LocalizedText>(
  {
    en: { type: String, required: true },
    he: { type: String, required: true },
  },
  { _id: false }
);
