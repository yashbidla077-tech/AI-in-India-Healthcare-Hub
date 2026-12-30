import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { NEWS_ITEMS } from '../data/platformData';

const NEWS_CATEGORIES = ['All', 'Policy', 'Telemedicine', 'Research', 'Clinical AI'] as const;

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof NEWS_CATEGORIES)[number]>('All');

  const filtered =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE5EE] dark:border-[#1E3554]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Verified Healthcare AI News
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
            Policy, Research &amp; Ecosystem Updates From India
          </h1>
          <p className="mt-3 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            Curated summaries referencing official Press Information Bureau (PIB), MoHFW, ICMR,
            IndiaAI, and published industry reports—linking directly to authoritative portals.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter news updates by category"
          className="flex flex-wrap gap-1 p-1 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-lg self-start"
        >
          {NEWS_CATEGORIES.map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0A192F] text-white dark:bg-[#2DD4BF] dark:text-[#07111F]'
                    : 'text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FA] dark:hover:bg-[#17325C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="p-6 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl flex flex-col justify-between gap-6 hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors"
          >
            <div>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                <span className="font-medium text-[#0D9488] dark:text-[#2DD4BF]">
                  {item.category}
                </span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{item.dateLabel}</span>
              </p>
              <h2 className="mt-2.5 font-display text-lg font-bold text-[#0A192F] dark:text-white leading-snug">
                {item.title}
              </h2>
              <p className="mt-3 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCE5EE] dark:border-[#1E3554] flex items-center justify-between gap-2 text-xs">
              <span className="text-[#64748B] dark:text-slate-400 truncate">{item.source}</span>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0"
              >
                {item.sourceActionLabel}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
