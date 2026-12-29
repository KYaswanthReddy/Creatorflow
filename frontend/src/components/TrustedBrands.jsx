import { partnerBrands } from '../data/fallbackData.js';

export function TrustedBrands({ businessesTrusted = 80000 }) {
  const repeated = [...partnerBrands, ...partnerBrands];

  return (
    <section className="border-y border-[#ECE9FB] bg-[#F4F1FF]/55 py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5225C6]">
          Trusted by {businessesTrusted.toLocaleString('en-IN')}+ brands &amp; growing teams
        </p>
      </div>

      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#FAF8FF] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#FAF8FF] to-transparent" />

        <div className="animate-marquee items-center gap-4">
          {repeated.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="mx-2 flex items-center gap-2.5 rounded-full border border-[#D9CCFF]/80 bg-white px-5 py-2.5 shadow-xs"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#6C3BFF] to-[#E91E8C] text-[10px] font-extrabold text-white">
                {brand[0]}
              </span>
              <span className="whitespace-nowrap text-sm font-bold tracking-tight text-[#1E1340]">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
