/**
 * Standalone integration check against an in-memory MongoDB.
 * Verifies seeding and the per-character event-eligibility query end to end —
 * no Atlas needed. Run with: npm run test
 */
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { seedDatabase } from '../seed';
import { Profile } from '../models/Profile';
import { EventLine } from '../models/EventLine';
import { Company } from '../models/Company';
import { Patch } from '../models/Patch';

let failures = 0;
const assert = (cond: boolean, msg: string) => {
  console.log(`${cond ? '✅' : '❌'} ${msg}`);
  if (!cond) failures++;
};

/** Mirror of the /events/random eligibility filter, for direct testing. */
function eligibilityFilter(characterKey: string, tags: string[]) {
  return {
    $or: [
      { 'eligibility.allCharacters': true },
      { 'eligibility.characterKeys': characterKey },
      { 'eligibility.tags': { $in: tags } },
    ],
  };
}

async function main() {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());

  // 1. Seeding
  await seedDatabase();
  assert((await Profile.countDocuments()) === 8, 'seeded 8 profiles');
  assert((await Company.countDocuments()) === 5, 'seeded 5 companies');
  assert((await EventLine.countDocuments()) > 50, 'seeded the event pool');
  assert((await Patch.countDocuments()) === 4, 'seeded 4 patches');

  // 2. Idempotency — re-seed should not duplicate.
  await seedDatabase();
  assert((await Profile.countDocuments()) === 8, 're-seed kept profiles at 8 (idempotent)');

  // 3. Eligibility: every character has a healthy eligible pool.
  for (const key of ['teenager-pocket-money', 'freelancer', 'minus-in-bank']) {
    const p = await Profile.findOne({ key }).lean();
    const n = await EventLine.countDocuments(eligibilityFilter(key, p!.tags));
    assert(n >= 25, `${key} has ${n} eligible events (>=25)`);
  }

  // 4. No leakage: the student's tuition event must NOT be eligible for the teenager.
  const teen = await Profile.findOne({ key: 'teenager-pocket-money' }).lean();
  const teenEligibleKeys = (await EventLine.find(eligibilityFilter('teenager-pocket-money', teen!.tags)).lean()).map(
    (e) => e.key
  );
  assert(!teenEligibleKeys.includes('student-tuition-installment'), 'teen does NOT get student tuition event');
  assert(!teenEligibleKeys.includes('couple-moving-deposit'), 'teen does NOT get couple moving event');
  assert(teenEligibleKeys.includes('bird-poop'), 'teen DOES get the shared bird-poop event');
  assert(teenEligibleKeys.includes('teen-sneaker-drop'), 'teen DOES get teen-specific event');

  // 5. Investment events reference real companies.
  const investEvents = await EventLine.find({ type: 'investment' }).lean();
  const companyKeys = new Set((await Company.find().lean()).map((c) => c.key));
  assert(
    investEvents.every((e) => companyKeys.has(e.companyKey || '')),
    'all investment events reference real companies'
  );

  await mongoose.disconnect();
  await mongod.stop();

  console.log(`\n${failures === 0 ? '✅ ALL INTEGRATION CHECKS PASSED' : `❌ ${failures} FAILURES`}`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
