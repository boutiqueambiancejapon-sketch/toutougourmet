import Link from 'next/link'
import { getArticleSlot } from '@/components/blog/blog-categories'
import { Illustration } from '@/components/ui/Illustration'
import { articlePath, pickGuides } from '@/lib/emails/monthly'
import { getAllArticles } from '@/lib/mdx'

// @cdc compte V3 — bandeau « Le guide du mois » de l'accueil du chien : même choix que la lettre
// mensuelle (le guide le plus récent des 30 derniers jours), pour revenir lire chaque mois.

export function GuideDuMois() {
  let featured
  try {
    featured = pickGuides(getAllArticles(), new Date()).featured
  } catch {
    return null
  }
  const href = articlePath(featured)
  return (
    <section aria-labelledby="guide-mois" className="flex flex-col gap-4 rounded-card bg-amber-bg p-[18px] sm:flex-row sm:items-center">
      <div className="relative hidden aspect-[3/2] w-40 shrink-0 overflow-hidden rounded-box sm:block">
        <Illustration slot={getArticleSlot(featured.slug, featured.frontmatter.category)} alt="" fill sizes="(max-width: 640px) 92vw, 160px" className="!rounded-none" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="m-0 text-xs font-bold uppercase tracking-wide text-amber-ink">Le guide du mois</p>
        <h2 id="guide-mois" className="m-0 font-display text-lg font-bold leading-tight text-ink">
          {featured.frontmatter.title}
        </h2>
        <p className="m-0 line-clamp-2 text-[14px] text-ink-2">{featured.frontmatter.description}</p>
      </div>
      <Link href={href} className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-control bg-ink px-4 text-[15px] font-bold text-cream no-underline hover:underline">
        Lire le guide
      </Link>
    </section>
  )
}
