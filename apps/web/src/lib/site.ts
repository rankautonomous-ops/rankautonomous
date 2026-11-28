/**
 * Returns the canonical public site URL for SEO metadata, robots.txt, and sitemap.xml.
 * Prevents stale preview/vercel.app URLs in env vars from hijacking canonical tags.
 */
export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/+$/, '');
  if (
    envUrl &&
    !envUrl.includes('localhost') &&
    !envUrl.includes('127.0.0.1') &&
    !envUrl.includes('vercel.app')
  ) {
    return envUrl;
  }

  return 'https://www.rankautonomous.com';
}
