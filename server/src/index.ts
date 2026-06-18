import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import { seedDatabase } from './seed';
import profilesRouter from './routes/profiles';
import companiesRouter from './routes/companies';
import eventsRouter from './routes/events';
import patchesRouter from './routes/patches';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'Budget Manager Simulator API is running' });
});

app.use('/api/profiles', profilesRouter);
app.use('/api/companies', companiesRouter);
app.use('/api/events', eventsRouter);
app.use('/api/patches', patchesRouter);

const startServer = async () => {
  await connectDB();
  await seedDatabase();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();
