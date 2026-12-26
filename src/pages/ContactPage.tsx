import { Clock, MapPin, MessageSquare, Phone } from 'lucide-react';
import { buildQuickServiceSmsHref, businessConfig } from '../config/business';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AtlantaCoverageMap } from '../components/AtlantaCoverageMap';
import { QuoteFormCard } from '../components/QuoteFormCard';

export function ContactPage() {
  return (
    <Layout currentPath="/contact">
      <SeoHead
        title={businessConfig.contactPage.seoTitle}
        description={businessConfig.contactPage.metaDescription}
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      {/* Header Band */}
      <section className="bg-brand-primary border-b-[3px] border-ink py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs
            onDark
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contact' },
            ]}
          />
          <h1 className="hero-headline text-3xl sm:text-5xl leading-tight">
            {businessConfig.contactPage.headline}
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg font-bold text-white">
            {businessConfig.contactPage.intro}
          </p>
        </div>
      </section>

      <section className="bg-canvas-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          {/* Contact Details Cards (No email per brief) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="nb-card rounded-2xl bg-accent-yellow p-5">
              <Phone className="h-6 w-6 text-ink" aria-hidden="true" />
              <h2 className="mt-2 font-display text-lg text-ink">Call or Text</h2>
              <a
                href={businessConfig.telHref}
                className="mt-1 block font-display text-xl text-brand-dark hover:underline tabular-nums"
              >
                {businessConfig.phoneDisplay}
              </a>
              <a
                href={buildQuickServiceSmsHref()}
                className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-ink underline underline-offset-2"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open SMS app now</span>
              </a>
            </div>

            <div className="nb-card rounded-2xl bg-white p-5">
              <Clock className="h-6 w-6 text-brand-dark" aria-hidden="true" />
              <h2 className="mt-2 font-display text-lg text-ink">Opening Hours</h2>
              <p className="mt-1 text-base font-extrabold text-ink">
                {businessConfig.hoursLabel}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-ink/75">
                {businessConfig.hoursDetail}
              </p>
            </div>

            <div className="nb-card rounded-2xl bg-white p-5">
              <MapPin className="h-6 w-6 text-[#15803D]" aria-hidden="true" />
              <h2 className="mt-2 font-display text-lg text-ink">Dispatch Area</h2>
              <p className="mt-1 text-base font-extrabold text-ink">
                {businessConfig.locationLabel}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-ink/75">
                {businessConfig.dispatchBaseLabel}
              </p>
            </div>
          </div>

          {/* Quote Form */}
          <QuoteFormCard compactHeader />

          {/* Guidance Copy (300+ words total page content) */}
          <article className="nb-card mx-auto max-w-4xl rounded-3xl bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl text-ink">
              {businessConfig.contactPage.guidanceTitle}
            </h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-ink/90">
              {businessConfig.contactPage.guidanceParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>

          {/* Interactive Atlanta Coverage Map (loads on click) */}
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-5 text-center font-display text-2xl sm:text-3xl uppercase text-ink">
              ATLANTA COVERAGE MAP
            </h2>
            <AtlantaCoverageMap activeZone={businessConfig.areaZones[0]} />
          </div>
        </div>
      </section>
    </Layout>
  );
}
