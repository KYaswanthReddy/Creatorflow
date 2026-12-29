import { Check, Sparkles } from 'lucide-react';

const PLANS = [
  {
    name: 'Creator Starter',
    price: '₹0',
    cadence: 'forever',
    description: 'Explore active barter & paid collabs, build your creator profile, and test insights.',
    badge: null,
    cta: 'Start Free',
    role: 'Creator',
    features: [
      'Apply to barter brand campaigns',
      'Public CreatorFlow media kit',
      '0% platform commission',
      'Basic account insights',
    ],
  },
  {
    name: 'Creator Pro',
    price: '₹999',
    cadence: '/year',
    description: 'Everything creators need to automate DMs, estimate rates, and land paid deals.',
    badge: 'Most Popular',
    cta: 'Join Creator Pro',
    role: 'Creator',
    featured: true,
    features: [
      'Unlimited Meta-safe Auto-DM flows',
      'Direct access to paid brand collabs',
      'Collab rate calculator & invoices',
      '0% commission — keep 100% earnings',
      'Priority application highlights',
    ],
  },
  {
    name: 'Brand & Agency',
    price: 'Custom',
    cadence: 'flat campaign fee',
    description: 'Launch high-ROI campaigns with verified creators and zero percentage agency cuts.',
    badge: '0% Commission',
    cta: 'Request Demo',
    role: 'Business',
    features: [
      'Self-serve campaign brief builder',
      'Audience quality & engagement filters',
      'Multi-brand agency workspaces',
      'Deliverable approvals & live reporting',
    ],
  },
];

export function PricingSection({ onSelectRole }) {
  return (
    <section id="pricing" className="bg-[#F4F1FF]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#6C3BFF] border border-[#D9CCFF]">
            <Sparkles className="h-3.5 w-3.5" />
            Simple Pricing
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-4xl">
            Flat pricing. Zero commission cuts.
          </h2>
          <p className="mt-3 text-base text-[#3D3D5C]">
            Unlike global chat tools that bill per contact or agencies that skim 20–30% per deal,
            you keep what you earn.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col justify-between rounded-3xl p-8 transition ${
                plan.featured
                  ? 'border-2 border-[#6C3BFF] bg-[#0D0A1A] text-white shadow-2xl shadow-[#6C3BFF]/25 lg:-translate-y-2'
                  : 'border border-[#ECE9FB] bg-white text-[#0D0A1A] shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold">{plan.name}</h3>
                  {plan.badge && (
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        plan.featured
                          ? 'bg-[#15F1A5]/15 text-[#15F1A5]'
                          : 'bg-[#059669]/10 text-[#059669]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                  <span
                    className={`text-sm font-semibold ${
                      plan.featured ? 'text-[#D9CCFF]' : 'text-[#6F6F6F]'
                    }`}
                  >
                    {plan.cadence}
                  </span>
                </div>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    plan.featured ? 'text-[#D9CCFF]/90' : 'text-[#3D3D5C]'
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm font-medium">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          plan.featured
                            ? 'bg-[#15F1A5]/15 text-[#15F1A5]'
                            : 'bg-[#059669]/12 text-[#059669]'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className={plan.featured ? 'text-white/95' : 'text-[#1E1340]'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#get-started"
                onClick={() => onSelectRole?.(plan.role)}
                className={`mt-8 block rounded-full px-6 py-3 text-center text-sm font-bold transition ${
                  plan.featured
                    ? 'btn-gradient-brand text-white'
                    : 'bg-[#F4F1FF] text-[#5225C6] hover:bg-[#6C3BFF] hover:text-white'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
