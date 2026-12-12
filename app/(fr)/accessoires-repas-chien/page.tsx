import type { Metadata } from 'next'
import { AccessoiresAccueil } from '@/components/boutique/AccessoiresPage'
import { ACCESSOIRES_PATH } from '@/lib/boutique/accessoires'

// @cdc boutique — accueil des accessoires des repas (12/12/2026). Non indexé avant validation du propriétaire.

export const revalidate = 3600
export const metadata: Metadata = {
  title: { absolute: 'Accessoires repas du chien : boîtes, gamelles, distributeurs' },
  description: 'Boîtes à croquettes, distributeurs, gamelles anti-glouton et pochettes à friandises comparés sur leurs critères et leur prix Amazon du jour.',
  alternates: { canonical: `https://www.toutou-gourmet.com${ACCESSOIRES_PATH}` },
  robots: { index: false, follow: true },
}

export default function Accessoires() {
  return <AccessoiresAccueil />
}
