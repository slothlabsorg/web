import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://slothlabs.org'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/', '/admin', '/stats/', '/stats'] },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  }
}
