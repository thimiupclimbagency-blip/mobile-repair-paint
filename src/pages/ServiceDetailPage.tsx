import { ArrowRight, Check, MessageSquare, Phone } from 'lucide-react';
import {
  buildQuickServiceSmsHref,
  businessConfig,
  getServiceBySlug,
  type ServiceConfig,
} from '../config/business';
import { navigateTo } from '../lib/router';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceArtwork } from '../components/ServiceArtwork';
import { FaqAccordion } from '../components/FaqAccordion';

interface ServiceDetailPageProps {
  service: ServiceConfig;
}

export function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const relatedServices = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceConfig => Boolean(s));

  const path = `/services/${service.slug}`;

  return (
    <Layout currentPath={path}>
      <SeoHead
        title={service.seoTitle}
        description={service.metaDescription}
        path={path}
        serviceName={`${service.name} in ${businessConfig.city}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.name, path },
        ]}
        faqItems={service.serviceFaq}
      />

      {/* Hero Band */}
      <section className="bg-brand-primary border-b-[3px] border-ink py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs
            onDark
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="hero-headline text-3xl sm:text-5xl leading-tight">
                {service.name.toUpperCase()} IN {businessConfig.city.toUpperCase()}
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg font-bold leading-snug text-white">
                {service.heroIntro}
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
                  href={buildQuickServiceSmsHref(service.name)}
                  className="nb-btn inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm sm:text-base font-extrabold text-ink hover:bg-canvas-cream"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Text for {service.shortName} Quote</span>
                </a>
              </div>
              <p className="mt-3 text-xs sm:text-sm font-bold text-white/90">
                {businessConfig.hoursLabel} · Serving {businessConfig.serviceAreaHeadline} · No tow truck needed
              </p>
            </div>

            <div className="md:col-span-4 flex justify-center">
              <div className="nb-card flex h-44 w-full max-w-[260px] sm:h-52 items-center justify-center rounded-3xl bg-white p-5">
                <ServiceArtwork service={service} lazy={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Helpful Content (320+ words) */}
      <section className="bg-canvas-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Article Column */}
            <div className="lg:col-span-8 space-y-8">
              <article className="nb-card rounded-3xl bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl sm:text-3xl text-ink leading-snug">
                  {service.problemTitle}
                </h2>
                <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-ink/90">
                  {service.problemParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </article>

              <div className="nb-card rounded-3xl bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl text-ink">
                  {service.symptomsTitle}
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.symptoms.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-2.5 rounded-xl border-2 border-ink/15 bg-canvas-cream px-3.5 py-2.5 text-sm font-semibold text-ink"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="nb-card rounded-3xl bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl text-ink">
                  {service.howWeFixTitle}
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.howWeFixSteps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border-[2.5px] border-ink bg-canvas-cream-soft p-4"
                    >
                      <span className="nb-badge-shadow inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent-yellow font-display text-sm text-ink tabular-nums">
                        {idx + 1}
                      </span>
                      <h3 className="mt-2.5 font-display text-base text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/85">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="nb-card rounded-3xl bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl text-ink">
                  {service.expectationsTitle}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.expectations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base font-semibold text-ink/90">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service-Specific FAQ */}
              <div className="pt-2">
                <FaqAccordion
                  title={`${service.shortName.toUpperCase()} QUESTIONS`}
                  items={service.serviceFaq}
                />
              </div>
            </div>

            {/* Right Sticky Action Card */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="nb-card-lg rounded-3xl bg-accent-yellow p-6 lg:sticky lg:top-6">
                <h2 className="font-display text-xl text-ink">
                  Need {service.shortName} help in {businessConfig.city}?
                </h2>
                <p className="mt-2 text-sm font-bold text-ink/85">
                  Call our 24/7 dispatch line or send a free SMS quote with your car year, make, and model.
                </p>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={businessConfig.telHref}
                    className="nb-btn flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-extrabold text-white hover:bg-charcoal tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call {businessConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildQuickServiceSmsHref(service.name)}
                    className="nb-btn flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-extrabold text-ink hover:bg-canvas-cream"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send SMS Quote</span>
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/contact');
                    }}
                    className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-extrabold text-ink underline underline-offset-4 hover:text-brand-dark"
                  >
                    <span>Visit Contact & Quote Form</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* 3 Related Services */}
          <div className="mt-14 border-t-[3px] border-ink pt-10">
            <h2 className="font-display text-2xl sm:text-3xl uppercase text-ink text-center">
              RELATED SERVICES
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedServices.map((rel) => (
                <article
                  key={rel.slug}
                  className="nb-card flex flex-col justify-between rounded-2xl bg-white p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl bg-white p-1">
                      <ServiceArtwork service={rel} />
                    </div>
                    <div>
                      <h3 className="font-display text-base text-ink leading-snug">
                        {rel.name}
                      </h3>
                      <p className="mt-1 text-xs text-ink/75">{rel.cardSummary}</p>
                    </div>
                  </div>
                  <a
                    href={`/services/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/services/${rel.slug}`);
                    }}
                    className="nb-btn mt-4 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-accent-yellow px-3 text-xs font-extrabold text-ink hover:bg-accent-yellow-hover"
                  >
                    <span>View {rel.shortName} Service</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
