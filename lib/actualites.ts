// @cdc actualites — hub « Actualités » pour Google Discover (propriétaire, 02/12/2026) : 1 à 3 articles par jour,
// à part des silos SEO (pas dans le menu des guides), chacun avec SA propre image 16:9 (1200 × 675) dans la DA,
// et des liens d'achat directs vers les partenaires. Fichiers : content/actualites/<slug>.mdx.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const DIR = path.join(process.cwd(), 'content/actualites')

export interface ActuFrontmatter {
  title: string
  description: string
  /** Date et heure de publication ISO (AAAA-MM-JJTHH:MM, heure de Paris) */
  date: string
  updatedAt?: string
  tags: string[]
  /** Image propre à l'article : /images/actualites/<slug>.webp, 1200 × 675 */
  image: string
  imageAlt: string
  /** Sources datées (titre — URL), affichées en fin d'article */
  sources?: string[]
}

export interface Actu {
  slug: string
  frontmatter: ActuFrontmatter
  content: string
}

const toIso = (v: unknown): string => (v instanceof Date ? v.toISOString() : String(v ?? ''))

function read(file: string): Actu {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'))
  const fm = data as ActuFrontmatter
  return { slug: file.replace(/\.mdx$/, ''), frontmatter: { ...fm, date: toIso(fm.date), updatedAt: fm.updatedAt ? toIso(fm.updatedAt) : undefined, tags: fm.tags ?? [] }, content }
}

/** Toutes les actualités publiées, la plus récente d'abord (une date future = pas encore publiée). */
export function getAllActus(now = new Date()): Actu[] {
  if (!fs.existsSync(DIR)) return []
  return fs.readdirSync(DIR).filter((f) => f.endsWith('.mdx')).map(read)
    .filter((a) => new Date(a.frontmatter.date) <= now)
    .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date))
}

export function getActu(slug: string): Actu | null {
  return getAllActus().find((a) => a.slug === slug) ?? null
}

export const tagSlug = (t: string): string => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function allTags(): { slug: string; label: string; count: number }[] {
  const m = new Map<string, { slug: string; label: string; count: number }>()
  for (const a of getAllActus()) for (const t of a.frontmatter.tags) {
    const s = tagSlug(t), e = m.get(s)
    if (e) e.count++
    else m.set(s, { slug: s, label: t, count: 1 })
  }
  return [...m.values()].sort((a, b) => b.count - a.count)
}

export const actusByTag = (slug: string): Actu[] => getAllActus().filter((a) => a.frontmatter.tags.some((t) => tagSlug(t) === slug))
