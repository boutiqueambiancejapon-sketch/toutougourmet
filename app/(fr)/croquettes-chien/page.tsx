import type { Metadata } from 'next'
import { BoutiquePage, croquettesDe, prixDes } from '@/components/boutique/BoutiquePage'
import { BOUTIQUE_PATH, HUB, fill } from '@/lib/boutique/facettes'
import { rayonIndexable } from '@/lib/boutique/indexable'

// @cdc boutique — rayon « Croquettes pour chien » (12/12/2026), ouvert à Google le 13/12 (seuil lib/boutique/indexable.ts).

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const list = await croquettesDe(null)
  const n = list.length
  return {
    title: { absolute: fill(HUB.title, n, prixDes(list)) },
    description: HUB.description,
    alternates: { canonical: `https://www.toutou-gourmet.com${BOUTIQUE_PATH}` },
    robots: { index: rayonIndexable(list), follow: true },
  }
}

export default function CroquettesChien() {
  return <BoutiquePage facette={null} />
}
