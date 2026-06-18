import { Schema, model, InferSchemaType } from 'mongoose';
import { LocalizedTextSchema } from './shared';

/**
 * A playable character ("pseudo profile"). Each profile carries its starting
 * money, income cadence, rich bilingual bios, and `tags` that gate which
 * event lines are eligible to pull for it. `expenseModifiers` let the same
 * grocery/rent event cost different characters different amounts.
 */
const ProfileSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    emoji: { type: String, required: true },
    name: { type: LocalizedTextSchema, required: true },

    difficulty: {
      level: { type: Number, required: true, min: 1, max: 5 },
      label: { type: LocalizedTextSchema, required: true },
    },

    recommendedFor: {
      type: String,
      enum: ['beginner', 'experienced'],
      required: true,
    },

    startingBalance: { type: Number, required: true },
    income: {
      amount: { type: Number, required: true },
      // 'monthly' pays once on payDay, 'weekly' every 7 days, 'none' never.
      cadence: { type: String, enum: ['monthly', 'weekly', 'none'], required: true },
      payDay: { type: Number, default: 1 },
      label: { type: LocalizedTextSchema, required: true },
    },

    shortDescription: { type: LocalizedTextSchema, required: true },
    longDescription: { type: LocalizedTextSchema, required: true },

    specialNeeds: { type: [LocalizedTextSchema], default: [] },
    specialChallenges: { type: [LocalizedTextSchema], default: [] },

    // e.g. { groceries: 1.6, rent: 1.4 } — multiplies the event base amount.
    expenseModifiers: { type: Map, of: Number, default: {} },

    // Scales ALL event-driven money (gains and costs) to this character's
    // economic tier, so the shared event pool is fair across a $300/mo teen and
    // a $7000/mo couple. Also the primary per-character difficulty dial.
    eventCostScale: { type: Number, default: 1 },

    // Starting wellbeing meters (0–100). Stress is inverted: high = bad.
    // Harder characters start lower on Health/Happiness and higher on Stress.
    startStats: {
      health: { type: Number, default: 80 },
      happiness: { type: Number, default: 70 },
      stress: { type: Number, default: 25 },
    },
    // Per-day passive drift applied at the start of each day (difficulty flavour).
    statDrift: {
      health: { type: Number, default: 0 },
      happiness: { type: Number, default: -1 },
      stress: { type: Number, default: 1 },
    },

    /**
     * Recurring fixed bills that auto-charge on schedule (no player choice).
     *  - kind 'weekly'   : charged every 7 days starting on `dueDay`.
     *  - kind 'monthly'  : charged once, on `dueDay`.
     *  - kind 'utilities': charged every ~`interval` days from `dueDay`.
     *  - kind 'oneoff'   : a single big scheduled hit on `dueDay`.
     * `amount` is scaled by expenseModifiers[category] when category is set.
     */
    bills: {
      type: [
        {
          _id: false,
          key: { type: String, required: true },
          label: { type: LocalizedTextSchema, required: true },
          amount: { type: Number, required: true },
          kind: { type: String, enum: ['weekly', 'monthly', 'utilities', 'oneoff'], required: true },
          dueDay: { type: Number, required: true },
          interval: { type: Number, default: 10 },
          category: { type: String, default: '' },
        },
      ],
      default: [],
    },

    // Eligibility tags, e.g. ['family', 'kids', 'high-expense'].
    tags: { type: [String], default: [] },

    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type ProfileDoc = InferSchemaType<typeof ProfileSchema>;
export const Profile = model('Profile', ProfileSchema);
