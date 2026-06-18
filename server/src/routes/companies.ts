import { Router, Request, Response } from 'express';
import { Company } from '../models/Company';

const router = Router();

/** GET /api/companies — all investable companies for the stats popups. */
router.get('/', async (_req: Request, res: Response) => {
  const companies = await Company.find().sort({ order: 1 }).lean();
  res.json(companies);
});

export default router;
