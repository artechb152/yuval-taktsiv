import { Profile } from '../models/Profile';
import { EventLine } from '../models/EventLine';
import { Company } from '../models/Company';
import { Patch } from '../models/Patch';
import { profiles } from './profiles.seed';
import { companies } from './companies.seed';
import { patches } from './patches.seed';
import { sharedEvents } from './events.seed';
import { characterEvents } from './events.characters.seed';
import { sharedMinorsExtra, sharedMajorsExtra } from './events.extra.seed';

/**
 * Idempotent seeding: upsert every content document by its unique `key`
 * (or `version` for patches). Safe to run on every boot — it refreshes
 * content without creating duplicates, so editing a seed file and
 * restarting the server propagates the change to the DB.
 */
async function upsertMany(model: any, docs: any[], keyField = 'key') {
  for (const doc of docs) {
    await model.updateOne({ [keyField]: doc[keyField] }, { $set: doc }, { upsert: true });
  }
  // Prune orphans: remove any stored doc whose key is no longer in the seed,
  // so renamed/removed content (e.g. events promoted to fixed bills) can't linger.
  const keys = docs.map((d) => d[keyField]);
  const pruned = await model.deleteMany({ [keyField]: { $nin: keys } });
  return { upserted: docs.length, pruned: pruned.deletedCount ?? 0 };
}

export async function seedDatabase(): Promise<void> {
  const allEvents = [...sharedEvents, ...sharedMinorsExtra, ...sharedMajorsExtra, ...characterEvents];

  const [p, c, e, pa] = await Promise.all([
    upsertMany(Profile, profiles),
    upsertMany(Company, companies),
    upsertMany(EventLine, allEvents),
    upsertMany(Patch, patches, 'version'),
  ]);

  console.log(
    `🌱 Seed complete — profiles: ${p.upserted}, companies: ${c.upserted}, ` +
      `events: ${e.upserted} (pruned ${e.pruned}), patches: ${pa.upserted}`
  );
}
