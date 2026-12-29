import { Bot, Check, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';

const TEMPLATES = [
  {
    keyword: 'LINK',
    reel: 'SPF 50 Morning Routine',
    comment: 'LINK please! Looks super lightweight',
    dm: 'Hey! Here is the Solis SPF 50 Serum link + code FLOW15 for 15% off ✨',
    conversion: '41.8% CTR',
  },
  {
    keyword: 'RECIPE',
    reel: '15-Sec Cafe Cold Brew',
    comment: 'RECIPE!! Need to try this tomorrow',
    dm: 'Sent you the exact cold brew ratio card + RoastGrid starter pack link ☕',
    conversion: '38.2% CTR',
  },
  {
    keyword: 'DEAL',
    reel: 'Budget ANC Earbuds Test',
    comment: 'DEAL — is it worth it for metro rides?',
    dm: 'Yes! Here is my full ANC breakdown + limited creator drop link 🎧',
    conversion: '46.5% CTR',
  },
];

export function AutoDmPreview() {
  const [idx, setIdx] = useState(0);
  const sample = TEMPLATES[idx];

  return (
    <section id="auto-dm" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#6C3BFF]">
              <Bot className="h-3.5 w-3.5" />
              Auto-DM Studio
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-4xl">
              Turn every comment into a click &amp; follower.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3D3D5C]">
              Pick a trigger keyword, attach your brand affiliate link or guide, and let
              CreatorFlow reply publicly and send an instant DM — automatically and safely.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {TEMPLATES.map((t, i) => (
                <button
                  key={t.keyword}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold tracking-wide transition ${
                    idx === i
                      ? 'bg-[#6C3BFF] text-white shadow-md shadow-[#6C3BFF]/30'
                      : 'border border-[#D9CCFF] bg-white text-[#5225C6] hover:bg-[#F4F1FF]'
                  }`}
                >
                  Trigger: &ldquo;{t.keyword}&rdquo;
                </button>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5 text-sm font-semibold text-[#1E1340]">
              {[
                'Instant public reply + DM dispatch in under 1 second',
                'Unlimited automation flows on one flat creator plan',
                'Built directly on Meta-approved Instagram Graph APIs',
              ].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D9CCFF] bg-gradient-to-br from-[#FAF8FF] via-white to-[#FDF2F8]/50 p-6 shadow-xl shadow-[#6C3BFF]/10 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE9FB] pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6F6F6F]">
                    Active Reel Workflow
                  </p>
                  <p className="text-base font-extrabold text-[#0D0A1A]">{sample.reel}</p>
                </div>
                <span className="rounded-full bg-[#059669]/12 px-3 py-1 text-xs font-extrabold text-[#059669]">
                  {sample.conversion}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ECE9FB] text-[#5225C6]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="flex-1 rounded-2xl border border-[#ECE9FB] bg-white p-4 shadow-xs">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#6F6F6F]">
                      1. Viewer comments keyword
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0D0A1A]">{sample.comment}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:ml-10">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6C3BFF] to-[#E91E8C] text-white">
                    <Send className="h-4 w-4" />
                  </span>
                  <div className="flex-1 rounded-2xl bg-[#0D0A1A] p-4 text-white shadow-lg">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#15F1A5]">
                      2. CreatorFlow replies &amp; sends DM instantly
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#F4F1FF]">{sample.dm}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
