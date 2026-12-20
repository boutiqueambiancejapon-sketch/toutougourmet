import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AccessoiresRayon } from '@/components/boutique/AccessoiresPage'
import { ACCESSOIRES_PATH, RAYONS_ACCESSOIRES, rayonAccessoire } from '@/lib/boutique/accessoires'
import { fill } from '@/lib/boutique/facettes'
import { accessoiresDe } from '@/lib/server/accessoires'
import { rayonIndexable } from '@/lib/boutique/indexable'

// @cdc boutique — rayon d'accessoires (boîte, distributeur, gamelles, tapis de léchage, jouet à remplir, fontaine, pochette). Indexé au-delà du seuil (lib/boutique/indexable.ts).

export const revalidate = 3600
export const dynamicParams = false
type Props = { params: Promise<{ rayon: string }> }

export function generateStaticParams() {
  return RAYONS_ACCESSOIRES.map((r) => ({ rayon: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = rayonAccessoire((await params).rayon)
  if (!r) return {}
  const list = await accessoiresDe(r.slug)
  return {
    title: { absolute: fill(r.title, list.length) },
    description: r.description,
    alternates: { canonical: `https://www.toutou-gourmet.com${ACCESSOIRES_PATH}/${r.slug}` },
    robots: { index: rayonIndexable(list), follow: true },
  }
}

export default async function Rayon({ params }: Props) {
  const r = rayonAccessoire((await params).rayon)
  if (!r) notFound()
  return <AccessoiresRayon rayon={r} />
}
