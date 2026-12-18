/**
 * Canonical site URL.
 *
 * Set NEXT_PUBLIC_SITE_URL in production (for example
 * https://your-domain.example) so canonical links, Open Graph URLs,
 * robots.txt and the sitemap point at the real deployment.
 * The localhost fallback is only for local development — it is not a
 * production domain.
 */
export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      return new URL(configured);
    } catch {
      // Fall through to the local-development fallback below.
    }
  }
  return new URL('http://localhost:3000');
}
