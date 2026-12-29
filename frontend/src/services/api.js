const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `Request failed with status ${response.status}`);
  }
  return payload;
}

export function fetchCampaigns({ type, category, search } = {}) {
  const params = new URLSearchParams();
  if (type && type !== 'All') params.set('type', type);
  if (category && category !== 'All') params.set('category', category);
  if (search) params.set('search', search);
  const qs = params.toString();
  return request(`/campaigns${qs ? `?${qs}` : ''}`);
}

export function submitCampaignApplication(campaignId, data) {
  return request(`/campaigns/${encodeURIComponent(campaignId)}/apply`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function fetchCreators() {
  return request('/creators');
}

export function fetchFaqs() {
  return request('/faqs');
}

export function fetchStats() {
  return request('/stats');
}

export function submitLead(data) {
  return request('/leads', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function fetchHealth() {
  return request('/health');
}
