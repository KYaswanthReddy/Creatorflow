import { CheckCircle2, Loader2, X } from 'lucide-react';
import { useState } from 'react';
import { submitCampaignApplication } from '../services/api.js';

export function CampaignApplyModal({ campaign, onClose, onSuccess }) {
  const [form, setForm] = useState({
    creatorName: '',
    creatorHandle: '',
    email: '',
    followersCount: '15K',
    pitch: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);

  if (!campaign) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await submitCampaignApplication(campaign._id || campaign.slug, form);
      setDone(res);
      onSuccess?.(campaign.slug);
    } catch (err) {
      setError(err.message || 'Could not submit application.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A1A]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-[#D9CCFF] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close application modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F1FF] text-[#3D3D5C] hover:bg-[#ECE9FB]"
        >
          <X className="h-4 w-4" />
        </button>

        {done ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#059669]/12 text-[#059669]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-2xl font-extrabold text-[#0D0A1A]">Application Sent!</h3>
            <p className="mt-2 text-sm text-[#3D3D5C]">{done.message}</p>
            <p className="mt-1 text-xs font-semibold text-[#6C3BFF]">
              Stored via {done.source === 'mongodb' ? 'MongoDB' : 'Backend API Demo Store'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-gradient-brand mt-6 rounded-full px-6 py-2.5 text-sm font-bold text-white"
            >
              Back to Homepage
            </button>
          </div>
        ) : (
          <>
            <span className="inline-block rounded-full bg-[#F4F1FF] px-3 py-1 text-[11px] font-bold text-[#6C3BFF]">
              {campaign.brandName} · {campaign.type}
            </span>
            <h3 id="apply-modal-title" className="mt-2 text-xl font-extrabold text-[#0D0A1A]">
              {campaign.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#059669]">
              {campaign.payoutDisplay} · 0% Commission
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1E1340]">
                    Full Name *
                  </label>
                  <input
                    required
                    value={form.creatorName}
                    onChange={(e) => setForm({ ...form, creatorName: e.target.value })}
                    placeholder="Priya Sharma"
                    className="w-full rounded-xl border border-[#D9CCFF] px-3.5 py-2.5 text-sm focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1E1340]">
                    Instagram Handle *
                  </label>
                  <input
                    required
                    value={form.creatorHandle}
                    onChange={(e) => setForm({ ...form, creatorHandle: e.target.value })}
                    placeholder="@priyacreates"
                    className="w-full rounded-xl border border-[#D9CCFF] px-3.5 py-2.5 text-sm focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1E1340]">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-[#D9CCFF] px-3.5 py-2.5 text-sm focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1E1340]">
                    Followers *
                  </label>
                  <input
                    required
                    value={form.followersCount}
                    onChange={(e) => setForm({ ...form, followersCount: e.target.value })}
                    placeholder="25K"
                    className="w-full rounded-xl border border-[#D9CCFF] px-3.5 py-2.5 text-sm focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#1E1340]">
                  Short Pitch (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.pitch}
                  onChange={(e) => setForm({ ...form, pitch: e.target.value })}
                  placeholder="Share your Reel hook idea or recent engagement highlight..."
                  className="w-full rounded-xl border border-[#D9CCFF] px-3.5 py-2.5 text-sm focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20 focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-[#BE1557]/10 px-3.5 py-2 text-xs font-semibold text-[#BE1557]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-gradient-brand flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition disabled:opacity-70"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
