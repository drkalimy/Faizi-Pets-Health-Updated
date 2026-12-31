import { useEffect } from 'react';

export interface PageMeta {
  title: string;
  description?: string;
  /** Path like "/blog/my-post" — used for canonical + og:url. */
  path?: string;
  image?: string | null;
  type?: 'website' | 'article';
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

/** Set document title + description / Open Graph / Twitter / canonical tags. */
export function setPageMeta(meta: PageMeta) {
  if (typeof document === 'undefined') return;
  document.title = meta.title;

  const url = meta.path ? `${window.location.origin}${meta.path}` : window.location.href;
  if (meta.description) {
    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: meta.description,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: meta.description,
    });
  }
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: meta.type || 'website' });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url });
  const image = meta.image || `${window.location.origin}/images/og-image.jpg`;
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image });
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image });

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
}

/** React hook wrapper around setPageMeta; re-runs when values change. */
export function usePageMeta(meta: PageMeta) {
  const { title, description, path, image, type } = meta;
  useEffect(() => {
    setPageMeta({ title, description, path, image, type });
  }, [title, description, path, image, type]);
}

/** Inject (or replace) a JSON-LD script; returns a cleanup function. */
export function injectJsonLd(id: string, data: Record<string, unknown>): () => void {
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
  return () => {
    document.getElementById(id)?.remove();
  };
}
