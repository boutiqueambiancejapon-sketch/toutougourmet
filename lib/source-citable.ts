import { SITE_URL } from '@/lib/i18n/config'

// @cdc seo-geo — bloc « source citable » : formats copiés (HTML, texte, citation) et JSON-LD Dataset.
// Fonctions pures, partagées entre le rendu serveur et l'île des boutons.

export const SITE_NAME = 'Toutou Gourmet'
export const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/deed.fr'

export function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** « 16 décembre 2026 » à partir d'une date ISO (AAAA-MM-JJ), sans décalage de fuseau. */
export function formatDateFr(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(y, m - 1, d)))
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function sourceLine(url: string): string {
  return `Source : ${SITE_NAME}, ${url}`
}

export function sourceLineHtml(url: string): string {
  return `<p>Source : <a href="${escapeHtml(url)}">${SITE_NAME}</a>, ${escapeHtml(url)}</p>`
}

export function citation(title: string, url: string, updated: string): string {
  return `« ${title} », ${SITE_NAME}, ${url}, mis à jour le ${formatDateFr(updated)}.`
}

/** Code à coller ailleurs : le contenu (tableau ou image du graphique) + lien dofollow vers la page. */
export function embedCode(contentHtml: string, title: string, url: string): string {
  return [
    `<figure>`,
    contentHtml,
    `<figcaption>${escapeHtml(title)} — source : <a href="${escapeHtml(url)}">${SITE_NAME}</a></figcaption>`,
    `</figure>`,
  ].join('\n')
}

interface DatasetInput {
  title: string
  description: string
  url: string
  updated: string
}

export function datasetJsonLd({ title, description, url, updated }: DatasetInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: title,
    description,
    url,
    dateModified: updated.slice(0, 10),
    creator: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    license: LICENSE_URL,
    usageInfo: 'Réutilisation libre avec un lien vers la page source (CC BY 4.0).',
    isAccessibleForFree: true,
    inLanguage: 'fr',
  }
}

/** JSON sûr dans une balise <script> (pas de « </script> » possible). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
