import { ArrowRight, ExternalLink, MessageSquare } from 'lucide-react';
import {
  AI_SOLUTIONS,
  GENERATED_IMAGES,
  KEY_STATISTICS,
  NEWS_ITEMS,
} from '../data/platformData';
import type { PageId, SolutionItem } from '../types';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { FaqAccordion } from '../components/FaqAccordion';
import { IndiaHealthDashboard } from '../components/IndiaHealthDashboard';
import { ResilientImage } from '../components/VisualAssets';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectSolution: (solution: SolutionItem) => void;
  onOpenChat: () => void;
}

export function HomePage({ onNavigate, onSelectSolution, onOpenChat }: HomePageProps) {
  const featuredSolutions = AI_SOLUTIONS.slice(0, 3);
  const featuredNews = NEWS_ITEMS.slice(0, 3);

  return (
    <div className="space-y-20 sm:space-y-24 pb-20">
      {/* Hero Split */}
      <section className="relative bg-[#0A192F] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-[#2DD4BF] mb-4">
                Intelligent Healthcare. Inclusive India. Better Tomorrow.
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12] max-w-2xl">
                Revolutionizing Indian Healthcare with Artificial Intelligence.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Empowering a healthier India through intelligent technology and innovation.
                Connect with verified AI solutions, national digital health initiatives, startups,
                and clinical research shaping care across India.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#07111F] bg-[#2DD4BF] hover:bg-[#14B8A6] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A192F]"
                >
                  Explore AI Solutions
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/25 hover:border-[#2DD4BF] hover:bg-white/5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
                >
                  Discover Innovations
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[380px] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <ResilientImage
                  src={GENERATED_IMAGES.hero}
                  alt="Indian physician examining an AI-assisted chest scan visualization inside a modern diagnostic suite"
                  className="w-full h-full object-cover"
                  fallbackLabel="AI India Healthcare Hub"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-slate-200">
                  <span>Clinical AI Diagnostics · India</span>
                  <span className="text-[#2DD4BF] font-medium">Human-in-the-loop care</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified KPI Strip — Full width row below hero split */}
      <section aria-label="Verified Indian digital healthcare milestones" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl shadow-sm divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5EE] dark:divide-[#1E3554]">
          {KEY_STATISTICS.map((stat) => (
            <div key={stat.id} className="p-6 flex flex-col justify-between gap-2">
              <p className="text-xs font-medium text-[#475569] dark:text-slate-400">
                {stat.label}
              </p>
              <p className="font-mono text-3xl font-semibold text-[#0A192F] dark:text-white tracking-tight">
                <AnimatedCounter
                  value={stat.numericValue}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <div className="text-xs text-[#64748B] dark:text-slate-400 flex items-center justify-between gap-2 pt-1">
                <span>{stat.timeframe}</span>
                <a
                  href={stat.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0D9488] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0"
                  aria-label={`Source for ${stat.label}: ${stat.sourceLabel}`}
                >
                  Source
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured AI Healthcare Solutions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
              Featured Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
              AI Healthcare Solutions in Practice
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('solutions')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all 8 solutions
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {featuredSolutions.map((solution, idx) => (
            <article
              key={solution.id}
              className={`${
                idx === 0 ? 'lg:col-span-6' : 'lg:col-span-3'
              } bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl overflow-hidden flex flex-col justify-between group hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors duration-200`}
            >
              <div>
                <div className={`relative w-full ${idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'} overflow-hidden bg-[#0A192F]`}>
                  {solution.image && (
                    <ResilientImage
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      fallbackLabel={solution.title}
                    />
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF] mb-2">
                    {solution.category}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A192F] dark:text-white leading-snug">
                    {solution.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    {solution.shortDescription}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onSelectSolution(solution)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:text-[#0D9488] transition-colors cursor-pointer"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Dashboard Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
              Ecosystem Telemetry
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
              Digital Health Scale Across India
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('initiatives')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore government initiatives
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <IndiaHealthDashboard />
      </section>

      {/* Rural Healthcare Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[260px]">
            <ResilientImage
              src={GENERATED_IMAGES.ruralHealth}
              alt="Indian community health worker conducting an assisted telemedicine consultation in a rural primary clinic"
              className="w-full h-full object-cover"
              fallbackLabel="Rural Healthcare in India"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
              Last-Mile Access
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white tracking-tight leading-snug">
              Bridging Rural Distance with Telemedicine &amp; Early Screening
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              From Ayushman Arogya Mandir telemedicine spokes to portable tuberculosis and retinal
              screening kits, digital tools help frontline workers extend timely specialist triage to
              rural communities—while keeping physicians firmly in charge of diagnoses.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('rural')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#0F766E] dark:bg-[#0D9488] dark:hover:bg-[#14B8A6] dark:text-[#07111F] rounded-md transition-colors cursor-pointer"
              >
                Explore Rural Healthcare
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Ask the AI Assistant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified News Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
              Verified Updates
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white tracking-tight">
              Healthcare AI Developments in India
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            All verified updates
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredNews.map((item) => (
            <article
              key={item.id}
              className="p-6 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl flex flex-col justify-between gap-5"
            >
              <div>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{item.dateLabel}</span>
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0A192F] dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
              >
                {item.sourceActionLabel}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white tracking-tight">
            Clarity on AI, Policy, and Safety
          </h2>
        </div>
        <FaqAccordion />
      </section>
    </div>
  );
}
