import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AI_SOLUTIONS } from '../data/platformData';
import type { SolutionCategory, SolutionItem } from '../types';
import { ResilientImage, SolutionArtwork } from '../components/VisualAssets';

interface SolutionsPageProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

const CATEGORIES: SolutionCategory[] = [
  'All',
  'Diagnostics',
  'Clinical Care',
  'Operations',
  'Research',
];

export function SolutionsPage({ onSelectSolution }: SolutionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<SolutionCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? AI_SOLUTIONS
      : AI_SOLUTIONS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE5EE] dark:border-[#1E3554]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            AI Healthcare Solutions
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
            Eight Core Domains Transforming Clinical &amp; Public Care
          </h1>
          <p className="mt-3 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            Explore interactive overviews detailing clinical workflows, realistic Indian healthcare
            examples, limitations, and safety guardrails for each domain.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter AI healthcare solutions by category"
          className="flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-lg self-start"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((solution) => (
          <article
            key={solution.id}
            className="bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl overflow-hidden flex flex-col justify-between group hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors duration-200"
          >
            <div>
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0A192F]">
                {solution.image ? (
                  <ResilientImage
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    fallbackLabel={solution.title}
                  />
                ) : (
                  <SolutionArtwork
                    kind={solution.artworkKind ?? 'analytics'}
                    title={solution.title}
                  />
                )}
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF] mb-1.5">
                  {solution.category}
                </p>
                <h2 className="font-display text-lg font-bold text-[#0A192F] dark:text-white leading-snug">
                  {solution.title}
                </h2>
                <p className="mt-2.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {solution.shortDescription}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#DCE5EE]/60 dark:border-[#1E3554]/60">
              <span className="text-xs text-[#64748B] dark:text-slate-400">
                {solution.workflowSteps.length} workflow steps
              </span>
              <button
                type="button"
                onClick={() => onSelectSolution(solution)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0A192F] hover:bg-[#0F766E] dark:bg-[#0D9488] dark:hover:bg-[#14B8A6] dark:text-[#07111F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Learn More
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
