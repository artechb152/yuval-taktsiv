import { Router, Request, Response } from 'express';
import { EventLine } from '../models/EventLine';
import { Profile } from '../models/Profile';

const router = Router();

/** Pick one weighted-random element, removing it from `pool` (sampling w/o replacement). */
function pickWeighted<T extends { weight?: number }>(pool: T[]): T {
  const total = pool.reduce((s, c) => s + (c.weight || 1), 0);
  let roll = Math.random() * total;
  let idx = 0;
  for (let i = 0; i < pool.length; i++) {
    roll -= pool[i].weight || 1;
    if (roll <= 0) {
      idx = i;
      break;
    }
  }
  return pool.splice(idx, 1)[0];
}

/**
 * GET /api/events/random?character=<key>&exclude=<k1,k2>&day=<n>&scale=<minor|major>&count=<n>
 *
 * Returns weighted-random event(s) eligible for the given character:
 *  - `allCharacters: true` lines pull for everyone, OR
 *  - the character's key is in `eligibility.characterKeys`, OR
 *  - the character's `tags` intersect `eligibility.tags`.
 * Filtered by `scale` when given. Recently-seen keys (`exclude`) and the day
 * window are honored; if that empties the pool, the exclude filter is dropped.
 * `count` (default 1) samples that many DISTINCT events. Returns a single object
 * when count is 1, otherwise an array.
 */
router.get('/random', async (req: Request, res: Response) => {
  const characterKey = String(req.query.character || '');
  const day = Number(req.query.day) || 1;
  const scale = String(req.query.scale || '');
  const count = Math.max(1, Math.min(6, Number(req.query.count) || 1));
  const exclude = String(req.query.exclude || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const profile = await Profile.findOne({ key: characterKey }).lean();
  if (!profile) {
    return res.status(404).json({ error: 'Unknown character' });
  }

  const base: Record<string, unknown> = {
    $or: [
      { 'eligibility.allCharacters': true },
      { 'eligibility.characterKeys': characterKey },
      { 'eligibility.tags': { $in: profile.tags } },
    ],
    minDay: { $lte: day },
    maxDay: { $gte: day },
  };
  if (scale === 'minor' || scale === 'major') base.scale = scale;

  let candidates = await EventLine.find({ ...base, key: { $nin: exclude } }).lean();
  if (candidates.length === 0) candidates = await EventLine.find(base).lean();
  if (candidates.length === 0) return res.status(404).json({ error: 'No eligible events' });

  const picks = [];
  const pool = [...candidates];
  for (let i = 0; i < count && pool.length > 0; i++) {
    picks.push(pickWeighted(pool));
  }

  res.json(count === 1 ? picks[0] : picks);
});

/** GET /api/events — full pool (handy for debugging / content checks). */
router.get('/', async (_req: Request, res: Response) => {
  const events = await EventLine.find().lean();
  res.json(events);
});

export default router;
