import { Router, Request, Response } from 'express';
import { Profile } from '../models/Profile';

const router = Router();

/** GET /api/profiles — all characters, ordered for the select screen. */
router.get('/', async (_req: Request, res: Response) => {
  const profiles = await Profile.find().sort({ order: 1 }).lean();
  res.json(profiles);
});

/** GET /api/profiles/:key — a single character by slug. */
router.get('/:key', async (req: Request, res: Response) => {
  const profile = await Profile.findOne({ key: req.params.key }).lean();
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
});

export default router;
