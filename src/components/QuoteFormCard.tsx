import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MessageSquare, Phone, Wrench } from 'lucide-react';
import {
  buildQuoteSmsMessage,
  buildSmsHref,
  businessConfig,
  type QuotePayload,
} from '../config/business';
import { navigateTo } from '../lib/router';

const STORAGE_KEY_QUOTES = 'mbmm_recent_quotes_v1';
export const STORAGE_KEY_LAST_QUOTE = 'mbmm_last_quote_v1';

const WHEN_OPTIONS = ['ASAP', 'TODAY', 'THIS WEEK', 'LATER'] as const;

interface SavedQuote extends QuotePayload {
  createdAt: string;
  smsHref: string;
}

function loadSavedQuotes(): SavedQuote[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_QUOTES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

interface QuoteFormCardProps {
  preselectedService?: string;
  prefilledZip?: string;
  compactHeader?: boolean;
}

export function QuoteFormCard({
  preselectedService = '',
  prefilledZip = '',
  compactHeader = false,
}: QuoteFormCardProps) {
  const [selectedService, setSelectedService] = useState<string>(preselectedService);
  const [when, setWhen] = useState<string>('ASAP');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zipOrArea, setZipOrArea] = useState(prefilledZip);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>([]);

  useEffect(() => {
    setSavedQuotes(loadSavedQuotes());
  }, []);

  useEffect(() => {
    if (preselectedService) setSelectedService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledZip) setZipOrArea(prefilledZip);
  }, [prefilledZip]);

  const isOther = selectedService === 'other';
  const serviceLabel = isOther
    ? 'Other / Not listed'
    : businessConfig.services.find((s) => s.slug === selectedService)?.name || 'General Mechanic Help';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanArea = zipOrArea.trim();

    if (!cleanName) {
      setError('Please enter your name so we know who to ask for.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid callback phone number.');
      return;
    }
    setError(null);

    const refId = `MB-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload: QuotePayload = {
      refId,
      name: cleanName,
      phone: cleanPhone,
      zipOrArea: cleanArea,
      serviceName: serviceLabel,
      when,
      notes: notes.trim(),
    };
    const smsHref = buildSmsHref(buildQuoteSmsMessage(payload));
    const entry: SavedQuote = {
      ...payload,
      smsHref,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };

    const nextQuotes = [entry, ...savedQuotes].slice(0, 5);
    setSavedQuotes(nextQuotes);
    try {
      window.localStorage.setItem(STORAGE_KEY_QUOTES, JSON.stringify(nextQuotes));
      window.sessionStorage.setItem(STORAGE_KEY_LAST_QUOTE, JSON.stringify(entry));
    } catch {
      // Storage unavailable; continue safely
    }

    // Trigger SMS app cleanly via temporary anchor (no window.open / alert)
    const link = document.createElement('a');
    link.href = smsHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    navigateTo('/thank-you');
  };

  return (
    <div id="quote" className="scroll-mt-6">
      <div className="nb-card-lg mx-auto max-w-2xl rounded-3xl bg-brand-primary p-5 sm:p-8">
        <div className="text-center">
          <h2 className={`yellow-comic-heading leading-tight ${compactHeader ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}>
            GET A FREE SMS QUOTE
          </h2>
          <p className="mt-2 text-sm sm:text-base font-bold text-white">
            {isOther
              ? 'Selected: Other / Not listed · Describe the issue and we will text back'
              : `Selected: ${serviceLabel} · Opens a ready-to-send text to ${businessConfig.phoneDisplay}`}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* 1. Optional Service Selector */}
          <div>
            <p className="mb-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white">
              1. Choose Service (optional)
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {businessConfig.services.map((service) => {
                const active = selectedService === service.slug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setSelectedService(active ? '' : service.slug)}
                    className={`nb-btn h-11 rounded-xl px-2 text-xs font-extrabold leading-tight ${
                      active
                        ? 'bg-accent-yellow text-ink'
                        : 'bg-white text-ink hover:bg-canvas-cream'
                    }`}
                  >
                    {service.shortName}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setSelectedService(isOther ? '' : 'other')}
              className={`nb-btn mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl px-3 text-xs sm:text-sm font-extrabold ${
                isOther
                  ? 'bg-accent-yellow text-ink'
                  : 'bg-white text-ink hover:bg-canvas-cream'
              }`}
            >
              <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Not sure / Other — Something not listed</span>
            </button>
          </div>

          {/* 2. Select When */}
          <div>
            <p className="mb-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white">
              2. Select When
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {WHEN_OPTIONS.map((option) => {
                const active = when === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setWhen(option)}
                    className={`nb-btn h-11 rounded-xl text-xs font-extrabold uppercase tracking-wide ${
                      active
                        ? 'bg-accent-yellow text-ink'
                        : 'bg-white text-ink hover:bg-canvas-cream'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Your Details */}
          <div>
            <p className="mb-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white">
              3. Your Details
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  autoComplete="name"
                  className="h-12 w-full rounded-xl border-[2.5px] border-ink bg-white px-3.5 text-sm font-semibold text-ink placeholder:text-ink/50 focus:outline-3 focus:outline-accent-yellow"
                />
              </label>
              <label className="block">
                <span className="sr-only">Phone Number</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Callback Phone *"
                  autoComplete="tel"
                  className="h-12 w-full rounded-xl border-[2.5px] border-ink bg-white px-3.5 text-sm font-semibold text-ink tabular-nums placeholder:text-ink/50 focus:outline-3 focus:outline-accent-yellow"
                />
              </label>
            </div>

            <label className="mt-3 block">
              <span className="sr-only">Atlanta ZIP or Neighborhood (optional)</span>
              <input
                type="text"
                value={zipOrArea}
                onChange={(e) => setZipOrArea(e.target.value)}
                placeholder="Atlanta ZIP or Area (optional, e.g. Midtown / 30309)"
                autoComplete="postal-code"
                className="h-12 w-full rounded-xl border-[2.5px] border-ink bg-white px-3.5 text-sm font-semibold text-ink placeholder:text-ink/50 focus:outline-3 focus:outline-accent-yellow"
              />
            </label>

            <label className="mt-3 block">
              <span className="sr-only">Vehicle and Issue Details</span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isOther
                    ? 'Describe what your car is doing (year, make, model)'
                    : 'Car year, make, model, and quick issue note (optional)'
                }
                className="w-full rounded-xl border-[2.5px] border-ink bg-white p-3.5 text-sm font-semibold text-ink placeholder:text-ink/50 focus:outline-3 focus:outline-accent-yellow"
              />
            </label>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border-[2.5px] border-ink bg-accent-yellow px-4 py-2.5 text-sm font-extrabold text-ink"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="nb-btn flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-accent-yellow px-5 text-sm sm:text-base font-extrabold text-ink hover:bg-accent-yellow-hover"
          >
            <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              {isOther ? 'Send SMS Quote · Other Issue' : 'Send SMS Quote Request'}
            </span>
          </button>

          <p className="text-center text-xs font-semibold text-white/95">
            Clicking above opens your phone text app pre-filled to{' '}
            <a href={businessConfig.telHref} className="underline font-bold tabular-nums">
              {businessConfig.phoneDisplay}
            </a>
            . Saved locally in your browser only.
          </p>
        </form>
      </div>

      {/* Recent Quote Requests stored locally */}
      {savedQuotes.length > 0 && (
        <div className="nb-card mx-auto mt-6 max-w-2xl rounded-2xl bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm sm:text-base text-ink flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>Your Recent Quote Requests</span>
            </h3>
            <span className="text-[11px] font-bold text-ink/60">Stored in this browser</span>
          </div>
          <ul className="mt-3 divide-y-2 divide-ink/10">
            {savedQuotes.map((q) => (
              <li key={q.refId} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs sm:text-sm">
                <div>
                  <span className="font-extrabold text-ink">{q.serviceName}</span>
                  {q.zipOrArea && (
                    <>
                      <span className="mx-1.5 text-ink/40">·</span>
                      <span className="font-semibold text-ink/80">{q.zipOrArea}</span>
                    </>
                  )}
                  <span className="mx-1.5 text-ink/40">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-ink/70 tabular-nums">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {q.refId} ({q.createdAt})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={q.smsHref}
                    className="font-extrabold text-brand-dark underline underline-offset-2 hover:text-ink"
                  >
                    Re-open SMS
                  </a>
                  <a
                    href={businessConfig.telHref}
                    aria-label="Call Mini Boss"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 border-ink bg-accent-yellow text-ink"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
