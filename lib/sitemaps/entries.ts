import { brandPath } from '@/data/brands'
import { categories } from '@/data/categories'
import { brands, getDuelPairs } from '@/data/brands'
import { BRAND_PAGES_DATE, PAGE_DATES } from '@/data/page-dates'
import { getAllArticles, getComparatif, type Article } from '@/lib/mdx'
import { SEGMENTS } from '@/lib/scanner/rankings'
import { rankedRecipes, segmentIndexable, segmentRecipes } from '@/lib/server/rankings'
import { marquesPromo } from '@/lib/server/promos'
import { BOUTIQUE_PATH, FACETTES } from '@/lib/boutique/facettes'
import { COMPLEMENTS_PATH } from '@/lib/boutique/complements'
import { ACCESSOIRES_PATH, RAYONS_ACCESSOIRES } from '@/lib/boutique/accessoires'
import { rayonIndexable } from '@/lib/boutique/indexable'
import { croquettesDe } from '@/components/boutique/BoutiquePage'
import { complementsTries } from '@/components/boutique/ComplementsPage'
import { accessoiresDe } from '@/lib/server/accessoires'
import { ficheIndexeePath } from '@/lib/scanner/fiches-indexees'
import { fichesIndexees } from '@/lib/server/fiches-indexees'
import { sitemapTypeOf, type SitemapType } from './types'
import { getAllActus } from '@/lib/actualites'
import { answerCardFor, answerCardPath } from '@/lib/answer-card'

// @cdc seo — liste des URL des sitemaps : uniquement des adresses finales en 200 (aucune
// redirection, aucune page noindex). Même périmètre que l'ancien next-sitemap : pas de /compte,
// /tableau-de-bord, /blog/*, /marques*, /comparatifs/*, pages légales, /contact,
// /fiche-aliments-dangereux, /guide-alimentation/livre, /newsletter/*, /dev/*, /en, images.
// Jamais la date du build en lastmod (docs/06-seo.md, « Sitemaps »).

export interface SitemapEntry {
  path: string
  lastmod: Date
  /** Images de la page déclarées au plan du site (carte réponse des pages « peut-il manger ») */
  images?: string[]
}

/** Frontmatter : gray-matter rend une date non entre guillemets en objet Date. */
function toDate(value: unknown): Date | null {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value
  if (typeof value !== 'string' || !value) return null
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? null : d
}

const day = (iso: string): Date => new Date(`${iso}T00:00:00Z`)
const latest = (dates: Date[]): Date => new Date(Math.max(...dates.map((d) => d.getTime())))

function articleDate(a: Article): Date {
  const date = toDate(a.frontmatter.updatedAt) ?? toDate(a.frontmatter.date)
  if (!date) throw new Error(`[sitemaps] article sans date ni updatedAt : ${a.slug}`)
  return date
}

function pageDate(path: string): Date {
  const iso = PAGE_DATES[path]
  if (!iso) throw new Error(`[sitemaps] date manquante dans data/page-dates.ts pour ${path}`)
  return day(iso)
}

function brandEntries(): SitemapEntry[] {
  const brandPages = brands.filter((b) => b.slug !== 'dogfy-diet').map((b) => ({ path: `${brandPath(b.slug)}`, lastmod: day(BRAND_PAGES_DATE) }))
  const duels = getDuelPairs().map(([a, b]) => {
    const slug = `${a.slug}-vs-${b.slug}`
    // Duel éditorial (content/comparatifs) : sa date ; duel automatique : date des fiches marque
    const editorial = getComparatif(slug)
    const date = editorial ? toDate(editorial.frontmatter.updatedAt) ?? toDate(editorial.frontmatter.date) : null
    return { path: `${brandPath(slug)}`, lastmod: date ?? day(BRAND_PAGES_DATE) }
  })
  return [...brandPages, ...duels, { path: '/chien/marque/comparatif', lastmod: pageDate('/chien/marque/comparatif') }]
}

/** Articles MDX, hubs, outils et pages principales (tout sauf les fiches croquettes). */
function contentEntries(): SitemapEntry[] {
  const articles = getAllArticles().filter((a) => a.frontmatter.categorySlug)
  const articleEntries = articles.map((a): SitemapEntry => {
    const card = answerCardFor(a)
    return {
      path: `/chien/${a.frontmatter.categorySlug}/${a.slug}`,
      lastmod: articleDate(a),
      ...(card ? { images: [answerCardPath(card)] } : {}),
    }
  })
  const newest = latest(articleEntries.map((e) => e.lastmod))

  // Hub de rubrique : date de son article le plus récent (rubrique mère : ses sous-rubriques)
  const hubs = categories.map((c) => {
    const sources = c.subCategorySlugs ?? [c.slug]
    const dates = articles.filter((a) => sources.includes(a.frontmatter.categorySlug)).map(articleDate)
    return { path: `/chien/${c.slug}`, lastmod: dates.length > 0 ? latest(dates) : newest }
  })
  const brandPages = brandEntries()

  const pages = Object.keys(PAGE_DATES)
    .filter((path) => !path.startsWith('/chien/'))
    .map((path) => ({ path, lastmod: pageDate(path) }))
    // Le plan du site liste tous les articles : il change avec le dernier publié
    .map((e) => (e.path === '/plan-du-site' ? { ...e, lastmod: latest([e.lastmod, newest]) } : e))

  return [
    ...pages,
    { path: '/chien', lastmod: newest },
    { path: '/blog', lastmod: newest },
    ...hubs,
    { path: '/chien/marque', lastmod: latest(brandPages.map((e) => e.lastmod)) },
    ...brandPages,
    ...articleEntries,
  ]
}

/** Classements au-delà du seuil et fiches choisies pour Google. Les autres fiches et les pages marque du scanner : jamais. */
async function croquettesEntries(): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = []
  for (const m of await marquesPromo().catch(() => [])) entries.push({ path: `/promo-croquettes-chien/${m.slug}`, lastmod: new Date() })
  for (const segment of SEGMENTS.filter((s) => s.path.startsWith('/meilleures-'))) {
    const list = await segmentRecipes(segment)
    if (segmentIndexable(segment, list)) entries.push({ path: segment.path, lastmod: latest(list.map((r) => r.updatedAt)) })
  }
  // Boutique (13/12/2026) : seules les pages au-delà du seuil d'indexation.
  const now = new Date()
  const hub = await croquettesDe(null)
  if (rayonIndexable(hub)) entries.push({ path: BOUTIQUE_PATH, lastmod: now })
  for (const f of FACETTES) if (rayonIndexable(await croquettesDe(f))) entries.push({ path: `${BOUTIQUE_PATH}/${f.slug}`, lastmod: now })
  if (rayonIndexable(await complementsTries())) entries.push({ path: COMPLEMENTS_PATH, lastmod: now })
  entries.push({ path: ACCESSOIRES_PATH, lastmod: now })
  for (const r of RAYONS_ACCESSOIRES) if (rayonIndexable(await accessoiresDe(r.slug))) entries.push({ path: `${ACCESSOIRES_PATH}/${r.slug}`, lastmod: now })
  const recettes = await rankedRecipes().catch(() => [])
  for (const f of (await fichesIndexees()).filter((x) => x.actif)) {
    const r = recettes.find((x) => x.key === f.cle)
    if (r) entries.push({ path: ficheIndexeePath(f), lastmod: r.updatedAt })
  }
  return entries
}

export async function sitemapEntries(type: SitemapType): Promise<SitemapEntry[]> {
  if (type === 'croquettes') return croquettesEntries()
  // Hub Discover : le hub et chaque actualité publiée (les pages de tags sont en noindex).
  if (type === 'actualites') {
    const actus = getAllActus()
    return actus.length ? [{ path: '/actualites', lastmod: new Date(actus[0].frontmatter.date) }, ...actus.map((a) => ({ path: `/actualites/${a.slug}`, lastmod: new Date(a.frontmatter.updatedAt ?? a.frontmatter.date) }))] : []
  }
  return contentEntries().filter((e) => sitemapTypeOf(e.path) === type)
}
