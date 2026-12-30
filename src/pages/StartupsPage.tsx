import { useMemo, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { STARTUPS } from '../data/platformData';

export function StartupsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(STARTUPS.map((s) => s.category)))],
    []
  );

  const filtered =
    selectedCategory === 'All'
      ? STARTUPS
      : STARTUPS.filter((s) => s.category === selectedCategory);

  const emblemStyle = (tone: 'teal' | 'navy' | 'slate') => {
    if (tone === 'teal') {
      return 'bg-[#0D9488] text-white dark:bg-[#14B8A6] dark:text-[#07111F]';
    }
    if (tone === 'navy') {
      return 'bg-[#0A192F] text-white dark:bg-[#17325C] dark:text-white';
    }
    return 'bg-[#334155] text-white dark:bg-[#1E3554] dark:text-[#2DD4BF]';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <header className="space-y-6 pb-8 border-b border-[#DCE5EE] dark:border-[#1E3554]">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Indian Health-Tech Ecosystem
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
            AI Healthcare Startups &amp; Innovators in India
          </h1>
          <p className="mt-3 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            A curated directory of verified Indian healthcare AI startups, MedTech manufacturers,
            and non-profit research institutes building clinical diagnostics, robotics, cardiology,
            and monitoring tools with official website links.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter startups by specialty"
          className="flex flex-wrap gap-1.5"
        >
          {categories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0A192F] text-white border-[#0A192F] dark:bg-[#2DD4BF] dark:text-[#07111F] dark:border-[#2DD4BF]'
                    : 'bg-white dark:bg-[#0D1D33] text-[#475569] dark:text-slate-300 border-[#DCE5EE] dark:border-[#1E3554] hover:border-[#0D9488] dark:hover:border-[#2DD4BF]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((startup) => (
          <article
            key={startup.id}
            className="p-6 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl flex flex-col justify-between gap-5 hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div
                  aria-hidden="true"
                  className={`w-12 h-12 rounded-lg font-display text-base font-bold flex items-center justify-center shrink-0 ${emblemStyle(
                    startup.accentTone
                  )}`}
                >
                  {startup.monogram}
                </div>
                <div className="text-right text-xs text-[#64748B] dark:text-slate-400">
                  <p className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {startup.hq}
                  </p>
                  <p className="mt-0.5 text-[#0D9488] dark:text-[#2DD4BF] font-medium">
                    {startup.type}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                  {startup.category}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0A192F] dark:text-white">
                  {startup.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                  Focus: {startup.flagshipProduct}
                </p>
                <p className="mt-3 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {startup.description}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE5EE] dark:border-[#1E3554] flex items-center justify-between">
              <span className="text-xs text-[#64748B] dark:text-slate-400">Verified website</span>
              <a
                href={startup.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:text-[#0D9488] dark:hover:underline"
              >
                Visit Site
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed max-w-3xl">
        All organizations listed above are independent public or private entities included strictly
        for educational reference. AI India Healthcare Hub has no commercial affiliation or
        endorsement arrangement with any listed company.
      </p>
    </div>
  );
}
