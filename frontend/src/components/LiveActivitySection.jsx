import { Activity, MapPin, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function LiveActivitySection({ metrics, activityFeed = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activityFeed.length <= 1) return undefined;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % activityFeed.length);
    }, 3200);
    return () => clearInterval(id);
  }, [activityFeed.length]);

  const current = activityFeed[activeIndex] || {
    region: 'Maharashtra',
    message: 'Gained +342 new followers via Auto-DM',
    time: 'Just now',
  };

  return (
    <section className="bg-[#F4F1FF]/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#6C3BFF] border border-[#D9CCFF]">
              Join the Movement
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-5xl">
              <span className="text-gradient-brand">
                {(metrics?.creatorsJoinedYesterday ?? 9000).toLocaleString('en-IN')}
              </span>{' '}
              Creators joined yesterday.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D3D5C]">
              Over{' '}
              <strong className="font-extrabold text-[#0D0A1A]">
                {(metrics?.creatorsCount ?? 1900000).toLocaleString('en-IN')}
              </strong>{' '}
              creators use CreatorFlow workflows to automate comments, track verified growth, and
              close paid collaborations directly with brands.
            </p>

            {/* Founder vision pull quote */}
            <blockquote className="mt-8 rounded-3xl border border-[#D9CCFF] bg-white p-6 shadow-sm">
              <p className="text-base font-semibold leading-relaxed text-[#1E1340]">
                &ldquo;Our mission is to remove the chaos from influencer marketing and make
                brand collaborations simpler, safer, and zero-commission for every creator.&rdquo;
              </p>
              <footer className="mt-3 text-xs font-bold uppercase tracking-wider text-[#6C3BFF]">
                CreatorFlow Product Philosophy
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#D9CCFF] bg-white p-6 shadow-xl shadow-[#6C3BFF]/10">
              <div className="flex items-center justify-between border-b border-[#ECE9FB] pb-4">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-[#059669]" />
                  <span className="text-sm font-extrabold text-[#0D0A1A]">Creator activity</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669]/12 px-2.5 py-1 text-[11px] font-bold text-[#059669]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669] animate-pulse" />
                  LIVE
                </span>
              </div>

              {/* Active spotlight */}
              <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#F4F1FF] to-[#FCE7F3]/50 p-5 border border-[#D9CCFF]/70">
                <div className="flex items-center justify-between text-xs font-bold text-[#5225C6]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {current.region}
                  </span>
                  <span className="text-[#6F6F6F]">{current.time}</span>
                </div>
                <p className="mt-2.5 text-lg font-extrabold text-[#0D0A1A]">{current.message}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#059669]">
                  <TrendingUp className="h-3.5 w-3.5" /> Verified organic engagement
                </div>
              </div>

              {/* Feed list */}
              <ul className="mt-4 space-y-2.5">
                {activityFeed.slice(0, 4).map((item, idx) => (
                  <li
                    key={item.id}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                      idx === activeIndex
                        ? 'bg-[#6C3BFF]/10 font-bold text-[#5225C6]'
                        : 'text-[#3D3D5C]'
                    }`}
                  >
                    <span className="truncate pr-2">
                      <strong>{item.region}:</strong> {item.message}
                    </span>
                    <span className="shrink-0 text-[11px] text-[#6F6F6F]">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
