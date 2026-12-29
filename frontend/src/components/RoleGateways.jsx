import { ArrowRight, Building2, Layers, Sparkles } from 'lucide-react';

const ROLES = [
  {
    id: 'Creator',
    title: "I'm a Creator",
    description:
      'Grow followers using safe Auto-DM, calculate fair Reel rates, and earn from paid brand collabs at 0% commission.',
    cta: 'Start earning',
    badge: '19L+ Creators',
    icon: Sparkles,
    accent: 'from-[#6C3BFF] to-[#9333EA]',
    softBg: 'bg-[#F4F1FF]',
    textAccent: 'text-[#6C3BFF]',
  },
  {
    id: 'Business',
    title: "I'm a Business",
    description:
      'Reach high-intent audiences and drive measurable sales through verified creator campaigns with transparent pricing.',
    cta: 'Launch campaign',
    badge: '80K+ Brands',
    icon: Building2,
    accent: 'from-[#E91E8C] to-[#D30263]',
    softBg: 'bg-[#FDF2F8]',
    textAccent: 'text-[#BE1557]',
  },
  {
    id: 'Agency',
    title: "I'm an Agency",
    description:
      'Manage multiple client brands, creator shortlists, contracts, deliverables, and live reporting inside one workspace.',
    cta: 'Set up workspace',
    badge: '12K+ Agencies',
    icon: Layers,
    accent: 'from-[#059669] to-[#13C68D]',
    softBg: 'bg-[#ECFDF5]',
    textAccent: 'text-[#059669]',
  },
];

export function RoleGateways({ onSelectRole }) {
  return (
    <section id="roles" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#F4F1FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#6C3BFF]">
            Built For Everyone
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-4xl">
            Pick your lane and start collaborating.
          </h2>
          <p className="mt-3 text-base text-[#3D3D5C]">
            Whether you post Reels, scale a D2C brand, or manage creator rosters, CreatorFlow gives
            you a clean self-serve workflow.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.id}
                className="group flex flex-col justify-between rounded-3xl border border-[#ECE9FB] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#BBA6FF] hover:shadow-xl hover:shadow-[#6C3BFF]/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${role.accent} text-white shadow-md`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${role.softBg} ${role.textAccent}`}
                    >
                      {role.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold text-[#0D0A1A]">{role.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3D3D5C]">
                    {role.description}
                  </p>
                </div>

                <a
                  href="#get-started"
                  onClick={() => onSelectRole?.(role.id)}
                  className={`mt-7 inline-flex items-center gap-2 text-sm font-bold ${role.textAccent} transition-all group-hover:gap-3`}
                >
                  {role.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
