import type { Metadata } from 'next'
import { ComplementsPage, complementsTries } from '@/components/boutique/ComplementsPage'
import { COMPLEMENTS, COMPLEMENTS_PATH } from '@/lib/boutique/complements'
import { fill } from '@/lib/boutique/facettes'
import { rayonIndexable } from '@/lib/boutique/indexable'

// @cdc boutique — rayon compléments (12/12/2026). Indexé au-delà du seuil (lib/boutique/indexable.ts).

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const list = await complementsTries()
  const n = list.length
  return {
    title: { absolute: fill(COMPLEMENTS.title, n) },
    description: COMPLEMENTS.description,
    alternates: { canonical: `https://www.toutou-gourmet.com${COMPLEMENTS_PATH}` },
    robots: { index: rayonIndexable(list), follow: true },
  }
}

export default function Complements() {
  return <ComplementsPage />
}
