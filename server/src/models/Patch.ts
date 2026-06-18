import { Schema, model, InferSchemaType } from 'mongoose';
import { LocalizedTextSchema } from './shared';

/**
 * A patch-note entry, rendered git-commit style in the "Recent Patches" page.
 * `version` increments by +0.1 per patch; `order` mirrors that for sorting.
 */
const PatchSchema = new Schema(
  {
    version: { type: String, required: true, unique: true }, // e.g. '0.4'
    order: { type: Number, required: true }, // numeric form of version for sorting
    date: { type: String, required: true }, // ISO date string, e.g. '2026-06-17'
    title: { type: LocalizedTextSchema, required: true },
    message: { type: LocalizedTextSchema, required: true },
  },
  { timestamps: true }
);

export type PatchDoc = InferSchemaType<typeof PatchSchema>;
export const Patch = model('Patch', PatchSchema);
