import crypto from 'node:crypto';
import { Application, Campaign, Creator, Faq, Lead } from '../../../database/index.js';
import {
  seedActivityFeed,
  seedCampaigns,
  seedCreators,
  seedFaqs,
} from '../../../database/seeds/seedData.js';
import { isDatabaseConnected } from '../config/db.js';

// In-memory store mirrors the Mongoose schema when MongoDB is not running locally.
const memoryCampaigns = seedCampaigns.map((item, idx) => ({
  _id: `camp-${idx + 1}`,
  ...item,
}));

const memoryCreators = seedCreators.map((item, idx) => ({
  _id: `cr-${idx + 1}`,
  ...item,
}));

const memoryFaqs = seedFaqs.map((item, idx) => ({
  _id: `faq-${idx + 1}`,
  ...item,
}));

const memoryApplications = [];
const memoryLeads = [];

export async function listCampaigns({ type, category, search } = {}) {
  if (isDatabaseConnected()) {
    const filter = { active: true };
    if (type && type !== 'All') filter.type = type;
    if (category && category !== 'All') filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { brandName: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }
    const docs = await Campaign.find(filter).sort({ featured: -1, createdAt: -1 }).lean();
    if (docs.length > 0 || (type && type !== 'All') || (category && category !== 'All') || search) {
      return { source: 'mongodb', items: docs };
    }
  }

  let items = memoryCampaigns.filter((c) => c.active);
  if (type && type !== 'All') items = items.filter((c) => c.type.toLowerCase() === type.toLowerCase());
  if (category && category !== 'All') {
    items = items.filter((c) => c.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.brandName.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }
  return { source: isDatabaseConnected() ? 'mongodb-empty-fallback' : 'memory', items };
}

export async function findCampaignByIdOrSlug(identifier) {
  if (isDatabaseConnected()) {
    const query = identifier.match(/^[a-f\d]{24}$/i)
      ? { $or: [{ _id: identifier }, { slug: identifier }] }
      : { slug: identifier };
    const doc = await Campaign.findOne(query).lean();
    if (doc) return doc;
  }
  return (
    memoryCampaigns.find((c) => c._id === identifier || c.slug === identifier) || null
  );
}

export async function createApplication(campaign, payload) {
  const docData = {
    campaignId: String(campaign._id || campaign.slug),
    campaignTitle: campaign.title,
    brandName: campaign.brandName,
    creatorHandle: payload.creatorHandle,
    creatorName: payload.creatorName,
    email: payload.email,
    followersCount: payload.followersCount,
    pitch: payload.pitch || '',
  };

  if (isDatabaseConnected()) {
    const created = await Application.create(docData);
    await Campaign.updateOne(
      { slug: campaign.slug },
      { $inc: { applicantsCount: 1 } }
    );
    return { source: 'mongodb', application: created.toObject() };
  }

  const record = {
    _id: `app-${crypto.randomUUID().slice(0, 8)}`,
    ...docData,
    status: 'submitted',
    createdAt: new Date().toISOString(),
  };
  memoryApplications.unshift(record);
  const target = memoryCampaigns.find((c) => c.slug === campaign.slug);
  if (target) target.applicantsCount += 1;
  return { source: 'memory', application: record };
}

export async function listCreators() {
  if (isDatabaseConnected()) {
    const docs = await Creator.find({ featured: true }).sort({ order: 1 }).lean();
    if (docs.length > 0) return { source: 'mongodb', items: docs };
  }
  return { source: 'memory', items: memoryCreators };
}

export async function listFaqs() {
  if (isDatabaseConnected()) {
    const docs = await Faq.find({}).sort({ order: 1 }).lean();
    if (docs.length > 0) return { source: 'mongodb', items: docs };
  }
  return { source: 'memory', items: memoryFaqs };
}

export async function createLead(payload) {
  if (isDatabaseConnected()) {
    const created = await Lead.create(payload);
    return { source: 'mongodb', lead: created.toObject() };
  }

  const record = {
    _id: `lead-${crypto.randomUUID().slice(0, 8)}`,
    ...payload,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  memoryLeads.unshift(record);
  return { source: 'memory', lead: record };
}

export async function listLeads() {
  if (isDatabaseConnected()) {
    const docs = await Lead.find({}).sort({ createdAt: -1 }).limit(50).lean();
    return { source: 'mongodb', items: docs };
  }
  return { source: 'memory', items: memoryLeads };
}

export async function getPlatformStats() {
  let applicationsCount = memoryApplications.length;
  let leadsCount = memoryLeads.length;
  let activeCampaigns = memoryCampaigns.filter((c) => c.active).length;

  if (isDatabaseConnected()) {
    const [apps, leads, camps] = await Promise.all([
      Application.countDocuments(),
      Lead.countDocuments(),
      Campaign.countDocuments({ active: true }),
    ]);
    applicationsCount = apps;
    leadsCount = leads;
    if (camps > 0) activeCampaigns = camps;
  }

  return {
    source: isDatabaseConnected() ? 'mongodb' : 'memory',
    metrics: {
      creatorsCount: 1900000,
      creatorsJoinedYesterday: 9000,
      businessesTrusted: 80000,
      agenciesCount: 12000,
      campaignValueCrore: 31,
      commissionPercent: 0,
      activeCampaigns,
      liveApplicationsSubmitted: applicationsCount,
      inquiriesReceived: leadsCount,
    },
    activityFeed: seedActivityFeed,
  };
}
