import { BadgeCheck, Instagram, TrendingUp } from 'lucide-react';

export function SuccessStories({ creators }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#FDF2F8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#BE1557]">
              Success Stories
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-4xl">
              Creators Who Blew Up on <span className="text-gradient-brand">CreatorFlow</span>
            </h2>
            <p className="mt-2 text-base text-[#3D3D5C]">
              Sample creator profiles showing how growth tools and direct brand collabs stack up.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D9CCFF] bg-[#F4F1FF] px-4 py-1.5 text-xs font-extrabold text-[#5225C6]">
            1.9M+ Creators
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {creators.map((creator) => (
            <article
              key={creator._id || creator.handle}
              className="flex flex-col justify-between rounded-3xl border border-[#ECE9FB] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#BBA6FF] hover:shadow-xl hover:shadow-[#6C3BFF]/10"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6F6F6F]">
                    <Instagram className="h-3.5 w-3.5 text-[#E91E8C]" />
                    Instagram
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#059669]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#059669]">
                    <TrendingUp className="h-3 w-3" />
                    {creator.statusTag}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold text-white shadow-sm"
                    style={{ backgroundColor: creator.avatarColor || '#6C3BFF' }}
                  >
                    {creator.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 truncate text-sm font-extrabold text-[#0D0A1A]">
                      {creator.handle}
                      <BadgeCheck className="h-4 w-4 shrink-0 text-[#6C3BFF]" />
                    </p>
                    <p className="truncate text-xs font-medium text-[#6F6F6F]">
                      {creator.niche} · {creator.city}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#FAF8FF] p-3 text-center">
                  <div>
                    <p className="text-xs font-extrabold text-[#0D0A1A]">
                      {creator.followersDisplay}
                    </p>
                    <p className="text-[10px] font-semibold text-[#6F6F6F]">Followers</p>
                  </div>
                  <div className="border-x border-[#ECE9FB]">
                    <p className="text-xs font-extrabold text-[#6C3BFF]">
                      {creator.viralReachDisplay}
                    </p>
                    <p className="text-[10px] font-semibold text-[#6F6F6F]">
                      {creator.viralLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#059669]">{creator.growthDelta}</p>
                    <p className="text-[10px] font-semibold text-[#6F6F6F]">Growth</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#3D3D5C]">
                  &ldquo;{creator.quote}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
