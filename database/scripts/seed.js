import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Campaign, Creator, Faq } from '../index.js';
import { seedCampaigns, seedCreators, seedFaqs } from '../seeds/seedData.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/creatorflow';

async function runSeed() {
  try {
    console.log(`Connecting to MongoDB at ${MONGO_URI} ...`);
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });

    await Promise.all([
      Campaign.init(),
      Creator.init(),
      Faq.init(),
    ]);

    for (const item of seedCampaigns) {
      await Campaign.findOneAndUpdate({ slug: item.slug }, item, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      });
    }

    for (const item of seedCreators) {
      await Creator.findOneAndUpdate({ handle: item.handle }, item, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      });
    }

    for (const item of seedFaqs) {
      await Faq.findOneAndUpdate({ question: item.question }, item, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      });
    }

    console.log(
      `Seeded ${seedCampaigns.length} campaigns, ${seedCreators.length} creators, and ${seedFaqs.length} FAQs.`
    );
  } catch (error) {
    console.error('Failed to seed MongoDB:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
