import { Schema, model, InferSchemaType } from 'mongoose';
import { LocalizedTextSchema } from './shared';

/**
 * An investment target shown in 'investment' events. `analystConfidence` is the
 * probability (0..1) that an investment pays off: on success the player gains
 * `upsidePct`% of the amount invested; on failure they lose `downsidePct`%.
 * The flavour stats are surfaced in the optional stats popup.
 */
const CompanySchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true }, // brand name, same in both languages
    emoji: { type: String, required: true },
    description: { type: LocalizedTextSchema, required: true },
    sector: { type: LocalizedTextSchema, required: true },

    analystConfidence: { type: Number, required: true, min: 0, max: 1 },
    upsidePct: { type: Number, required: true },
    downsidePct: { type: Number, required: true },

    volatility: { type: LocalizedTextSchema, required: true },
    rating: { type: String, required: true }, // e.g. 'A-', 'B+', 'D'
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type CompanyDoc = InferSchemaType<typeof CompanySchema>;
export const Company = model('Company', CompanySchema);
