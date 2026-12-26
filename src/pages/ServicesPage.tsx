import { ArrowRight, MessageSquare, Phone } from 'lucide-react';
import { buildQuickServiceSmsHref, businessConfig } from '../config/business';
import { navigateTo } from '../lib/router';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceArtwork } from '../components/ServiceArtwork';

export function ServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services' },
  ];

  return (
    <Layout currentPath="/services">
      <SeoHead
        title={businessConfig.servicesPage.seoTitle}
        description={businessConfig.servicesPage.metaDescription}
        path="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      {/* Page Header Band */}
      <section className="bg-brand-primary border-b-[3px] border-ink py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} onDark />
          <h1 className="hero-headline text-3xl sm:text-5xl leading-tight max-w-3xl">
            {businessConfig.servicesPage.headline}
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg font-bold text-white">
            {businessConfig.servicesPage.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={businessConfig.telHref}
              className="nb-btn inline-flex h-12 items-center gap-2 rounded-xl bg-accent-yellow px-5 text-sm sm:text-base font-extrabold text-ink hover:bg-accent-yellow-hover"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Call {businessConfig.phoneDisplay}</span>
            </a>
            <a
              href={buildQuickServiceSmsHref()}
              className="nb-btn inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm sm:text-base font-extrabold text-ink hover:bg-canvas-cream"
            >
              <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Text for Free Quote</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-canvas-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessConfig.services.map((service) => (
              <article
                key={service.slug}
                className="nb-card flex flex-col justify-between rounded-2xl bg-white p-5"
              >
                <div>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/services/${service.slug}`);
                    }}
                    className="flex h-28 w-full items-center justify-center rounded-xl bg-white p-2"
                  >
                    <ServiceArtwork service={service} />
                  </a>
                  <h2 className="mt-3 font-display text-lg text-ink leading-snug">
                    {service.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {service.cardSummary}
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/services/${service.slug}`);
                    }}
                    className="nb-btn flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-accent-yellow px-3 text-xs sm:text-sm font-extrabold text-ink hover:bg-accent-yellow-hover"
                  >
                    <span>Read {service.shortName} Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={buildQuickServiceSmsHref(service.name)}
                    className="text-center text-xs font-extrabold text-brand-dark underline-offset-2 hover:underline"
                  >
                    Text for {service.shortName} quote
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Original helpful overview prose (300+ words total on page) */}
          <div className="nb-card mt-12 rounded-3xl bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl text-ink">
              How mobile car repair works around {businessConfig.city}
            </h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-ink/90 max-w-3xl">
              {businessConfig.servicesPage.overviewParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/contact');
                }}
                className="nb-btn inline-flex h-11 items-center gap-2 rounded-xl bg-accent-yellow px-5 text-sm font-extrabold text-ink hover:bg-accent-yellow-hover"
              >
                <span>Open Quote Form</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/about');
                }}
                className="nb-btn inline-flex h-11 items-center rounded-xl bg-canvas-cream px-5 text-sm font-extrabold text-ink hover:bg-white"
              >
                About {businessConfig.shortWordmark}
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
