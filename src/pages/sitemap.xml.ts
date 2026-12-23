import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { getPageUrl } from '../utils/page-url';

/** Fixed pages, taken from the page files so new ones are included automatically. */
function getFixedPaths(): string[] {
  return Object.keys(import.meta.glob('./**/*.astro'))
    .filter((file) => !file.includes('[') && file !== './404.astro')
    .map((file) => file.replace(/^\./, '').replace(/\.astro$/, '').replace(/\/index$/, '/'));
}

export const GET: APIRoute = async () => {
  const terms = await getEntry('core', 'terms');
  const localTours = await getCollection('local-tours');
  const internationalTours = await getCollection('international-tours');

  // Pages marked noindex must not be listed: Search Console reports that as an error.
  const paths: string[] = [
    ...getFixedPaths().filter((path) => path !== '/terms-conditions' || !terms?.data.seo.noindex),
    ...localTours
      .filter((entry) => entry.id !== '_pillar' && !entry.data.seo.noindex)
      .map((entry) => `/local-tours/${entry.id}`),
    ...internationalTours
      .filter((entry) => entry.id !== '_pillar' && !entry.data.seo.noindex)
      .map((entry) => `/international-tours/${entry.id}`),
  ];

  const urls: string = paths
    .map(getPageUrl)
    .sort()
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
