import { ArrowRight } from 'lucide-react';
import type { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const AUDIENCES = [
  {
    title: 'Healthcare Professionals',
    text: 'Understand clinical decision-support workflows, validation requirements, and limitations of AI tools entering radiology, cardiology, and primary care.',
  },
  {
    title: 'Medical & Tech Students',
    text: 'Explore structured learning summaries spanning diagnostics, robotics, telemedicine, digital public infrastructure, and responsible AI ethics.',
  },
  {
    title: 'Researchers & Academia',
    text: 'Track public initiatives like IndiaAI–ICMR AIKosh/MIDAS, multi-center AIIMS collaborations, and dataset governance standards.',
  },
  {
    title: 'Startups & MedTech Teams',
    text: 'Reference peers across India’s health-tech ecosystem and understand how ABDM interoperability shapes real-world hospital adoption.',
  },
  {
    title: 'Hospital Administrators',
    text: 'Evaluate how predictive monitoring, imaging triage, and connected care pathways fit into clinical operations and patient safety.',
  },
  {
    title: 'General Public',
    text: 'Gain clear, jargon-free clarity on digital health IDs, telemedicine access, and safe boundaries when using AI educational tools.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
          About AI India Healthcare Hub
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
          Intelligent Healthcare. Inclusive India. Better Tomorrow.
        </h1>
        <p className="mt-4 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
          AI India Healthcare Hub is an independent educational platform built to demystify how
          Artificial Intelligence and digital public infrastructure are reshaping India’s healthcare
          landscape—grounded in verified public data, realistic clinical context, and clear safety
          boundaries.
        </p>
      </header>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 bg-[#0A192F] text-white rounded-xl border border-[#1E3554]">
          <p className="text-xs font-semibold text-[#2DD4BF] mb-2">Our Mission</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
            Make healthcare smarter, affordable, accessible and efficient through AI.
          </h2>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            By organizing practical knowledge, verifiable public milestones, and responsible AI
            principles in one open hub, we help readers evaluate technology through patient safety
            and equitable access first.
          </p>
        </div>

        <div className="p-8 bg-white dark:bg-[#0D1D33] rounded-xl border border-[#DCE5EE] dark:border-[#1E3554]">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Our Vision
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white leading-snug">
            Build an AI-powered healthcare ecosystem for every Indian.
          </h2>
          <p className="mt-4 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
            From rural Ayushman Arogya Mandirs to tertiary medical research institutes, intelligent
            tools should strengthen human clinicians—never replace them—across every language and
            income level in India.
          </p>
        </div>
      </section>

      {/* Objectives */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white">
          Core Platform Objectives
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              index: '01',
              title: 'Bridge Information Gaps',
              text: 'Translate complex clinical AI, medical robotics, and digital public health architectures into clear, evidence-backed guides.',
            },
            {
              index: '02',
              title: 'Promote Factual Accuracy',
              text: 'Cite verified PIB, NHA, MoHFW, ICMR, and official startup sources while distinguishing digital infrastructure from AI systems.',
            },
            {
              index: '03',
              title: 'Champion Safe Adoption',
              text: 'Emphasize local clinical validation, data privacy, human oversight, and strict disclaimers around medical advice.',
            },
          ].map((obj) => (
            <div
              key={obj.index}
              className="p-6 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl"
            >
              <span className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {obj.index}.
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0A192F] dark:text-white">
                {obj.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                {obj.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Audiences */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-white">
          Who This Hub Serves
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUDIENCES.map((aud) => (
            <div
              key={aud.title}
              className="p-6 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl"
            >
              <h3 className="font-display text-base font-bold text-[#0A192F] dark:text-white">
                {aud.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                {aud.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="p-6 sm:p-8 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#0A192F] dark:text-white">
            Have feedback, a verified update, or an academic inquiry?
          </h3>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
            Reach out through our contact form to connect with the platform maintainers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Contact Us
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
