import commonData from '../content/common.json';

const siteUrl: string = commonData.business.url;

/**
 * Public address of a page, as search engines should record it.
 *
 * Firebase Hosting serves pages without a trailing slash (`/contact/`
 * redirects to `/contact`), but Astro's build-time URLs end in one. The slash
 * is removed so canonical links, structured data and the sitemap all name the
 * address that answers directly. The homepage keeps its single slash.
 */
export function getPageUrl(pathname: string): string {
  const path: string = pathname.replace(/\/+$/, '');
  return `${siteUrl}${path || '/'}`;
}
