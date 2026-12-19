import type { Metadata } from 'next'
import { prixDes } from '@/components/boutique/BoutiquePage'
import { notFound } from 'next/navigation'
import { BoutiquePage, croquettesDe } from '@/components/boutique/BoutiquePage'
import { BOUTIQUE_PATH, FACETTES, facetteBySlug, fill } from '@/lib/boutique/facettes'
import { rayonIndexable } from '@/lib/boutique/indexable'

// @cdc boutique — page fille du rayon croquettes (une requête, une page). Indexée au-delà du seuil (lib/boutique/indexable.ts).

export const revalidate = 3600
export const dynamicParams = false
type Props = { params: Promise<{ facette: string }> }

export function generateStaticParams() {
  return FACETTES.map((f) => ({ facette: f.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = facetteBySlug((await params).facette)
  if (!f) return {}
  const list = await croquettesDe(f)
  const n = list.length
  return {
    title: { absolute: fill(f.title, n, prixDes(list)) },
    description: f.description,
    alternates: { canonical: `https://www.toutou-gourmet.com${BOUTIQUE_PATH}/${f.slug}` },
    robots: { index: rayonIndexable(list), follow: true },
  }
}

export default async function FacetteCroquettes({ params }: Props) {
  const f = facetteBySlug((await params).facette)
  if (!f) notFound()
  return <BoutiquePage facette={f} />
}
