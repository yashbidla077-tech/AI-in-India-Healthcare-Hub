import { ChatPanel } from '../components/ChatPanel';

interface AssistantPageProps {
  initialPrompt: string | null;
  onConsumeInitialPrompt: () => void;
}

export function AssistantPage({
  initialPrompt,
  onConsumeInitialPrompt,
}: AssistantPageProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
          Interactive Educational Assistant
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
          AI Healthcare Chatbot
        </h1>
        <p className="mt-3 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
          Explore general questions about AI in healthcare, medical imaging, robotic-assisted
          surgery, Indian digital health initiatives, and responsible clinical AI standards.
          Requests are routed through our secure server-side integration.
        </p>
      </header>

      <ChatPanel
        initialPrompt={initialPrompt}
        onConsumeInitialPrompt={onConsumeInitialPrompt}
      />
    </div>
  );
}
