import { ArrowRight, Home, Phone } from 'lucide-react';
import { businessConfig } from '../config/business';
import { navigateTo } from '../lib/router';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <Layout currentPath="/404" hidePreFooter>
      <SeoHead
        title={businessConfig.notFoundPage.seoTitle}
        description={businessConfig.notFoundPage.metaDescription}
        path="/404"
        noindex
      />

      <section className="bg-canvas-cream py-14 sm:py-20">
        <div className="mx-auto max-w-xl px-4 sm:px-6 text-center">
          <div className="nb-card-lg rounded-3xl bg-white p-6 sm:p-10">
            <img
              src={businessConfig.images.mascot}
              alt={businessConfig.images.mascotAlt}
              width={140}
              height={175}
              referrerPolicy="no-referrer"
              className="mx-auto h-36 w-auto object-contain"
            />
            <p className="mt-4 font-display text-5xl text-brand-primary tabular-nums">404</p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl uppercase text-ink leading-tight">
              {businessConfig.notFoundPage.headline}
            </h1>
            <p className="mt-3 text-sm sm:text-base font-semibold text-ink/80">
              That link does not exist. Let&rsquo;s get you back to Atlanta mobile car repair fast.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="nb-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent-yellow px-5 text-sm font-extrabold text-ink hover:bg-accent-yellow-hover"
              >
                <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Go Back Home</span>
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/services');
                }}
                className="nb-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-extrabold text-ink hover:bg-canvas-cream"
              >
                <span>Browse Services</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-5">
              <a
                href={businessConfig.telHref}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-dark hover:underline tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Emergency? Call {businessConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
