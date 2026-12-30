import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Globe, Mail, Share2 } from 'lucide-react';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        setFeedback({ type: 'error', text: data.error || 'Subscription failed. Please try again.' });
        return;
      }
      setFeedback({
        type: 'success',
        text: data.message || 'Subscribed to monthly healthcare AI briefings.',
      });
      setEmail('');
    } catch {
      setFeedback({ type: 'error', text: 'Network error. Please try again shortly.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0A192F] dark:bg-[#050D18] text-slate-300 border-t border-[#1E3554]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-xl font-bold text-white tracking-tight">
              AI India Healthcare Hub
            </h2>
            <p className="mt-2 text-sm text-[#2DD4BF] font-medium">
              Intelligent Healthcare. Inclusive India. Better Tomorrow.
            </p>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              An independent educational platform exploring how Artificial Intelligence, digital public
              infrastructure, startups, and medical research are strengthening healthcare access across India.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://indiaai.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IndiaAI Portal"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#2DD4BF] transition-colors"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                aria-label="Contact AI India Healthcare Hub"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#2DD4BF] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="https://abdm.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ayushman Bharat Digital Mission Portal"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#2DD4BF] transition-colors"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'solutions' as PageId, label: 'AI Solutions' },
                { id: 'rural' as PageId, label: 'Rural Healthcare' },
                { id: 'initiatives' as PageId, label: 'Govt. Initiatives' },
                { id: 'startups' as PageId, label: 'Indian Startups' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Ecosystem</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'research' as PageId, label: 'Research & Innovation' },
                { id: 'news' as PageId, label: 'Healthcare AI News' },
                { id: 'assistant' as PageId, label: 'AI Chatbot' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'contact' as PageId, label: 'Contact Us' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-white mb-2">Monthly Briefing</h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Receive curated summaries of verified Indian digital health milestones, research papers, and public policy updates.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organization.in"
                autoComplete="email"
                className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 bg-white/5 border border-white/15 rounded-md focus:outline-none focus:border-[#2DD4BF] focus:ring-1 focus:ring-[#2DD4BF]"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#07111F] bg-[#2DD4BF] hover:bg-[#14B8A6] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {submitting ? 'Joining...' : 'Subscribe'}
                {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>
            </form>
            {feedback && (
              <p
                role="status"
                className={`mt-2.5 flex items-start gap-2 text-xs leading-relaxed ${
                  feedback.type === 'success' ? 'text-[#2DD4BF]' : 'text-amber-300'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
              </p>
            )}
          </div>
        </div>

        {/* Disclaimers & Copyright */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-slate-400 leading-relaxed">
          <p className="max-w-3xl">
            <strong className="text-slate-200 font-semibold">Disclaimer:</strong> AI India Healthcare Hub is an independent educational resource and is not affiliated with or endorsed by the Government of India. Content and the AI assistant do not constitute medical advice, diagnosis, or emergency guidance. For medical emergencies in India, call <span className="text-white font-semibold tabular-nums">108</span> or <span className="text-white font-semibold tabular-nums">112</span>.
          </p>
          <p className="whitespace-nowrap shrink-0 text-slate-500">
            © {new Date().getFullYear()} AI India Healthcare Hub
          </p>
        </div>
      </div>
    </footer>
  );
}
