import type { Metadata } from 'next'
import { ComplementsPage, complementsTries } from '@/components/boutique/ComplementsPage'
import { COMPLEMENTS, COMPLEMENTS_PATH } from '@/lib/boutique/complements'
import { fill } from '@/lib/boutique/facettes'

// @cdc boutique — rayon compléments (12/12/2026). Non indexé avant validation du propriétaire.

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const n = (await complementsTries()).length
  return {
    title: { absolute: fill(COMPLEMENTS.title, n) },
    description: COMPLEMENTS.description,
    alternates: { canonical: `https://www.toutou-gourmet.com${COMPLEMENTS_PATH}` },
    robots: { index: false, follow: true },
  }
}

export default function Complements() {
  return <ComplementsPage />
}
