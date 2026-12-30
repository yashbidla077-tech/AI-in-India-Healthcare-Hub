import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES, RURAL_PILLARS, RURAL_SCENARIOS } from '../data/platformData';
import type { PageId } from '../types';
import { ResilientImage } from '../components/VisualAssets';

interface RuralPageProps {
  onNavigate: (page: PageId) => void;
}

export function RuralPage({ onNavigate }: RuralPageProps) {
  const [scenarioId, setScenarioId] = useState(RURAL_SCENARIOS[0].id);
  const scenario = RURAL_SCENARIOS.find((s) => s.id === scenarioId) ?? RURAL_SCENARIOS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Hero Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            AI in Rural Healthcare
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight leading-tight">
            Extending Specialist-Informed Care to Every Village &amp; Block
          </h1>
          <p className="mt-4 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            India’s rural healthcare challenge is primarily one of distance, specialist shortage, and
            delayed referrals. Combining human frontline networks (ASHA workers, ANMs, Community
            Health Officers) with telemedicine and portable AI screening brings earlier answers
            closer to home.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('initiatives')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#0F766E] dark:bg-[#0D9488] dark:hover:bg-[#14B8A6] dark:text-[#07111F] rounded-md transition-colors cursor-pointer"
            >
              See eSanjeevani &amp; ABDM Data
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="aspect-[16/10] lg:h-full rounded-xl overflow-hidden border border-[#DCE5EE] dark:border-[#1E3554]">
            <ResilientImage
              src={GENERATED_IMAGES.ruralHealth}
              alt="Rural Indian clinic telemedicine consultation with community health worker and patient"
              className="w-full h-full object-cover"
              fallbackLabel="Rural Healthcare in India"
            />
          </div>
        </div>
      </section>

      {/* Interactive Rural Care Workflow Explorer */}
      <section className="bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-1">
              Interactive Workflow Walkthrough
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A192F] dark:text-white">
              How AI &amp; Telemedicine Support Rural Frontline Care
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Rural healthcare workflow scenarios"
            className="flex flex-wrap gap-1 p-1 bg-[#F4F7FA] dark:bg-[#0A192F] border border-[#DCE5EE] dark:border-[#1E3554] rounded-lg"
          >
            {RURAL_SCENARIOS.map((item) => {
              const active = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScenarioId(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#17325C] text-[#0A192F] dark:text-white shadow-sm'
                      : 'text-[#475569] dark:text-slate-400 hover:text-[#0A192F] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#334155] dark:text-slate-200 leading-relaxed max-w-3xl">
          <strong className="font-semibold text-[#0A192F] dark:text-white">Scenario: </strong>
          {scenario.challenge}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '01', title: 'Village Spoke (AAM / PHC)', text: scenario.spokeStep },
            { num: '02', title: 'AI Screening & Triage', text: scenario.aiRole },
            { num: '03', title: 'Hub Physician Review', text: scenario.hubStep },
            { num: '04', title: 'Digital Record Continuity', text: scenario.recordStep },
          ].map((step) => (
            <div
              key={step.num}
              className="p-5 rounded-lg bg-[#F4F7FA] dark:bg-[#0A192F] border border-[#DCE5EE] dark:border-[#1E3554]"
            >
              <span className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {step.num}. {step.title}
              </span>
              <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
          <strong className="font-semibold text-[#0A192F] dark:text-slate-200">Clinical Guardrail: </strong>
          {scenario.note}
        </p>
      </section>

      {/* Five Pillars List */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Five Core Rural Pillars
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white">
            Building Equitable Access Beyond Metro Cities
          </h2>
        </div>

        <div className="divide-y divide-[#DCE5EE] dark:divide-[#1E3554] border-y border-[#DCE5EE] dark:border-[#1E3554]">
          {RURAL_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                  {pillar.index}.
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0A192F] dark:text-white">
                  {pillar.title}
                </h3>
              </div>
              <div className="lg:col-span-5 space-y-2.5">
                <p className="text-sm sm:text-base text-[#334155] dark:text-slate-200 leading-relaxed">
                  {pillar.summary}
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  <strong className="font-semibold text-[#0A192F] dark:text-slate-300">
                    Field context:{' '}
                  </strong>
                  {pillar.fieldExample}
                </p>
              </div>
              <div className="lg:col-span-3">
                <ul className="space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                  {pillar.enablers.map((enabler) => (
                    <li key={enabler} className="flex gap-2">
                      <span className="text-[#0D9488] dark:text-[#2DD4BF]" aria-hidden="true">
                        –
                      </span>
                      <span>{enabler}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
