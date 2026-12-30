import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ETHICAL_PRINCIPLES,
  GENERATED_IMAGES,
  RESEARCH_PILLARS,
} from '../data/platformData';
import type { PageId } from '../types';
import { ResilientImage } from '../components/VisualAssets';

interface ResearchPageProps {
  onNavigate: (page: PageId) => void;
}

export function ResearchPage({ onNavigate }: ResearchPageProps) {
  const [activePillarId, setActivePillarId] = useState(RESEARCH_PILLARS[0].id);
  const activePillar =
    RESEARCH_PILLARS.find((p) => p.id === activePillarId) ?? RESEARCH_PILLARS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Split header with lab photography */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Research &amp; Innovation
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight leading-tight">
            Advancing Clinically Validated, Inclusive Medical AI in India
          </h1>
          <p className="mt-4 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            From ICMR’s ethics-approved datasets on AIKosh to multi-center AIIMS clinical studies
            and indigenous robotics engineering, India’s research community is focusing on high-volume
            clinical problems relevant to South Asian populations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('assistant')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#0F766E] dark:bg-[#0D9488] dark:hover:bg-[#14B8A6] dark:text-[#07111F] rounded-md transition-colors cursor-pointer"
            >
              Discuss Research with AI Assistant
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] lg:h-full rounded-xl overflow-hidden border border-[#DCE5EE] dark:border-[#1E3554]">
            <ResilientImage
              src={GENERATED_IMAGES.researchBiotech}
              alt="Indian biomedical researchers analyzing protein structures and genomic datasets on laboratory monitors"
              className="w-full h-full object-cover"
              fallbackLabel="Indian Biomedical AI Research"
            />
          </div>
        </div>
      </section>

      {/* Interactive Research Pillar Selector */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 divide-y divide-[#DCE5EE] dark:divide-[#1E3554] border-y border-[#DCE5EE] dark:border-[#1E3554]">
          {RESEARCH_PILLARS.map((pillar) => {
            const active = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActivePillarId(pillar.id)}
                className={`w-full text-left py-4 px-3 flex items-baseline justify-between gap-4 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#0D1D33] text-[#0D9488] dark:text-[#2DD4BF]'
                    : 'text-[#0A192F] dark:text-slate-200 hover:bg-white/60 dark:hover:bg-[#0D1D33]/60'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold">{pillar.index}.</span>
                  <span className="font-display text-base font-bold">{pillar.title}</span>
                </div>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 transition-opacity ${
                    active ? 'opacity-100' : 'opacity-25'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl space-y-5">
          <p className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
            Research Domain {activePillar.index}
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0A192F] dark:text-white">
            {activePillar.title}
          </h2>
          <p className="text-base text-[#334155] dark:text-slate-200 leading-relaxed">
            {activePillar.summary}
          </p>
          <div className="p-4 rounded-lg bg-[#F4F7FA] dark:bg-[#0A192F]">
            <p className="text-xs font-semibold text-[#0A192F] dark:text-white mb-1">
              India Landscape &amp; Evidence
            </p>
            <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
              {activePillar.indiaHighlight}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#0A192F] dark:text-slate-200 mb-2">
              Priority Focus Areas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activePillar.keyAreas.map((area) => (
                <div
                  key={area}
                  className="p-3 rounded-lg border border-[#DCE5EE] dark:border-[#1E3554] text-xs font-medium text-[#334155] dark:text-slate-200"
                >
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ethical AI Framework */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Responsible Governance
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white">
            Core Principles for Trustworthy Clinical AI
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ETHICAL_PRINCIPLES.map((principle, idx) => (
            <div
              key={principle.title}
              className="p-6 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl"
            >
              <span className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                0{idx + 1}.
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0A192F] dark:text-white">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                {principle.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
