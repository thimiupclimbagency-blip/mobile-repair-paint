import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, MessageSquare, Phone } from 'lucide-react';
import { buildQuickServiceSmsHref, businessConfig } from '../config/business';
import { navigateTo } from '../lib/router';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { STORAGE_KEY_LAST_QUOTE } from '../components/QuoteFormCard';

interface LastQuote {
  refId: string;
  serviceName: string;
  zipOrArea: string;
  when: string;
  smsHref: string;
}

export function ThankYouPage() {
  const [lastQuote, setLastQuote] = useState<LastQuote | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY_LAST_QUOTE);
      if (raw) {
        setLastQuote(JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const smsLink = lastQuote?.smsHref || buildQuickServiceSmsHref();

  return (
    <Layout currentPath="/thank-you" hidePreFooter>
      <SeoHead
        title={businessConfig.thankYouPage.seoTitle}
        description={businessConfig.thankYouPage.metaDescription}
        path="/thank-you"
        noindex
      />

      <section className="bg-canvas-cream py-14 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <div className="nb-card-lg rounded-3xl bg-white p-6 sm:p-10">
            <span className="nb-badge-shadow mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-yellow">
              <CheckCircle2 className="h-9 w-9 text-[#15803D]" aria-hidden="true" />
            </span>

            <h1 className="mt-5 font-display text-2xl sm:text-4xl uppercase text-ink leading-tight">
              {businessConfig.thankYouPage.headline}
            </h1>

            <p className="mt-3 text-sm sm:text-base font-semibold leading-relaxed text-ink/85">
              Your quote details are pre-filled as a text message to{' '}
              <span className="font-extrabold text-brand-dark tabular-nums">
                {businessConfig.phoneDisplay}
              </span>
              . If your text app did not open automatically, tap the button below to send it.
            </p>

            {lastQuote && (
              <div className="mt-6 rounded-2xl border-[2.5px] border-ink bg-canvas-cream p-4 text-left text-sm">
                <p className="font-display text-xs uppercase tracking-wide text-brand-dark">
                  Reference ID: <span className="tabular-nums">{lastQuote.refId}</span>
                </p>
                <p className="mt-1 font-bold text-ink">
                  Service: <span className="font-semibold">{lastQuote.serviceName}</span>
                </p>
                {lastQuote.zipOrArea && (
                  <p className="font-bold text-ink">
                    Area / ZIP: <span className="font-semibold">{lastQuote.zipOrArea}</span>
                  </p>
                )}
                <p className="font-bold text-ink">
                  Timing: <span className="font-semibold">{lastQuote.when}</span>
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={smsLink}
                className="nb-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent-yellow px-6 text-sm sm:text-base font-extrabold text-ink hover:bg-accent-yellow-hover"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open Text Message</span>
              </a>
              <a
                href={businessConfig.telHref}
                className="nb-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm sm:text-base font-extrabold text-white hover:bg-charcoal"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Now (24/7)</span>
              </a>
            </div>

            <div className="mt-7 border-t-2 border-ink/10 pt-5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-dark hover:underline underline-offset-4"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to {businessConfig.shortWordmark} Home</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
