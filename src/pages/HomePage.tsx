import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  MapPin,
  MessageSquare,
  Phone,
  Wrench,
  X,
} from 'lucide-react';
import {
  buildQuickServiceSmsHref,
  businessConfig,
  checkAtlantaCoverage,
  type AreaZone,
} from '../config/business';
import { navigateTo } from '../lib/router';
import { Layout, Navbar } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { ServiceArtwork } from '../components/ServiceArtwork';
import { ReviewsSection } from '../components/ReviewsSection';
import { AtlantaCoverageMap } from '../components/AtlantaCoverageMap';
import { QuoteFormCard } from '../components/QuoteFormCard';
import { FaqAccordion } from '../components/FaqAccordion';

export function HomePage() {
  const [zipInput, setZipInput] = useState('');
  const [zipFeedback, setZipFeedback] = useState<{
    status: 'matched' | 'regional' | 'outside' | 'empty';
    message: string;
  } | null>(null);
  const [activeZone, setActiveZone] = useState<AreaZone>(businessConfig.areaZones[0]);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [prefilledZip, setPrefilledZip] = useState('');
  const [preselectedService, setPreselectedService] = useState('');

  const featuredZones = businessConfig.areaZones.filter((z) => z.featuredInHero);
  const extraZonesCount = Math.max(0, businessConfig.staticAreasServed.length - featuredZones.length);

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkAtlantaCoverage(zipInput);
    setZipFeedback({ status: res.status, message: res.message });
    if (res.zone) {
      setActiveZone(res.zone);
      setPrefilledZip(`${res.zone.name} (${res.cleaned})`);
      setShouldLoadMap(true);
    } else if (/^\d{5}$/.test(res.cleaned)) {
      setPrefilledZip(res.cleaned);
    }
  };

  const handleZoneChipClick = (zone: AreaZone) => {
    setZipInput(zone.zip);
    setActiveZone(zone);
    setPrefilledZip(`${zone.name} (${zone.zip})`);
    setShouldLoadMap(true);
    setZipFeedback({
      status: 'matched',
      message: `Yes! We cover ${zone.name} (${zone.zip}). Typical ETA: ${zone.eta}.`,
    });
  };

  const jumpToQuote = (serviceSlug?: string) => {
    if (serviceSlug) setPreselectedService(serviceSlug);
    navigateTo('/#quote');
  };

  return (
    <Layout currentPath="/" hideNavbarInLayout>
      <SeoHead
        title={businessConfig.homeSeo.title}
        description={businessConfig.homeSeo.description}
        path="/"
        faqItems={businessConfig.faq}
      />

      {/* HERO SECTION */}
      <section id="top" className="bg-brand-primary border-b-[3px] border-ink">
        <div className="relative overflow-hidden">
          <Navbar currentPath="/" insideHero />

          <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:pb-10 lg:pt-6">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              {/* Left Column */}
              <div className="sm:col-span-7 relative z-10">
                <h1
                  className="hero-headline whitespace-nowrap leading-[1.05]"
                  style={{ fontSize: 'clamp(1.22rem, 3.65vw, 3.2rem)' }}
                >
                  {businessConfig.hero.headline}
                </h1>

                <p className="mt-3 max-w-xl text-sm sm:text-base lg:text-lg font-bold leading-snug text-white">
                  {businessConfig.hero.subcopy}
                </p>

                {/* FIRST — White Emergency Quick-Call Card */}
                <div className="nb-card mt-5 max-w-xl rounded-2xl bg-white px-3.5 py-3 sm:px-4 sm:py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs font-bold text-ink/75">
                        {businessConfig.hero.emergencyPrompt}
                      </p>
                      <a
                        href={businessConfig.telHref}
                        className="font-display text-lg sm:text-xl text-brand-dark hover:underline tabular-nums whitespace-nowrap"
                      >
                        {businessConfig.phoneDisplay}
                      </a>
                    </div>
                    <a
                      href={businessConfig.telHref}
                      className="nb-btn inline-flex h-11 items-center gap-1.5 rounded-xl bg-accent-yellow px-4 text-sm font-extrabold text-ink hover:bg-accent-yellow-hover whitespace-nowrap shrink-0"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>

                {/* SECOND — Yellow ZIP Coverage Card */}
                <form
                  onSubmit={handleZipCheck}
                  className="nb-card mt-3.5 max-w-xl rounded-2xl bg-accent-yellow p-3.5 sm:p-4"
                >
                  <label
                    htmlFor="hero-zip-input"
                    className="block text-xs sm:text-sm font-extrabold text-ink mb-2"
                  >
                    {businessConfig.hero.zipTitle}
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="hero-zip-input"
                      type="text"
                      inputMode="numeric"
                      value={zipInput}
                      onChange={(e) => setZipInput(e.target.value)}
                      placeholder={businessConfig.hero.zipPlaceholder}
                      className="h-12 sm:h-[52px] w-full sm:flex-1 rounded-xl border-[2.5px] border-ink bg-white px-3.5 text-sm sm:text-base font-bold text-ink tabular-nums placeholder:text-ink/50 focus:outline-3 focus:outline-ink"
                    />
                    <button
                      type="submit"
                      className="nb-btn h-12 sm:h-[52px] w-full sm:w-auto rounded-xl bg-ink px-5 text-sm sm:text-base font-extrabold text-white hover:bg-charcoal whitespace-nowrap shrink-0"
                    >
                      {businessConfig.hero.zipButtonLabel}
                    </button>
                  </div>

                  {zipFeedback && (
                    <div
                      role="status"
                      className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-ink bg-white px-3 py-2 text-xs sm:text-sm font-bold text-ink"
                    >
                      <span>{zipFeedback.message}</span>
                      <button
                        type="button"
                        onClick={() => jumpToQuote()}
                        className="inline-flex items-center gap-1 font-extrabold text-brand-dark underline underline-offset-2 whitespace-nowrap"
                      >
                        <span>Text Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </form>

                {/* Compact single-line trust strip */}
                <div className="mt-3 flex flex-nowrap items-center gap-x-2 overflow-x-auto no-scrollbar whitespace-nowrap text-[11px] sm:text-xs font-extrabold text-white">
                  {businessConfig.hero.trustItems.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true" className="text-accent-yellow">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                {/* Clickable Serving: neighborhood chips */}
                <div className="mt-3 max-w-xl border-t-2 border-white/25 pt-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-white mr-1">
                      <MapPin className="h-3.5 w-3.5 text-accent-yellow shrink-0" aria-hidden="true" />
                      <span>Serving:</span>
                    </span>
                    {featuredZones.map((zone) => {
                      const active = activeZone.id === zone.id && zipFeedback !== null;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() => handleZoneChipClick(zone)}
                          className={`rounded-lg border-2 border-ink px-2 py-0.5 text-[11px] font-extrabold transition-colors ${
                            active
                              ? 'bg-accent-yellow text-ink'
                              : 'bg-white text-ink hover:bg-accent-yellow'
                          }`}
                        >
                          {zone.name}
                        </button>
                      );
                    })}
                    <a
                      href="/#service-area"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/#service-area');
                      }}
                      className="text-[11px] font-extrabold text-accent-yellow underline underline-offset-2 hover:text-white whitespace-nowrap ml-0.5"
                    >
                      +{extraZonesCount} more →
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column — Hidden on mobile, standalone mascot on sm/md, mascot + van on lg+ */}
              <div className="hidden sm:flex sm:col-span-5 items-end justify-center lg:justify-end">
                {/* Tablet / Small desktop standalone mascot */}
                <img
                  src={businessConfig.images.mascot}
                  alt={businessConfig.images.mascotAlt}
                  width={businessConfig.images.mascotWidth}
                  height={businessConfig.images.mascotHeight}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="lg:hidden h-auto object-contain"
                  style={{ width: 'clamp(180px, 24vw, 315px)' }}
                />

                {/* Large desktop hero scene: mascot + mobile mechanic van */}
                <img
                  src={businessConfig.images.heroScene}
                  alt={businessConfig.images.heroSceneAlt}
                  width={businessConfig.images.heroSceneWidth}
                  height={businessConfig.images.heroSceneHeight}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="hidden lg:block w-[112%] max-w-[540px] shrink-0 object-contain object-bottom lg:translate-x-2 xl:w-[126%] xl:max-w-[620px] xl:translate-x-4"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Yellow Marquee Strip */}
        <div className="marquee-wrapper overflow-hidden border-t-[3px] border-ink bg-accent-yellow py-2.5 sm:py-3">
          <div className="marquee-track">
            {[...businessConfig.hero.marqueeItems, ...businessConfig.hero.marqueeItems].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-4 px-5 font-display text-sm sm:text-base uppercase tracking-wide text-ink whitespace-nowrap"
                >
                  <Wrench className="h-4 w-4 text-brand-primary shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* 8 COMPACT SERVICES GRID (NO PRICES, NO CHECKMARK LISTS) */}
      <section id="services" className="bg-canvas-cream pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-2xl sm:text-4xl uppercase text-ink">
              OUR SERVICES
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base font-semibold text-ink/80">
              Eight main repairs done right at your driveway, office, or roadside spot in {businessConfig.city}.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {businessConfig.services.map((service) => (
              <article
                key={service.slug}
                className="nb-card flex flex-col justify-between rounded-2xl bg-white p-2.5 sm:p-4"
              >
                <div>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/services/${service.slug}`);
                    }}
                    className="mx-auto flex h-16 sm:h-24 w-full items-center justify-center rounded-xl bg-white p-1"
                    aria-label={`View ${service.name} details`}
                  >
                    <ServiceArtwork service={service} />
                  </a>

                  <div className="mt-2 sm:mt-3">
                    <h3 className="font-display text-sm sm:text-base leading-snug text-ink">
                      <a
                        href={`/services/${service.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(`/services/${service.slug}`);
                        }}
                        className="hover:text-brand-dark underline-offset-2 hover:underline"
                      >
                        <span className="sm:hidden">{service.shortName}</span>
                        <span className="hidden sm:inline">{service.name}</span>
                      </a>
                    </h3>
                    <p className="hidden sm:block mt-1.5 text-xs sm:text-sm leading-snug text-ink/75">
                      {service.cardSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => jumpToQuote(service.slug)}
                    className="nb-btn flex h-9 sm:h-10 w-full items-center justify-center gap-1 rounded-xl bg-accent-yellow px-2 text-xs font-extrabold text-ink hover:bg-accent-yellow-hover whitespace-nowrap"
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="sm:hidden">Text Quote</span>
                    <span className="hidden sm:inline">Text for Quote</span>
                  </button>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/services/${service.slug}`);
                    }}
                    className="text-center text-[11px] sm:text-xs font-bold text-brand-dark underline-offset-2 hover:underline"
                  >
                    See {service.shortName} details
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 text-center">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/services');
              }}
              className="nb-btn inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-extrabold text-ink hover:bg-accent-yellow"
            >
              <span>Browse All 8 Services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-canvas-cream-soft border-y-[3px] border-ink py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="mx-auto mb-3 flex max-w-xs items-center gap-3">
              <span className="h-[2.5px] flex-1 bg-ink" />
              <span className="h-2.5 w-2.5 rounded-full border-2 border-ink bg-accent-yellow" />
              <span className="h-[2.5px] flex-1 bg-ink" />
            </div>
            <h2 className="font-display text-2xl sm:text-4xl uppercase text-ink">
              {businessConfig.howItWorks.title}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base font-semibold text-ink/80">
              {businessConfig.howItWorks.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-5 items-stretch">
            {businessConfig.howItWorks.steps.map((step, idx) => (
              <div key={step.number} className="relative flex items-center gap-3">
                <div className="group relative flex-1 h-full transition-transform duration-150 hover:-translate-y-1">
                  <span className="nb-badge-shadow absolute -left-2 -top-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-yellow font-display text-xl text-ink tabular-nums">
                    {step.number}
                  </span>
                  <div className="nb-card h-full rounded-2xl bg-white p-5 pt-8 sm:p-6 sm:pt-9">
                    <h3 className="font-display text-lg uppercase text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/85">
                      {step.body}
                    </p>
                  </div>
                </div>
                {idx < businessConfig.howItWorks.steps.length - 1 && (
                  <ArrowRight
                    className="hidden md:block h-7 w-7 shrink-0 text-ink"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
              <span>Send Quick SMS</span>
            </a>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="bg-canvas-cream py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-7">
            <h2 className="font-display text-2xl sm:text-4xl uppercase text-ink">
              {businessConfig.comparison.title}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base font-semibold text-ink/80">
              {businessConfig.comparison.subtitle}
            </p>
          </div>

          <div className="nb-card-lg overflow-hidden rounded-3xl bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-[3px] border-ink bg-accent-yellow">
                    <th className="px-4 py-3.5 sm:px-6 font-display text-xs sm:text-sm uppercase text-ink">
                      What Matters
                    </th>
                    <th className="px-4 py-3.5 sm:px-6 font-display text-xs sm:text-sm uppercase text-ink/75">
                      {businessConfig.comparison.leftColumn}
                    </th>
                    <th className="px-4 py-3.5 sm:px-6 font-display text-xs sm:text-sm uppercase text-ink">
                      {businessConfig.comparison.rightColumn}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-ink/15 text-xs sm:text-sm">
                  {businessConfig.comparison.rows.map((row) => (
                    <tr key={row.label}>
                      <td className="px-4 py-3.5 sm:px-6 font-extrabold text-ink">
                        {row.label}
                      </td>
                      <td className="px-4 py-3.5 sm:px-6 font-semibold text-ink/70">
                        <span className="inline-flex items-center gap-1.5">
                          <X className="h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />
                          <span>{row.other}</span>
                        </span>
                      </td>
                      <td className="px-4 py-3.5 sm:px-6 font-extrabold text-ink">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-accent-yellow px-2.5 py-1">
                          <Check className="h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
                          <span>{row.ours}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t-[3px] border-ink bg-canvas-cream-soft px-4 py-3.5 sm:px-6">
              <p className="text-xs sm:text-sm font-bold text-ink">
                Ready to skip the tow truck today?
              </p>
              <button
                type="button"
                onClick={() => jumpToQuote()}
                className="nb-btn inline-flex h-10 items-center gap-1.5 rounded-xl bg-accent-yellow px-4 text-xs sm:text-sm font-extrabold text-ink hover:bg-accent-yellow-hover"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Text for Free Quote</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WARRANTY / GUARANTEE BANNER */}
      <section className="border-y-[3px] border-ink bg-brand-primary py-10 sm:py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left sm:px-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <span className="nb-badge-shadow flex h-16 w-16 shrink-0 rotate-[-4deg] items-center justify-center rounded-2xl bg-accent-yellow">
              <Award className="h-9 w-9 text-ink" aria-hidden="true" />
            </span>
            <div>
              <h2 className="hero-headline text-2xl sm:text-3xl leading-tight">
                {businessConfig.warrantyBanner.title}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base font-bold text-white">
                {businessConfig.warrantyBanner.body}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => jumpToQuote()}
            className="nb-btn inline-flex h-12 items-center gap-2 rounded-xl bg-accent-yellow px-6 text-sm sm:text-base font-extrabold text-ink hover:bg-accent-yellow-hover whitespace-nowrap shrink-0"
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{businessConfig.warrantyBanner.buttonLabel}</span>
          </button>
        </div>
      </section>

      {/* REVIEWS */}
      <ReviewsSection />

      {/* COVERAGE MAP + STATIC AREA PILLS + SMS QUOTE FORM */}
      <section className="border-t-[3px] border-ink bg-canvas-cream-soft py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
          <div>
            <div className="mb-6 text-center">
              <h2 className="font-display text-2xl sm:text-4xl uppercase text-ink">
                WHERE WE ROLL
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base font-semibold text-ink/80">
                Mobile dispatch across {businessConfig.serviceAreaHeadline}, {businessConfig.hoursLabel}.
              </p>
            </div>
            <AtlantaCoverageMap activeZone={activeZone} autoLoad={shouldLoadMap} />
          </div>

          <QuoteFormCard
            preselectedService={preselectedService}
            prefilledZip={prefilledZip}
          />
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section id="faq" className="border-t-[3px] border-ink bg-canvas-cream py-12 sm:py-16">
        <div className="px-4 sm:px-6">
          <FaqAccordion items={businessConfig.faq} />
        </div>
      </section>
    </Layout>
  );
}
