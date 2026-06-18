import { Router, Request, Response } from 'express';
import { Patch } from '../models/Patch';

const router = Router();

/** GET /api/patches — patch notes, newest version first. */
router.get('/', async (_req: Request, res: Response) => {
  const patches = await Patch.find().sort({ order: -1 }).lean();
  res.json(patches);
});

export default router;
