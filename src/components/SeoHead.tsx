import { useEffect } from 'react';
import { businessConfig, getCanonicalUrl } from '../config/business';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbSchemaItem[];
  faqItems?: readonly FaqSchemaItem[];
  serviceName?: string;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  noindex = false,
  breadcrumbs,
  faqItems,
  serviceName,
}: SeoHeadProps) {
  useEffect(() => {
    const canonical = getCanonicalUrl(path);
    const ogImageUrl = getCanonicalUrl(businessConfig.images.ogImage);

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    );

    // Canonical URL
    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical);

    // Open Graph & Twitter tags
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    // JSON-LD Structured Data (LocalBusiness / AutoRepair + optional BreadcrumbList & FAQPage)
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'AutoRepair',
        '@id': `${getCanonicalUrl('/')}#business`,
        name: businessConfig.name,
        description: businessConfig.homeSeo.description,
        url: getCanonicalUrl('/'),
        telephone: businessConfig.phoneRaw,
        image: ogImageUrl,
        openingHours: businessConfig.openingHoursSchema,
        areaServed: {
          '@type': 'City',
          name: `${businessConfig.city}, ${businessConfig.state}`,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: businessConfig.city,
          addressRegion: businessConfig.state,
          addressCountry: businessConfig.country,
        },
      },
    ];

    if (serviceName) {
      graph.push({
        '@type': 'Service',
        name: serviceName,
        provider: { '@id': `${getCanonicalUrl('/')}#business` },
        areaServed: {
          '@type': 'City',
          name: `${businessConfig.city}, ${businessConfig.state}`,
        },
        description,
        url: canonical,
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: getCanonicalUrl(item.path),
        })),
      });
    }

    if (faqItems && faqItems.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    const scriptId = 'business-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, noindex, breadcrumbs, faqItems, serviceName]);

  return null;
}
