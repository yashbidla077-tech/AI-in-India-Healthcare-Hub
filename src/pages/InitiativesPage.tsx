import { ExternalLink, Info } from 'lucide-react';
import { GOVERNMENT_INITIATIVES } from '../data/platformData';
import { IndiaHealthDashboard } from '../components/IndiaHealthDashboard';

export function InitiativesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
          Government Initiatives &amp; Digital Public Infrastructure
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
          Foundational Health Programs &amp; Responsible AI Integration
        </h1>
        <p className="mt-4 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
          India’s digital health transformation rests on public digital rails, health assurance
          programs, telemedicine networks, and research collaborations. Understanding where AI is
          actually applied—and where programs operate as standard digital infrastructure—keeps
          public health communication accurate.
        </p>
      </header>

      {/* Factual distinction callout (subtle all-around hairline border, no thick left bar) */}
      <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] flex items-start gap-4">
        <Info className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-sm text-[#334155] dark:text-slate-200 leading-relaxed">
          <strong className="font-semibold text-[#0A192F] dark:text-white">
            Accuracy Note on Digital Health vs. AI:{' '}
          </strong>
          Not every government initiative below is an AI product. ABDM provides interoperable
          identity and record-exchange rails, PM-JAY provides cashless hospitalization assurance,
          and eSanjeevani is a clinician-run telemedicine platform. Each entry below explicitly
          explains how digital technologies and selective AI tools support its mission.
        </p>
      </div>

      {/* Live Interactive Dashboard */}
      <IndiaHealthDashboard />

      {/* 5 Government Initiatives */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white">
          Key National Initiatives &amp; Official Portals
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {GOVERNMENT_INITIATIVES.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:p-7 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF]">
                    {item.focusType} · {item.acronym}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">{item.agency}</p>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#0A192F] dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#334155] dark:text-slate-200 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#F4F7FA] dark:bg-[#0A192F]">
                  <p className="text-xs font-semibold text-[#0A192F] dark:text-white mb-1">
                    How Digital Tech &amp; AI Support This Initiative
                  </p>
                  <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                    {item.aiRelationNote}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#0A192F] dark:text-slate-200 mb-2">
                    Verified Highlights
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                    {item.verifiedMetrics.map((metric) => (
                      <li key={metric} className="flex gap-2 leading-relaxed">
                        <span className="text-[#0D9488] dark:text-[#2DD4BF]" aria-hidden="true">
                          –
                        </span>
                        <span className="tabular-nums">{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE5EE] dark:border-[#1E3554] flex items-center justify-between">
                <span className="text-xs text-[#64748B] dark:text-slate-400">
                  Official Government Portal
                </span>
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                >
                  {item.portalLabel}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
