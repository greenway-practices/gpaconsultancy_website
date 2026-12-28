import { useEffect } from 'react';

export default function SEO({ title, description, image = '/src/assets/images/hero-visual.svg' }) {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector, attrs, content) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', { name: 'description' }, description);
    setMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    setMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    setMeta('meta[property="og:type"]', { property: 'og:type' }, 'website');
    setMeta('meta[property="og:image"]', { property: 'og:image' }, image);
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${window.location.pathname}`;

    const existingSchema = document.getElementById('gpa-local-business-schema');
    if (!existingSchema) {
      const script = document.createElement('script');
      script.id = 'gpa-local-business-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'GPA Consultancy',
        url: window.location.origin,
        telephone: '+1-856-617-1923',
        email: 'info@gpaconsultancy.com',
        areaServed: ['United States', 'Pakistan'],
        address: [
          { '@type': 'PostalAddress', streetAddress: '1980 Post Oak Blvd. Suite 1500', addressLocality: 'Houston', addressRegion: 'TX', addressCountry: 'US' },
          { '@type': 'PostalAddress', streetAddress: 'Suite #203, Tariq Center Building, Tariq Road, PECHS Block #02', addressLocality: 'Karachi', addressRegion: 'Sindh', postalCode: '75600', addressCountry: 'PK' },
        ],
      });
      document.head.appendChild(script);
    }
  }, [title, description, image]);

  return null;
}
