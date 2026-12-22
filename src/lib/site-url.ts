/**
 * Canonical site URL.
 *
 * Priority:
 * 1. NEXT_PUBLIC_SITE_URL, when set explicitly (custom domain).
 * 2. VERCEL_PROJECT_PRODUCTION_URL, provided automatically by Vercel
 *    on production deployments (e.g. adityaaryan599.vercel.app).
 * 3. Localhost, for local development only.
 *
 * This keeps canonical links, Open Graph URLs, robots.txt and the
 * sitemap pointing at the real deployment without manual env setup.
 */
export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      return new URL(configured);
    } catch {
      // Fall through to the Vercel / local fallbacks below.
    }
  }

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) {
    try {
      return new URL(
        vercelProduction.startsWith('http')
          ? vercelProduction
          : `https://${vercelProduction}`,
      );
    } catch {
      // Fall through to the local-development fallback below.
    }
  }

  return new URL('http://localhost:3000');
}
