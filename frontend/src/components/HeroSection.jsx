import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Bot,
  Briefcase,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const FLOATING_PILLS = [
  "Auto DM's",
  'Hire Creators',
  'Paid Collabs',
  '0% Commission',
  'Grow Followers',
];

export function HeroSection({ metrics }) {
  const creatorCount = metrics?.creatorsCount
    ? `${(metrics.creatorsCount / 1000000).toFixed(1)}M+`
    : '1.9M+';

  return (
    <section id="top" className="bg-hero-glow relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16">
      <div className="bg-violet-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left copy column */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D9CCFF] bg-white/90 px-3.5 py-1.5 shadow-sm">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#13C68D]" />
              <span className="text-xs font-bold tracking-wide text-[#5225C6]">
                India&apos;s #1 Home of Creator Collabs
              </span>
              <span className="text-[#D9CCFF]">•</span>
              <span className="text-xs font-semibold text-[#3D3D5C]">
                Trusted by {creatorCount} creators
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0D0A1A] sm:text-5xl lg:text-6xl">
              India&apos;s Biggest{' '}
              <span className="text-gradient-brand">Home Of Creators</span> &amp; Brand Collabs
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3D3D5C] sm:text-lg">
              Automate Instagram DMs, land paid and barter brand collaborations at{' '}
              <strong className="font-bold text-[#0D0A1A]">0% commission</strong>, and manage every
              campaign deliverable from one Meta-safe workspace.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#campaigns"
                className="btn-gradient-brand inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white transition-all sm:text-base"
              >
                Explore Live Collabs
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 rounded-full border border-[#D9CCFF] bg-white px-6 py-3.5 text-sm font-bold text-[#1E1340] shadow-sm transition hover:border-[#6C3BFF] hover:bg-[#F4F1FF] sm:text-base"
              >
                Launch a Brand Campaign
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#3D3D5C] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#059669]" />
                Powered by Official Meta APIs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#6C3BFF]" />
                100% Instagram Safe
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-[#E91E8C]" />
                0% Collab Commission
              </span>
            </div>

            {/* Feature pill row */}
            <div className="mt-8 flex flex-wrap gap-2">
              {FLOATING_PILLS.map((pill, idx) => (
                <span
                  key={pill}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition hover:-translate-y-0.5 ${
                    idx === 3
                      ? 'bg-[#059669]/10 text-[#059669] border border-[#059669]/20'
                      : idx === 0
                        ? 'bg-[#F4F1FF] text-[#6C3BFF] border border-[#D9CCFF]'
                        : 'bg-white text-[#1E1340] border border-[#ECECF2] shadow-xs'
                  }`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Right visual workspace preview card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="animate-float absolute -top-5 -left-4 z-10 hidden items-center gap-2 rounded-2xl border border-[#D9CCFF] bg-white px-3.5 py-2.5 shadow-xl shadow-[#6C3BFF]/10 sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#059669]/10 text-[#059669]">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-[#6F6F6F]">Creator Payouts</p>
                  <p className="text-sm font-extrabold text-[#0D0A1A]">₹31 Cr+ Live</p>
                </div>
              </div>

              <div className="relative rounded-3xl border border-[#D9CCFF] bg-white/95 p-5 shadow-2xl shadow-[#5225C6]/12 backdrop-blur">
                <div className="flex items-center justify-between border-b border-[#ECE9FB] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F1FF] text-[#6C3BFF]">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#6F6F6F]">Live Campaign Match</p>
                      <p className="text-sm font-bold text-[#0D0A1A]">Solis Botanics • SPF 50</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#059669]/12 px-2.5 py-1 text-[11px] font-bold text-[#059669]">
                    Paid
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#F4F1FF] p-3.5">
                    <p className="text-[11px] font-semibold text-[#6F6F6F]">Campaign Payout</p>
                    <p className="mt-1 text-base font-extrabold text-[#5225C6]">₹12K – ₹35K</p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#059669]">0% fee cut</p>
                  </div>
                  <div className="rounded-2xl bg-[#F0EEE8]/65 p-3.5">
                    <p className="text-[11px] font-semibold text-[#6F6F6F]">Applicants</p>
                    <p className="mt-1 text-base font-extrabold text-[#0D0A1A]">142 creators</p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#3D3D5C]">8 spots open</p>
                  </div>
                </div>

                {/* Mini Auto-DM preview */}
                <div className="mt-4 rounded-2xl border border-[#ECE9FB] bg-[#0D0A1A] p-4 text-white">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9CCFF]">
                      <Bot className="h-3.5 w-3.5 text-[#15F1A5]" />
                      Auto-DM Trigger Active
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#15F1A5]/15 px-2 py-0.5 text-[10px] font-bold text-[#15F1A5]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#15F1A5]" /> LIVE
                    </span>
                  </div>

                  <div className="mt-3 space-y-2 text-xs">
                    <div className="rounded-xl bg-white/10 px-3 py-2 text-white/90">
                      <span className="font-bold text-[#BBA6FF]">@viewer:</span> Commented{' '}
                      <span className="rounded bg-[#6C3BFF]/40 px-1.5 py-0.5 font-mono text-[11px] text-white">
                        LINK
                      </span>
                    </div>
                    <div className="ml-6 rounded-xl bg-gradient-to-r from-[#6C3BFF] to-[#7C3AED] px-3 py-2 text-white">
                      <span className="font-bold">CreatorFlow DM:</span> Sent product link + 15%
                      creator code in 0.4s ⚡
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#3D3D5C]">
                    <Sparkles className="h-3.5 w-3.5 text-[#E91E8C]" />
                    Official Meta OAuth Verified
                  </span>
                  <a href="#campaigns" className="font-bold text-[#6C3BFF] hover:underline">
                    Apply in 1 click →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-12 flex justify-center">
          <a
            href="#roles"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#6F6F6F] transition hover:text-[#6C3BFF]"
          >
            Scroll For More
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
