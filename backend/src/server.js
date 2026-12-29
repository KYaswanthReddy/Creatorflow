import dotenv from 'dotenv';
import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  await connectDatabase();
  const app = createApp();

  app.listen(PORT, () => {
    console.log(`[api] CreatorFlow backend listening on http://localhost:${PORT}`);
  });
}

startServer();
