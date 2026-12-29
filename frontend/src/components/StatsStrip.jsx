export function StatsStrip({ metrics }) {
  const stats = [
    {
      value: '#7',
      title: 'Social Category',
      subtitle: 'Top-rated creator collab suite',
      accent: 'text-[#6C3BFF]',
    },
    {
      value: `₹${metrics?.campaignValueCrore ?? 31} Cr+`,
      title: 'Campaign Value',
      subtitle: 'Worth of collaborations live',
      accent: 'text-[#E91E8C]',
    },
    {
      value: '#1',
      title: 'Most Affordable',
      subtitle: 'Flat pricing Auto-DM toolkit',
      accent: 'text-[#5225C6]',
    },
    {
      value: `${metrics?.commissionPercent ?? 0}%`,
      title: 'Commission',
      subtitle: 'Creators keep 100% of earnings',
      accent: 'text-[#059669]',
    },
  ];

  return (
    <section className="py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-3xl border border-[#ECE9FB] bg-white p-6 text-center shadow-sm transition hover:border-[#BBA6FF] hover:shadow-md"
            >
              <p className={`text-4xl font-extrabold tracking-tight ${stat.accent}`}>{stat.value}</p>
              <p className="mt-2 text-sm font-extrabold text-[#0D0A1A]">{stat.title}</p>
              <p className="mt-1 text-xs font-medium text-[#6F6F6F]">{stat.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
