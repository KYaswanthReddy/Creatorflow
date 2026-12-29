import { mongoose } from '../../../database/index.js';

let connected = false;

export async function connectDatabase() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/creatorflow';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    connected = true;
    console.log(`[db] Connected to MongoDB (${uri})`);
    return true;
  } catch (error) {
    connected = false;
    console.warn(
      `[db] MongoDB unavailable (${error.message}). Falling back to seeded in-memory store.`
    );
    return false;
  }
}

export function isDatabaseConnected() {
  return connected && mongoose.connection.readyState === 1;
}
