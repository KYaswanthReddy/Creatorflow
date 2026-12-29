import { Router } from 'express';
import { listFaqs } from '../services/dataStore.js';

export const faqsRouter = Router();

faqsRouter.get('/', async (_req, res, next) => {
  try {
    const result = await listFaqs();
    res.json({
      count: result.items.length,
      source: result.source,
      faqs: result.items,
    });
  } catch (error) {
    next(error);
  }
});
