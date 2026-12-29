import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { isDatabaseConnected } from './config/db.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { campaignsRouter } from './routes/campaigns.js';
import { creatorsRouter } from './routes/creators.js';
import { faqsRouter } from './routes/faqs.js';
import { leadsRouter } from './routes/leads.js';
import { statsRouter } from './routes/stats.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: process.env.CLIENT_URL ? [process.env.CLIENT_URL, 'http://localhost:5173', 'http://localhost:4173'] : true,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '100kb' }));
  app.use(morgan('dev'));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'creatorflow-backend',
      database: isDatabaseConnected() ? 'mongodb' : 'in-memory-fallback',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/campaigns', campaignsRouter);
  app.use('/api/creators', creatorsRouter);
  app.use('/api/faqs', faqsRouter);
  app.use('/api/stats', statsRouter);
  app.use('/api/leads', leadsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
