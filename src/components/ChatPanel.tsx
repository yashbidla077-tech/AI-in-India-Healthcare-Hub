import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { AlertTriangle, Check, Copy, Loader2, RotateCcw, Send } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ChatPanelProps {
  initialPrompt?: string | null;
  onConsumeInitialPrompt?: () => void;
  compact?: boolean;
}

const STARTER_PROMPTS = [
  'How does ABDM connect digital health records across India?',
  'Explain how AI-assisted tuberculosis screening works in rural clinics.',
  'What is the difference between eSanjeevani and an AI chatbot?',
  'What ethical and privacy checks are required for clinical AI in India?',
];

function renderInlineBold(text: string): ReactNode[] {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0A192F] dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  return (
    <div className="space-y-2.5 text-sm leading-relaxed">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const isBulletBlock = lines.every((l) => /^\s*[-*•]\s+/.test(l));

        if (isBulletBlock) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-4 list-disc marker:text-[#0D9488] dark:marker:text-[#2DD4BF]">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInlineBold(line.replace(/^\s*[-*•]\s+/, ''))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx}>
            {lines.map((line, lIdx) => (
              <span key={lIdx}>
                {lIdx > 0 && <br />}
                {renderInlineBold(line)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export function ChatPanel({
  initialPrompt,
  onConsumeInitialPrompt,
  compact = false,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Welcome to the AI India Healthcare Hub educational assistant. Ask me about AI in healthcare, medical imaging, robotics, Indian health-tech startups, ABDM, eSanjeevani, or responsible clinical AI governance.\n\nPlease note: I share educational information only and cannot diagnose conditions, read personal reports, or provide emergency medical instructions.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setError(data.error || 'Unable to generate a response right now. Please try again.');
        return;
      }

      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setError('Connection error while contacting the AI assistant. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim().length > 0 && !loading) {
      void sendMessage(initialPrompt);
      onConsumeInitialPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard may be restricted in some browsers
    }
  };

  const handleReset = () => {
    setError(null);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: 'Conversation cleared. Ask any general educational question about AI in healthcare, medical technology, or digital healthcare in India.',
      },
    ]);
  };

  return (
    <div
      className={`flex flex-col bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl overflow-hidden ${
        compact ? 'h-full' : 'min-h-[600px] h-[72vh] max-h-[760px]'
      }`}
    >
      {/* Persistent safety & educational disclaimer */}
      <div className="px-4 py-3 bg-[#F4F7FA] dark:bg-[#0A192F] border-b border-[#DCE5EE] dark:border-[#1E3554] flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs text-[#334155] dark:text-slate-300 leading-relaxed">
          <AlertTriangle
            className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-[#0A192F] dark:text-white">
              Educational Disclaimer:{' '}
            </strong>
            This assistant shares general educational information only and is not a substitute for
            professional medical advice, diagnosis, or treatment. For medical emergencies in India,
            call <strong className="font-semibold text-[#0A192F] dark:text-white tabular-nums">108</strong> or{' '}
            <strong className="font-semibold text-[#0A192F] dark:text-white tabular-nums">112</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Clear conversation"
          title="Clear conversation"
          className="p-1.5 rounded-md text-[#475569] dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 hover:text-[#0A192F] dark:hover:text-white shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-5">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 mb-1 px-1">
                {isUser ? 'You' : 'AI Healthcare Assistant'}
              </span>
              <div
                className={`max-w-[88%] rounded-xl px-4 py-3 ${
                  isUser
                    ? 'bg-[#0A192F] text-white dark:bg-[#0D9488] dark:text-[#07111F]'
                    : 'bg-[#F4F7FA] text-[#1E293B] dark:bg-[#0A192F] dark:text-slate-200 border border-[#DCE5EE] dark:border-[#1E3554]'
                }`}
              >
                {isUser ? (
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                ) : (
                  <FormattedMessage text={msg.text} />
                )}
              </div>
              {!isUser && msg.id !== 'welcome' && (
                <button
                  type="button"
                  onClick={() => void handleCopy(msg.id, msg.text)}
                  className="mt-1 px-1.5 py-0.5 inline-flex items-center gap-1 text-[11px] text-[#64748B] dark:text-slate-400 hover:text-[#0D9488] dark:hover:text-[#2DD4BF] cursor-pointer"
                >
                  {copiedId === msg.id ? (
                    <>
                      <Check className="w-3 h-3" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      Copy response
                    </>
                  )}
                </button>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-start flex-col">
            <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 mb-1 px-1">
              AI Healthcare Assistant
            </span>
            <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#0A192F] border border-[#DCE5EE] dark:border-[#1E3554] text-sm text-[#475569] dark:text-slate-300">
              <Loader2 className="w-4 h-4 animate-spin text-[#0D9488] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Preparing an educational answer...</span>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-rose-700 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        {/* Starter questions shown when conversation is fresh */}
        {messages.length === 1 && !loading && (
          <div className="pt-2 space-y-2">
            <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
              Suggested questions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="text-left p-3 text-xs font-medium text-[#334155] dark:text-slate-200 bg-white dark:bg-[#0A192F] border border-[#DCE5EE] dark:border-[#1E3554] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] rounded-lg transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="p-3.5 sm:p-4 bg-[#F4F7FA] dark:bg-[#0A192F] border-t border-[#DCE5EE] dark:border-[#1E3554] flex items-center gap-2.5"
      >
        <label htmlFor={compact ? 'drawer-chat-input' : 'page-chat-input'} className="sr-only">
          Ask a question about AI in Indian healthcare
        </label>
        <input
          id={compact ? 'drawer-chat-input' : 'page-chat-input'}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          placeholder="Ask about AI diagnostics, ABDM, eSanjeevani, or ethics..."
          className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-white dark:bg-[#0D1D33] text-[#0A192F] dark:text-white placeholder-[#64748B] dark:placeholder-slate-400 border border-[#DCE5EE] dark:border-[#1E3554] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
        />
        <button
          type="submit"
          disabled={loading || input.trim().length === 0}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
}
