import { ArrowRight, Sparkles } from 'lucide-react';

export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-gradient-to-r from-[#0D0A1A] via-[#1E1340] to-[#5225C6] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-xs sm:text-sm font-medium">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#D9CCFF]">
          <Sparkles className="h-3 w-3 text-[#15F1A5]" />
          New Launch
        </span>
        <span className="text-white/90">
          Auto-DM &amp; 0% Commission Brand Collabs are live — reply faster, earn more.
        </span>
        <a
          href="#auto-dm"
          className="inline-flex items-center gap-1 font-semibold text-[#15F1A5] hover:text-white transition-colors"
        >
          Try now <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
