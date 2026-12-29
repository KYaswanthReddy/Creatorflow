import { ArrowRight, BarChart3, Lock, ShieldCheck, Zap } from 'lucide-react';

const SAFETY_PILLARS = [
  {
    icon: Lock,
    title: 'Password Protected',
    description:
      'Instagram connects via secure Meta OAuth. We never ask for, see, or store your account password.',
  },
  {
    icon: BarChart3,
    title: 'Real Insights',
    description:
      'Follower counts, reach, saves, and engagement rates come straight from official Instagram APIs.',
  },
  {
    icon: Zap,
    title: 'Safest Auto-DM',
    description:
      'Built-in rate limiting keeps keyword replies fast, compliant, and gentle on your account health.',
  },
];

export function MetaSafetySection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0D0A1A] via-[#1E1340] to-[#3B1D8F] p-8 text-white shadow-2xl shadow-[#1E1340]/25 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#15F1A5]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Built on Meta
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Your account is never at risk.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-[#D9CCFF]">
                CreatorFlow only connects through Meta&apos;s official APIs. Zero password sharing,
                zero grey-area bots, and complete control over permissions at every step.
              </p>

              {/* Flow diagram */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {['Instagram', 'Official Meta API', 'CreatorFlow'].map((node, idx) => (
                  <div key={node} className="flex items-center gap-3">
                    <div
                      className={`rounded-2xl border px-4 py-2.5 text-sm font-bold ${
                        idx === 1
                          ? 'border-[#15F1A5]/50 bg-[#15F1A5]/15 text-[#15F1A5]'
                          : 'border-white/15 bg-white/10 text-white'
                      }`}
                    >
                      {node}
                    </div>
                    {idx < 2 && <ArrowRight className="h-4 w-4 text-[#BBA6FF]" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-6">
              {SAFETY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/8 p-5 backdrop-blur"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6C3BFF]/40 text-[#15F1A5]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#D9CCFF]/90">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
