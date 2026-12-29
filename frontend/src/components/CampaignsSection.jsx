import { ArrowUpRight, Clock, MapPin, Search, Users } from 'lucide-react';
import { useMemo, useState } from 'react';

const TYPE_FILTERS = ['All', 'Paid', 'Barter'];
const CATEGORY_FILTERS = ['All', 'Beauty', 'Tech', 'Fashion', 'Food', 'Fitness', 'Travel'];

export function CampaignsSection({ campaigns, onApply, loading }) {
  const [typeFilter, setTypeFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return campaigns.filter((c) => {
      if (typeFilter !== 'All' && c.type !== typeFilter) return false;
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          c.title.toLowerCase().includes(q) ||
          c.brandName.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [campaigns, typeFilter, categoryFilter, query]);

  return (
    <section id="campaigns" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#059669]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#059669]">
              Live Marketplace
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-4xl">
              Active Brand Collaborations
            </h2>
            <p className="mt-2.5 text-base text-[#3D3D5C]">
              Apply directly to paid and barter briefs powered by our Express &amp; MongoDB backend
              — zero agency middlemen, 0% commission.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6F6F6F]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand or niche..."
              className="w-full rounded-full border border-[#D9CCFF] bg-white py-2.5 pr-4 pl-10 text-sm text-[#0D0A1A] placeholder:text-[#8a8aaa] focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20 focus:outline-none"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TYPE_FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  typeFilter === type
                    ? 'bg-[#0D0A1A] text-white'
                    : 'border border-[#ECE9FB] bg-white text-[#3D3D5C] hover:border-[#BBA6FF]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === cat
                    ? 'bg-[#6C3BFF] text-white shadow-sm'
                    : 'bg-[#F4F1FF] text-[#5225C6] hover:bg-[#ECE9FB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Campaign grid */}
        {loading ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse rounded-3xl border border-[#ECE9FB] bg-[#F4F1FF]/60"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#D9CCFF] bg-[#FAF8FF] p-12 text-center">
            <p className="text-base font-bold text-[#1E1340]">No campaigns match those filters.</p>
            <button
              type="button"
              onClick={() => {
                setTypeFilter('All');
                setCategoryFilter('All');
                setQuery('');
              }}
              className="mt-4 rounded-full bg-[#6C3BFF] px-5 py-2 text-xs font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((campaign) => (
              <article
                key={campaign._id || campaign.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#ECE9FB] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#BBA6FF] hover:shadow-xl hover:shadow-[#6C3BFF]/10"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold text-white shadow-sm"
                        style={{ backgroundColor: campaign.accentColor || '#6C3BFF' }}
                      >
                        {campaign.brandInitials || campaign.brandName.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#6F6F6F]">{campaign.brandName}</p>
                        <p className="text-xs font-semibold text-[#6C3BFF]">{campaign.category}</p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        campaign.type === 'Paid'
                          ? 'bg-[#059669]/12 text-[#059669]'
                          : 'bg-[#E91E8C]/10 text-[#BE1557]'
                      }`}
                    >
                      {campaign.type}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#0D0A1A]">
                    {campaign.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D3D5C]">{campaign.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(campaign.deliverables || []).map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-[#F4F1FF] px-2.5 py-1 text-[11px] font-semibold text-[#5225C6]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#ECE9FB] pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6F6F6F]">
                        {campaign.type === 'Paid' ? 'Payout Range' : 'Reward Value'}
                      </p>
                      <p className="text-base font-extrabold text-[#0D0A1A]">
                        {campaign.payoutDisplay}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onApply(campaign)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#0D0A1A] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#6C3BFF]"
                    >
                      Apply
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-[#6F6F6F]">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {campaign.applicantsCount} applied
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {campaign.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {campaign.deadline}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
