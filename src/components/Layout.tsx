import { useState, type ReactNode } from 'react';
import { Menu, MessageSquare, Phone, ShieldCheck, X } from 'lucide-react';
import { businessConfig } from '../config/business';
import { navigateTo } from '../lib/router';

interface NavbarProps {
  currentPath: string;
  insideHero?: boolean;
}

export function Navbar({ currentPath, insideHero = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    navigateTo(href);
  };

  return (
    <div className={`relative z-30 mx-auto w-full max-w-6xl px-4 sm:px-6 ${insideHero ? 'pt-4 sm:pt-5' : 'pt-4 sm:pt-5'}`}>
      <header className="nb-card flex h-16 sm:h-[72px] items-center justify-between gap-4 rounded-2xl bg-white px-3.5 sm:px-6">
        {/* Zone 1: Mascot badge + 1-line wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-3 focus-visible:outline-ink rounded-xl"
        >
          <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-[2.5px] border-ink bg-brand-primary">
            <img
              src={businessConfig.images.mascot}
              alt=""
              width={44}
              height={44}
              referrerPolicy="no-referrer"
              className="h-9 w-9 object-contain object-bottom"
            />
          </span>
          <span className="font-display text-lg sm:text-xl tracking-tight text-ink whitespace-nowrap">
            {businessConfig.shortWordmark}
          </span>
        </a>

        {/* Zone 2: 4 clean single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {businessConfig.navLinks.map((link) => {
            const active =
              link.href !== '/#reviews' &&
              (currentPath === link.href || (link.href === '/services' && currentPath.startsWith('/services/')));
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className={`text-sm font-bold whitespace-nowrap shrink-0 underline-offset-4 transition-colors ${
                  active ? 'text-brand-dark underline decoration-2' : 'text-ink hover:text-brand-dark hover:underline'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single yellow Call Now action + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={businessConfig.telHref}
            className="nb-btn inline-flex h-10 sm:h-11 items-center gap-1.5 rounded-xl bg-accent-yellow px-3 sm:px-4 text-xs sm:text-sm font-extrabold text-ink hover:bg-accent-yellow-hover whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="nb-btn md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl bg-canvas-cream text-ink shrink-0"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="nb-card mt-2.5 md:hidden rounded-2xl bg-white p-3"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                className="flex h-11 items-center rounded-xl px-3.5 text-sm font-bold text-ink hover:bg-accent-yellow"
              >
                Home
              </a>
            </li>
            {businessConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLink(e, link.href)}
                  className="flex h-11 items-center rounded-xl px-3.5 text-sm font-bold text-ink hover:bg-accent-yellow"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2.5 border-t-2 border-ink/10 pt-2.5">
            <a
              href="/#quote"
              onClick={(e) => handleLink(e, '/#quote')}
              className="nb-btn flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent-yellow px-4 text-sm font-extrabold text-ink"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Text for Free Quote</span>
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}

interface LayoutProps {
  currentPath: string;
  children: ReactNode;
  hideNavbarInLayout?: boolean;
  hidePreFooter?: boolean;
}

export function Layout({
  currentPath,
  children,
  hideNavbarInLayout = false,
  hidePreFooter = false,
}: LayoutProps) {
  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas-cream text-ink">
      {!hideNavbarInLayout && (
        <div className="bg-brand-primary pb-4 border-b-[3px] border-ink">
          <Navbar currentPath={currentPath} />
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* Pre-Footer CTA Band */}
      {!hidePreFooter && (
        <section className="border-t-[3px] border-ink bg-brand-primary py-10 sm:py-12">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <img
                src={businessConfig.images.mascot}
                alt=""
                width={96}
                height={120}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-24 w-auto object-contain shrink-0"
              />
              <div>
                <h2 className="hero-headline text-2xl sm:text-3xl leading-tight">
                  NEED A MECHANIC TODAY?
                </h2>
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-white">
                  {businessConfig.hoursLabel} in {businessConfig.locationLabel}. Call now or text for a free quote.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={businessConfig.telHref}
                className="nb-btn inline-flex h-12 items-center gap-2 rounded-full bg-accent-yellow px-6 text-sm sm:text-base font-extrabold text-ink hover:bg-accent-yellow-hover whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {businessConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Dark Charcoal Footer — NO service-area spamming */}
      <footer className="bg-charcoal text-white border-t-[3px] border-ink pb-24 md:pb-12 pt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-4">
              <a
                href="/"
                onClick={(e) => handleInternalLink(e, '/')}
                className="inline-flex items-center gap-2.5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-accent-yellow bg-brand-primary">
                  <img
                    src={businessConfig.images.mascot}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-9 w-9 object-contain object-bottom"
                  />
                </span>
                <span className="rounded-xl border-2 border-ink bg-canvas-cream px-3 py-1 font-display text-lg text-ink">
                  {businessConfig.shortWordmark}
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
                {businessConfig.businessType} serving {businessConfig.locationLabel}. We bring tools straight to your driveway, job, or roadside spot.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-accent-yellow bg-white px-3 py-1.5 text-xs font-extrabold text-ink">
                <ShieldCheck className="h-4 w-4 text-brand-dark shrink-0" aria-hidden="true" />
                <span>{businessConfig.hoursLabel} · Mobile Dispatch</span>
              </div>
            </div>

            {/* Services links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm uppercase tracking-wide text-accent-yellow">
                Services
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                {businessConfig.services.slice(0, 4).map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(e) => handleInternalLink(e, `/services/${service.slug}`)}
                      className="hover:text-accent-yellow underline-offset-4 hover:underline"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* More Services */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm uppercase tracking-wide text-accent-yellow">
                More Repairs
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                {businessConfig.services.slice(4).map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(e) => handleInternalLink(e, `/services/${service.slug}`)}
                      className="hover:text-accent-yellow underline-offset-4 hover:underline"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company & Contact */}
            <div className="md:col-span-2">
              <h3 className="font-display text-sm uppercase tracking-wide text-accent-yellow">
                Company
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleInternalLink(e, '/')}
                    className="hover:text-accent-yellow underline-offset-4 hover:underline"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    onClick={(e) => handleInternalLink(e, '/services')}
                    className="hover:text-accent-yellow underline-offset-4 hover:underline"
                  >
                    All Services
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(e) => handleInternalLink(e, '/about')}
                    className="hover:text-accent-yellow underline-offset-4 hover:underline"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => handleInternalLink(e, '/contact')}
                    className="hover:text-accent-yellow underline-offset-4 hover:underline"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs sm:text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {businessConfig.name} · {businessConfig.locationLabel}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <span>{businessConfig.hoursLabel}</span>
              <a
                href={businessConfig.telHref}
                className="font-bold text-accent-yellow hover:underline tabular-nums"
              >
                {businessConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile-only compact sticky bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t-[3px] border-ink bg-charcoal/95 px-3 py-2.5 backdrop-blur-sm">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={businessConfig.telHref}
            className="nb-btn flex h-11 items-center justify-center gap-1.5 rounded-xl bg-white text-sm font-extrabold text-brand-dark whitespace-nowrap"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href="/#quote"
            onClick={(e) => handleInternalLink(e, '/#quote')}
            className="nb-btn flex h-11 items-center justify-center gap-1.5 rounded-xl bg-accent-yellow text-sm font-extrabold text-ink whitespace-nowrap"
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Text Quote</span>
          </a>
        </div>
      </div>
    </div>
  );
}
