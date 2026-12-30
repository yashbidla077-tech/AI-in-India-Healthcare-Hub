import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, PhoneCall, Send } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  organization: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ id: string; message: string } | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please include a message of at least 15 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setConfirmation(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          organization: form.organization.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const data = (await response.json()) as {
        id?: string;
        message?: string;
        error?: string;
      };
      if (!response.ok) {
        setServerError(data.error || 'Could not submit your inquiry. Please check your entries.');
        return;
      }
      setConfirmation({
        id: data.id || 'submitted',
        message: data.message || 'Thank you for reaching out. Your inquiry has been recorded.',
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setServerError('Network error while sending your message. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A192F] text-[#0A192F] dark:text-white placeholder-[#64748B] dark:placeholder-slate-500 border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#0D9488] ${
      hasError
        ? 'border-rose-500 dark:border-rose-400'
        : 'border-[#DCE5EE] dark:border-[#1E3554] focus:border-[#0D9488]'
    }`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left info column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
              Contact Us
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A192F] dark:text-white tracking-tight">
              Connect With AI India Healthcare Hub
            </h1>
            <p className="mt-4 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              Submit feedback, suggest verified Indian healthcare AI startups or research papers,
              or reach out regarding academic collaborations and educational initiatives.
            </p>
          </div>

          <div className="divide-y divide-[#DCE5EE] dark:divide-[#1E3554] border-y border-[#DCE5EE] dark:border-[#1E3554]">
            <div className="py-4 flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#0A192F] dark:text-white">
                  Inquiry Channel
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">
                  Validated submissions are recorded securely via our server endpoint (<code className="font-mono text-xs">POST /api/contact</code>).
                </p>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#0A192F] dark:text-white">Focus Region</p>
                <p className="text-sm text-[#475569] dark:text-slate-300">
                  Pan-India digital health, rural telemedicine, and medical AI ecosystem.
                </p>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <PhoneCall className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#0A192F] dark:text-white">
                  Medical Emergencies (India)
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">
                  Do not use this form for urgent medical care. Call{' '}
                  <strong className="font-semibold text-[#0A192F] dark:text-white tabular-nums">
                    108
                  </strong>{' '}
                  or{' '}
                  <strong className="font-semibold text-[#0A192F] dark:text-white tabular-nums">
                    112
                  </strong>{' '}
                  for emergency services.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form column */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#0A192F] dark:text-white mb-6">
            Send a Message
          </h2>

          {confirmation && (
            <div
              role="status"
              className="mb-6 p-4 rounded-lg bg-[#0D9488]/10 border border-[#0D9488]/30 flex items-start gap-3"
            >
              <CheckCircle2
                className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm">
                <p className="font-semibold text-[#0A192F] dark:text-white">
                  {confirmation.message}
                </p>
                <p className="mt-1 text-xs text-[#475569] dark:text-slate-300 font-mono tabular-nums">
                  Reference ID: {confirmation.id}
                </p>
              </div>
            </div>
          )}

          {serverError && (
            <div
              role="alert"
              className="mb-6 p-4 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-sm text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#0A192F] dark:text-slate-100 mb-1.5"
                >
                  Name <span className="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Dr. Ananya Rao"
                  aria-invalid={Boolean(errors.name)}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#0A192F] dark:text-slate-100 mb-1.5"
                >
                  Email <span className="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="ananya@hospital.org.in"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-organization"
                  className="block text-sm font-medium text-[#0A192F] dark:text-slate-100 mb-1.5"
                >
                  Organization
                </label>
                <input
                  id="contact-organization"
                  type="text"
                  value={form.organization}
                  onChange={(e) => updateField('organization', e.target.value)}
                  placeholder="Hospital, University, or Startup"
                  className={inputClass()}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#0A192F] dark:text-slate-100 mb-1.5"
                >
                  Subject <span className="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="Research collaboration / Data correction"
                  aria-invalid={Boolean(errors.subject)}
                  className={inputClass(Boolean(errors.subject))}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.subject}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[#0A192F] dark:text-slate-100 mb-1.5"
              >
                Message <span className="text-rose-600 dark:text-rose-400">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Share details about your question, dataset correction, or collaboration idea..."
                aria-invalid={Boolean(errors.message)}
                className={inputClass(Boolean(errors.message))}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Required fields are marked with *.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#0F766E] dark:bg-[#0D9488] dark:hover:bg-[#14B8A6] dark:text-[#07111F] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {submitting ? 'Submitting...' : 'Submit Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
