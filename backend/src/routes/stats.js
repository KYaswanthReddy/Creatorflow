import { Router } from 'express';
import { getPlatformStats } from '../services/dataStore.js';

export const statsRouter = Router();

statsRouter.get('/', async (_req, res, next) => {
  try {
    const stats = await getPlatformStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
});
