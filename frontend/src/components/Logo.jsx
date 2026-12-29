import { Zap } from 'lucide-react';

export function Logo({ dark = false }) {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6C3BFF] via-[#7C3AED] to-[#E91E8C] text-white shadow-md shadow-[#6C3BFF]/25 transition-transform duration-200 group-hover:scale-105">
        <Zap className="h-5 w-5 fill-white/20" strokeWidth={2.4} />
      </span>
      <span
        className={`text-lg font-extrabold tracking-tight ${
          dark ? 'text-white' : 'text-[#0D0A1A]'
        }`}
      >
        CREATOR<span className="text-[#6C3BFF]">FLOW</span>
      </span>
    </a>
  );
}
