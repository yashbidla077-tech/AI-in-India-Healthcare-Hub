import { useEffect } from 'react';
import { ArrowRight, MessageSquare, X } from 'lucide-react';
import type { SolutionItem } from '../types';
import { ResilientImage, SolutionArtwork } from './VisualAssets';

interface SolutionModalProps {
  solution: SolutionItem | null;
  onClose: () => void;
  onAskAssistant: (prompt: string) => void;
  onGoToStartups: () => void;
}

export function SolutionModal({
  solution,
  onClose,
  onAskAssistant,
  onGoToStartups,
}: SolutionModalProps) {
  useEffect(() => {
    if (!solution) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [solution, onClose]);

  if (!solution) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111F]/70 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] max-h-64 w-full overflow-hidden bg-[#0A192F]">
          {solution.image ? (
            <ResilientImage
              src={solution.image}
              alt={solution.title}
              className="w-full h-full object-cover"
              fallbackLabel={solution.title}
            />
          ) : (
            <SolutionArtwork kind={solution.artworkKind ?? 'analytics'} title={solution.title} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/85 via-[#0A192F]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-md bg-[#0A192F]/70 hover:bg-[#0A192F] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <p className="text-xs font-medium text-[#2DD4BF] mb-1">{solution.category}</p>
            <h2
              id="solution-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
            >
              {solution.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-base text-[#334155] dark:text-slate-200 leading-relaxed">
              {solution.overview}
            </p>
          </div>

          <div className="p-5 rounded-lg bg-[#F4F7FA] dark:bg-[#0A192F] border border-[#DCE5EE] dark:border-[#1E3554]">
            <h3 className="text-sm font-semibold text-[#0A192F] dark:text-white mb-2">
              Relevance in the Indian Healthcare Ecosystem
            </h3>
            <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
              {solution.indianContext}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-[#0A192F] dark:text-white mb-3">
                Clinical Workflow
              </h3>
              <ol className="space-y-2.5 text-sm text-[#475569] dark:text-slate-300">
                {solution.workflowSteps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mt-0.5 tabular-nums">
                      0{index + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0A192F] dark:text-white mb-3">
                Key Considerations & Guardrails
              </h3>
              <ul className="space-y-2.5 text-sm text-[#475569] dark:text-slate-300">
                {solution.considerations.map((note) => (
                  <li key={note} className="flex gap-2.5 leading-relaxed">
                    <span className="text-[#0D9488] dark:text-[#2DD4BF] shrink-0" aria-hidden="true">
                      –
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {solution.relatedStartups.length > 0 && (
            <div className="pt-4 border-t border-[#DCE5EE] dark:border-[#1E3554] flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-[#475569] dark:text-slate-300">
                <span className="font-semibold text-[#0A192F] dark:text-white">
                  Notable Indian Innovators:{' '}
                </span>
                <span>{solution.relatedStartups.join(' · ')}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToStartups();
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
              >
                View startups directory
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="pt-4 border-t border-[#DCE5EE] dark:border-[#1E3554] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                const prompt = solution.suggestedPrompt;
                onClose();
                onAskAssistant(prompt);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-md transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Ask AI Assistant about this topic
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#334155] dark:text-slate-200 border border-[#DCE5EE] dark:border-[#1E3554] hover:bg-[#F4F7FA] dark:hover:bg-[#122642] rounded-md transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
