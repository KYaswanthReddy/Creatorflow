import { Router } from 'express';
import { createLead, listLeads } from '../services/dataStore.js';

export const leadsRouter = Router();

const ALLOWED_ROLES = new Set(['Creator', 'Business', 'Agency']);

leadsRouter.get('/', async (_req, res, next) => {
  try {
    const result = await listLeads();
    res.json({
      count: result.items.length,
      source: result.source,
      leads: result.items,
    });
  } catch (error) {
    next(error);
  }
});

leadsRouter.post('/', async (req, res, next) => {
  try {
    const { role, fullName, phone, email, query, source } = req.body || {};

    if (!ALLOWED_ROLES.has(role)) {
      return res.status(400).json({ error: 'Role must be Creator, Business, or Agency.' });
    }
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({ error: 'Please provide your full name.' });
    }
    if (!phone || typeof phone !== 'string' || phone.replace(/\D/g, '').length < 8) {
      return res.status(400).json({ error: 'Please provide a valid phone number.' });
    }
    if (!query || typeof query !== 'string' || query.trim().length < 5) {
      return res.status(400).json({ error: 'Please enter your query (at least 5 characters).' });
    }

    const wordCount = query.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount > 200) {
      return res.status(400).json({ error: 'Query must not exceed 200 words.' });
    }

    const result = await createLead({
      role,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: typeof email === 'string' && email.trim() ? email.trim().toLowerCase() : undefined,
      query: query.trim(),
      source: typeof source === 'string' ? source : 'homepage_footer',
    });

    return res.status(201).json({
      message: 'Thanks! Our partnerships team will reach out shortly.',
      source: result.source,
      lead: result.lead,
    });
  } catch (error) {
    return next(error);
  }
});
