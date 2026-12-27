import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

function upsertMeta(selector, attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function toAbsoluteUrl(baseUrl, pathOrUrl) {
  if (!pathOrUrl) return `${baseUrl}/images/hero-truck.webp`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${baseUrl}${normalized}`;
}

export function SEO({
  title,
  description,
  keywords,
  image = '/images/hero-truck.webp',
  type = 'website',
  noIndex = false,
  structuredData = null,
}) {
  const { settings } = useSettings();
  const { pathname } = useLocation();
  const brand = settings?.businessName || 'Marwa Star Transport';
  const siteUrl = (settings?.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${brand}`
      : `${brand} | Commercial Vehicle & Refrigerated Truck Rentals · UAE`;
    const canonicalUrl = `${siteUrl}${pathname === '/' ? '/' : pathname}`;
    const absoluteImage = toAbsoluteUrl(siteUrl, image);

    document.title = fullTitle;
    upsertMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertLink('canonical', canonicalUrl);

    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    if (keywords) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', brand);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImage);

    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

    // Manage JSON-LD structured data cleanly per route
    document.querySelectorAll('script[data-seo-jsonld="true"]').forEach((node) => node.remove());

    if (structuredData) {
      const items = Array.isArray(structuredData) ? structuredData : [structuredData];
      items.forEach((schema) => {
        if (!schema) return;
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.querySelectorAll('script[data-seo-jsonld="true"]').forEach((node) => node.remove());
    };
  }, [title, description, keywords, image, type, noIndex, structuredData, brand, siteUrl, pathname]);

  return null;
}

export default SEO;
