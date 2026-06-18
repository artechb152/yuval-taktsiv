import { Schema, model, InferSchemaType } from 'mongoose';
import { LocalizedTextSchema } from './shared';

/**
 * One choosable option attached to an event. The `effect` decides what happens
 * to the balance when picked:
 *  - 'delta'  : add `amount` (signed) directly.
 *  - 'expense': spend `amount`, scaled by the character's expenseModifiers[category].
 *  - 'invest' : invest a share of the balance into the event's company; here
 *               `amount` is a PERCENT of current balance (e.g. 10/25/50). The
 *               client rolls analystConfidence for a +upside / -downside outcome.
 *  - 'none'   : flavour only, no money moves.
 */
const OptionSchema = new Schema(
  {
    label: { type: LocalizedTextSchema, required: true },
    effect: {
      kind: {
        type: String,
        enum: ['delta', 'expense', 'invest', 'none'],
        required: true,
      },
      amount: { type: Number, default: 0 },
      category: { type: String, default: '' },
      // Optional explicit wellbeing deltas (override the engine's defaults).
      // e.g. skipping medicine → { health: -10, stress: 4 }.
      stats: {
        health: { type: Number, default: undefined },
        happiness: { type: Number, default: undefined },
        stress: { type: Number, default: undefined },
      },
      // Shown in the feed after the option is picked (optional flavour).
      resultText: { type: LocalizedTextSchema, required: false },
    },
  },
  { _id: false }
);

/**
 * A single life-event line. The pool is filtered per character via `eligibility`:
 * `allCharacters` lines pull for everyone; otherwise the character must match a
 * tag in `tags` or be listed in `characterKeys`. `weight` controls rarity.
 */
const EventLineSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    type: {
      type: String,
      enum: ['good', 'bad', 'neutral', 'choice', 'investment'],
      required: true,
    },
    // 'minor' = small auto-occurrence (no player choice; the engine picks one
    // option at random and applies it). 'major' = the once-a-day decision with
    // real options and big impact.
    scale: { type: String, enum: ['minor', 'major'], default: 'major', index: true },
    text: { type: LocalizedTextSchema, required: true },
    weight: { type: Number, default: 1 },

    eligibility: {
      allCharacters: { type: Boolean, default: false },
      tags: { type: [String], default: [] },
      characterKeys: { type: [String], default: [] },
    },

    // For type 'investment': which company this prompt features.
    companyKey: { type: String, default: '' },

    options: { type: [OptionSchema], required: true },

    // Optional day window so some events only appear early/late in the month.
    minDay: { type: Number, default: 1 },
    maxDay: { type: Number, default: 30 },
  },
  { timestamps: true }
);

export type EventLineDoc = InferSchemaType<typeof EventLineSchema>;
export const EventLine = model('EventLine', EventLineSchema);
