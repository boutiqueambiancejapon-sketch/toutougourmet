import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllActus, allTags } from '@/lib/actualites'
import { ActuCard } from '@/components/actualites/ActuCard'
import { ActusOptin } from '@/components/actualites/ActusOptin'

// @cdc actualites — hub Discover (propriétaire, 02/12/2026), hors des silos des guides.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Actualités de l’alimentation du chien',
  description: 'Rappels de produits, nouveautés des marques, dangers de saison : ce qui change pour la gamelle de ton chien, chaque jour.',
  alternates: { canonical: 'https://www.toutou-gourmet.com/actualites' },
}

export default function ActualitesPage() {
  const actus = getAllActus()
  const tags = allTags().slice(0, 12)
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-10 px-4 pt-6 pb-16 md:px-8 md:pt-10">
      <header className="flex max-w-prose flex-col gap-3">
        <h1 className="m-0 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-black leading-[1.08] tracking-tight text-ink">Actualités</h1>
        <p className="m-0 text-lg leading-relaxed text-ink-2">Rappels de produits, nouveautés des marques et dangers de saison : ce qui change pour la gamelle de ton chien.</p>
        {tags.length > 0 && (
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {tags.map((t) => <li key={t.slug}><Link href={`/actualites/tag/${t.slug}`} className="whitespace-nowrap text-sm text-ink-2 underline underline-offset-2">{t.label}</Link></li>)}
          </ul>
        )}
      </header>
      {actus.length === 0 ? (
        <p className="m-0 text-ink-2">Les premières actualités arrivent aujourd’hui.</p>
      ) : (
        <div className="grid gap-10 md:grid-cols-2">
          {actus.map((a, i) => <ActuCard key={a.slug} actu={a} first={i === 0} />)}
        </div>
      )}
      <div className="max-w-prose"><ActusOptin /></div>
    </div>
  )
}
