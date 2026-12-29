import { Router } from 'express';
import { listCreators } from '../services/dataStore.js';

export const creatorsRouter = Router();

creatorsRouter.get('/', async (_req, res, next) => {
  try {
    const result = await listCreators();
    res.json({
      count: result.items.length,
      source: result.source,
      creators: result.items,
    });
  } catch (error) {
    next(error);
  }
});
