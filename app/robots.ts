import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/sitemaps/xml'

// @cdc seo — robots.txt : mêmes règles que l'ancien fichier de next-sitemap, un seul sitemap
// déclaré (l'index, qui liste les sitemaps par type). /garde/ : fiches de garde privées (noindex). /go/ : liens partenaires protégés (lib/go.ts).
// /compte/ (22/12/2026) : connexion et inscription, 744 passages de Googlebot en 50 jours pour rien (analyse des journaux).

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/dev/', '/garde/', '/go/', '/carnet/', '/copains/', '/k/', '/compte/'] }],
    host: SITE_URL,
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
