import { Router } from 'express';
import {
  createApplication,
  findCampaignByIdOrSlug,
  listCampaigns,
} from '../services/dataStore.js';

export const campaignsRouter = Router();

campaignsRouter.get('/', async (req, res, next) => {
  try {
    const { type, category, search } = req.query;
    const result = await listCampaigns({ type, category, search });
    res.json({
      count: result.items.length,
      source: result.source,
      campaigns: result.items,
    });
  } catch (error) {
    next(error);
  }
});

campaignsRouter.get('/:id', async (req, res, next) => {
  try {
    const campaign = await findCampaignByIdOrSlug(req.params.id);
    if (!campaign) {
      return res.status(404).json({ error: 'Campaign not found' });
    }
    return res.json({ campaign });
  } catch (error) {
    return next(error);
  }
});

campaignsRouter.post('/:id/apply', async (req, res, next) => {
  try {
    const campaign = await findCampaignByIdOrSlug(req.params.id);
    if (!campaign) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    const { creatorHandle, creatorName, email, followersCount, pitch } = req.body || {};
    if (!creatorHandle?.trim() || !creatorName?.trim() || !email?.trim() || !followersCount?.trim()) {
      return res.status(400).json({
        error: 'creatorHandle, creatorName, email, and followersCount are required.',
      });
    }

    const normalizedHandle = creatorHandle.trim().startsWith('@')
      ? creatorHandle.trim()
      : `@${creatorHandle.trim()}`;

    const result = await createApplication(campaign, {
      creatorHandle: normalizedHandle,
      creatorName: creatorName.trim(),
      email: email.trim().toLowerCase(),
      followersCount: followersCount.trim(),
      pitch: typeof pitch === 'string' ? pitch.trim().slice(0, 1000) : '',
    });

    return res.status(201).json({
      message: `Application submitted to ${campaign.brandName}.`,
      source: result.source,
      application: result.application,
    });
  } catch (error) {
    return next(error);
  }
});
