import { ArrowRight, Clock, MessageSquare, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { buildQuickServiceSmsHref, businessConfig } from '../config/business';
import { navigateTo } from '../lib/router';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function AboutPage() {
  return (
    <Layout currentPath="/about">
      <SeoHead
        title={businessConfig.aboutPage.seoTitle}
        description={businessConfig.aboutPage.metaDescription}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      {/* Header Band */}
      <section className="bg-brand-primary border-b-[3px] border-ink py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs
            onDark
            items={[
              { label: 'Home', href: '/' },
              { label: 'About' },
            ]}
          />
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="hero-headline text-3xl sm:text-5xl leading-tight">
                {businessConfig.aboutPage.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg font-bold text-white">
                {businessConfig.aboutPage.intro}
              </p>
            </div>
            <div className="md:col-span-4 flex justify-center">
              <img
                src={businessConfig.images.mascot}
                alt={businessConfig.images.mascotAlt}
                width={220}
                height={275}
                loading="eager"
                referrerPolicy="no-referrer"
                className="h-auto w-44 sm:w-52 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Content */}
      <section className="bg-canvas-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Quick Proof Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-10">
            <div className="nb-card rounded-2xl bg-accent-yellow p-5">
              <Clock className="h-6 w-6 text-ink" aria-hidden="true" />
              <h2 className="mt-2 font-display text-lg text-ink">
                {businessConfig.hoursLabel}
              </h2>
              <p className="mt-1 text-sm font-bold text-ink/80">
                {businessConfig.hoursDetail}
              </p>
            </div>
            <div className="nb-card rounded-2xl bg-white p-5">
              <Wrench className="h-6 w-6 text-brand-dark" aria-hidden="true" />
              <h2 className="mt-2 font-display text-lg text-ink">
                8 Core Services
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink/80">
                Brakes, batteries, starters, oil changes, diagnostics, A/C, suspension, and roadside help.
              </p>
            </div>
            <div className="nb-card rounded-2xl bg-white p-5">
              <ShieldCheck className="h-6 w-6 text-[#15803D]" aria-hidden="true" />
              <h2 className="mt-2 font-display text-lg text-ink">
                Upfront Text Quotes
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink/80">
                Clear plain-English quote before any repair begins. No hidden tow bill.
              </p>
            </div>
          </div>

          {/* Original 300+ word sections */}
          <div className="space-y-6 max-w-4xl">
            {businessConfig.aboutPage.sections.map((section) => (
              <article key={section.title} className="nb-card rounded-3xl bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl sm:text-3xl text-ink">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-4 text-sm sm:text-base leading-relaxed text-ink/90">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={businessConfig.telHref}
              className="nb-btn inline-flex h-12 items-center gap-2 rounded-xl bg-accent-yellow px-6 text-sm sm:text-base font-extrabold text-ink hover:bg-accent-yellow-hover"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Call {businessConfig.phoneDisplay}</span>
            </a>
            <a
              href={buildQuickServiceSmsHref()}
              className="nb-btn inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm sm:text-base font-extrabold text-ink hover:bg-canvas-cream"
            >
              <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Send Quick SMS Quote</span>
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/services');
              }}
              className="nb-btn inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm sm:text-base font-extrabold text-white hover:bg-charcoal"
            >
              <span>See All Services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
