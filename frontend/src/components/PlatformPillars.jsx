import { CheckCircle2, Sparkles } from 'lucide-react';
import { useState } from 'react';

const PILLARS = [
  {
    key: 'creator',
    stat: '19L+',
    label: 'Creators',
    headline: 'Grow. Earn. Repeat.',
    description:
      'Grow followers with Meta-safe Auto-DM, apply to active brand collabs, estimate Reel rates, and send professional invoices.',
    cta: 'Join as a Creator',
    role: 'Creator',
    highlights: [
      'Instant comment-to-DM keyword automation',
      'Direct paid & barter campaign marketplace',
      '0% commission — keep 100% of every deal',
      'Built-in rate calculator & invoice builder',
    ],
  },
  {
    key: 'business',
    stat: '80K+',
    label: 'Businesses',
    headline: 'Hire. Launch. Scale.',
    description:
      'Discover verified creators by niche and audience quality, publish structured campaign briefs, and track deliverables in real time.',
    cta: 'Join as a Business',
    role: 'Business',
    highlights: [
      'Filter verified Instagram insights via Meta API',
      'Launch self-serve campaigns in under 5 minutes',
      'Transparent flat pricing with zero hidden cuts',
      'Structured brief, draft review & approval flow',
    ],
  },
  {
    key: 'agency',
    stat: '12K+',
    label: 'Agencies',
    headline: 'Manage. Deliver. Grow.',
    description:
      'Coordinate multiple brands, talent rosters, OTP-backed contracts, and live campaign reports from one unified agency workspace.',
    cta: 'Join as an Agency',
    role: 'Agency',
    highlights: [
      'Dedicated workspaces per client brand',
      'Bulk shortlisting and creator payout tracking',
      'Centralized approvals & shareable reports',
      'Zero spreadsheet chaos or lost DM threads',
    ],
  },
];

export function PlatformPillars({ onSelectRole }) {
  const [activeKey, setActiveKey] = useState('creator');
  const active = PILLARS.find((p) => p.key === activeKey) || PILLARS[0];

  return (
    <section className="bg-[#F4F1FF]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#6C3BFF] border border-[#D9CCFF]">
            <Sparkles className="h-3.5 w-3.5" />
            One Platform
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-4xl">
            Everything You Need. Nothing You Don&apos;t.
          </h2>
        </div>

        {/* Interactive Role Switcher */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-full border border-[#D9CCFF] bg-white p-1.5 shadow-sm">
            {PILLARS.map((pillar) => (
              <button
                key={pillar.key}
                type="button"
                onClick={() => setActiveKey(pillar.key)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
                  activeKey === pillar.key
                    ? 'bg-[#6C3BFF] text-white shadow-md shadow-[#6C3BFF]/30'
                    : 'text-[#3D3D5C] hover:text-[#6C3BFF]'
                }`}
              >
                {pillar.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active spotlight card */}
        <div className="mt-8 rounded-3xl border border-[#D9CCFF] bg-white p-7 shadow-xl shadow-[#6C3BFF]/8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-baseline gap-2.5">
                <span className="text-gradient-brand text-4xl font-extrabold sm:text-5xl">
                  {active.stat}
                </span>
                <span className="text-sm font-bold uppercase tracking-wider text-[#6F6F6F]">
                  {active.label}
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-extrabold text-[#0D0A1A] sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#3D3D5C]">
                {active.description}
              </p>
              <a
                href="#get-started"
                onClick={() => onSelectRole?.(active.role)}
                className="btn-gradient-brand mt-6 inline-flex items-center rounded-full px-6 py-3 text-sm font-bold text-white transition"
              >
                {active.cta}
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {active.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#ECE9FB] bg-[#FAF8FF] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <span className="text-sm font-semibold text-[#1E1340]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
