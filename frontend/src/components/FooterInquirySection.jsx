import { CheckCircle2, Loader2, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { submitLead } from '../services/api.js';
import { Logo } from './Logo.jsx';

const ROLES = ['Creator', 'Business', 'Agency'];

export function FooterInquirySection({ selectedRole = 'Creator', onLeadSubmitted }) {
  const [form, setForm] = useState({
    role: selectedRole,
    fullName: '',
    phone: '',
    query: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, role: selectedRole }));
  }, [selectedRole]);

  const wordCount = form.query.trim() ? form.query.trim().split(/\s+/).filter(Boolean).length : 0;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (wordCount > 200) {
      setError('Please keep your query under 200 words.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitLead({
        ...form,
        phone: `+91 ${form.phone.trim()}`,
        source: 'homepage_footer',
      });
      setReceipt(res);
      setForm({ role: form.role, fullName: '', phone: '', query: '' });
      onLeadSubmitted?.();
    } catch (err) {
      setError(err.message || 'Failed to send inquiry.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer id="get-started" className="bg-[#0D0A1A] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & links */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <Logo dark />
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to grow with <span className="text-[#BBA6FF]">CreatorFlow?</span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D9CCFF]/85 sm:text-base">
                Find paid campaigns, hire verified creators, use safe Auto-DM, and manage
                collaborations in one unified MERN workspace.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#BBA6FF]">
                    Company
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                    <li>
                      <a href="#roles" className="hover:text-white">
                        Creator Program
                      </a>
                    </li>
                    <li>
                      <a href="#campaigns" className="hover:text-white">
                        Brand Collabs
                      </a>
                    </li>
                    <li>
                      <a href="#pricing" className="hover:text-white">
                        Pricing
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="hover:text-white">
                        About &amp; FAQ
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#BBA6FF]">
                    Product
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                    <li>
                      <a href="#roles" className="hover:text-white">
                        For Creators
                      </a>
                    </li>
                    <li>
                      <a href="#campaigns" className="hover:text-white">
                        For Businesses
                      </a>
                    </li>
                    <li>
                      <a href="#roles" className="hover:text-white">
                        For Agencies
                      </a>
                    </li>
                    <li>
                      <a href="#auto-dm" className="hover:text-white">
                        Auto DM
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#BBA6FF]">
                    Support
                  </h4>
                  <p className="mt-3 text-sm text-white/75">
                    Need help? Our team is here to guide you.
                  </p>
                  <a
                    href="mailto:support@creatorflow.demo"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#15F1A5] hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    support@creatorflow.demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/12 bg-[#1E1340]/90 p-6 shadow-2xl sm:p-8">
              <h3 className="text-xl font-extrabold text-white">Get Started Now</h3>
              <p className="mt-1 text-xs font-medium text-[#D9CCFF]/80">
                Submits directly to <code className="text-[#15F1A5]">POST /api/leads</code> in our
                Express &amp; MongoDB backend.
              </p>

              {receipt ? (
                <div className="mt-6 rounded-2xl border border-[#15F1A5]/30 bg-[#059669]/15 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#15F1A5]" />
                  <h4 className="mt-3 text-lg font-extrabold text-white">Inquiry Received!</h4>
                  <p className="mt-1 text-sm text-[#D9CCFF]">{receipt.message}</p>
                  <p className="mt-1 text-xs font-semibold text-[#15F1A5]">
                    Saved via {receipt.source === 'mongodb' ? 'MongoDB' : 'API Demo Store'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-5 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#0D0A1A]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-[#D9CCFF]">
                      Your Role *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {ROLES.map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setForm({ ...form, role })}
                          className={`rounded-xl py-2.5 text-xs font-bold transition sm:text-sm ${
                            form.role === role
                              ? 'bg-[#6C3BFF] text-white shadow-md shadow-[#6C3BFF]/40'
                              : 'border border-white/15 bg-white/5 text-white/80 hover:bg-white/10'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#D9CCFF]">
                        Full Name *
                      </label>
                      <input
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-white/15 bg-[#0D0A1A]/70 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#7C52F5] focus:ring-2 focus:ring-[#7C52F5]/30 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#D9CCFF]">
                        Phone Number *
                      </label>
                      <div className="flex overflow-hidden rounded-xl border border-white/15 bg-[#0D0A1A]/70 focus-within:border-[#7C52F5] focus-within:ring-2 focus-within:ring-[#7C52F5]/30">
                        <span className="flex items-center border-r border-white/15 px-3 text-xs font-bold text-[#D9CCFF]">
                          +91
                        </span>
                        <input
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="98765 43210"
                          className="w-full bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs font-bold text-[#D9CCFF]">
                      <label>Your Query *</label>
                      <span className={wordCount > 200 ? 'text-[#EC4899]' : 'text-[#BBA6FF]'}>
                        Max Words: {wordCount} / 200
                      </span>
                    </div>
                    <textarea
                      required
                      rows={3}
                      value={form.query}
                      onChange={(e) => setForm({ ...form, query: e.target.value })}
                      placeholder="Tell us about your creator profile, campaign goals, or agency team..."
                      className="w-full rounded-xl border border-white/15 bg-[#0D0A1A]/70 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#7C52F5] focus:ring-2 focus:ring-[#7C52F5]/30 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="rounded-xl bg-[#E91E8C]/20 px-3.5 py-2 text-xs font-semibold text-[#F9A8D4]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gradient-brand flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition disabled:opacity-70"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} CreatorFlow. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#faq" className="hover:text-white">
              Terms
            </a>
            <a href="#faq" className="hover:text-white">
              Privacy
            </a>
            <span className="text-[#15F1A5]">Built with MERN Stack</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
