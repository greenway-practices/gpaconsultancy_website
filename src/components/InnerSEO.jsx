import { useEffect } from 'react';

const SITE_URL = 'https://www.gpaconsultancy.com';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-healthcare-operations.svg`;

function upsertMeta(selector, attrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

function upsertJsonLd(id, data) {
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export default function InnerSEO({
  title,
  description,
  pathname,
  pageName,
  type = 'WebPage',
  serviceType,
  noindex = false,
  faqItems = [],
}) {
  useEffect(() => {
    const cleanPath = pathname || window.location.pathname || '/';
    const canonical = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath.replace(/\/$/, '')}`;
    const image = DEFAULT_IMAGE;

    document.title = title;
    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, noindex ? 'noindex,follow' : 'index,follow');
    upsertMeta('meta[name="author"]', { name: 'author' }, 'GPA Consultancy');
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, type === 'Service' ? 'website' : 'website');
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, 'GPA Consultancy');
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonical);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, image);
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, image);

    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonical });

    upsertJsonLd('gpa-inner-organization-schema', {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'GPA Consultancy',
      url: SITE_URL,
      telephone: '+1-856-617-1923',
      email: 'info@gpaconsultancy.com',
      areaServed: ['United States', 'Pakistan'],
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '1980 Post Oak Blvd. Suite 1500',
          addressLocality: 'Houston',
          addressRegion: 'TX',
          addressCountry: 'US',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: 'Suite #203, Tariq Center Building, Tariq Road, PECHS Block #02',
          addressLocality: 'Karachi',
          addressRegion: 'Sindh',
          postalCode: '75600',
          addressCountry: 'PK',
        },
      ],
    });

    upsertJsonLd('gpa-inner-page-schema', {
      '@context': 'https://schema.org',
      '@type': type,
      name: pageName || title,
      headline: pageName || title,
      description,
      url: canonical,
      isPartOf: { '@type': 'WebSite', name: 'GPA Consultancy', url: SITE_URL },
      ...(serviceType ? { serviceType, provider: { '@type': 'ProfessionalService', name: 'GPA Consultancy', url: SITE_URL } } : {}),
    });

    upsertJsonLd('gpa-inner-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: pageName || title, item: canonical },
      ],
    });
    if (Array.isArray(faqItems) && faqItems.length) {
      upsertJsonLd('gpa-inner-faq-schema', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      });
    } else {
      const existingFaq = document.getElementById('gpa-inner-faq-schema');
      if (existingFaq) existingFaq.remove();
    }
  }, [title, description, pathname, pageName, type, serviceType, noindex, faqItems]);

  return null;
}
