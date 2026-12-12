import type { Metadata } from 'next'
import { BoutiquePage, croquettesDe } from '@/components/boutique/BoutiquePage'
import { BOUTIQUE_PATH, HUB, fill } from '@/lib/boutique/facettes'

// @cdc boutique — rayon « Croquettes pour chien » (12/12/2026). Non indexé tant que le propriétaire n'a pas validé en ligne.

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const n = (await croquettesDe(null)).length
  return {
    title: { absolute: fill(HUB.title, n) },
    description: HUB.description,
    alternates: { canonical: `https://www.toutou-gourmet.com${BOUTIQUE_PATH}` },
    robots: { index: false, follow: true },
  }
}

export default function CroquettesChien() {
  return <BoutiquePage facette={null} />
}
