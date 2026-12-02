import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { actusByTag, allTags } from '@/lib/actualites'
import { ActuCard } from '@/components/actualites/ActuCard'

// @cdc actualites — pages de tags : pour naviguer, jamais indexées (pas de pages pauvres dans Google).
export const revalidate = 3600
interface Props { params: Promise<{ tag: string }> }

export function generateStaticParams() {
  return allTags().map((t) => ({ tag: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params
  const t = allTags().find((x) => x.slug === tag)
  return { title: t ? `Actualités : ${t.label}` : 'Actualités', robots: { index: false, follow: true } }
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params
  const t = allTags().find((x) => x.slug === tag)
  const actus = actusByTag(tag)
  if (!t || actus.length === 0) notFound()
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-10 px-4 pt-6 pb-16 md:px-8 md:pt-10">
      <h1 className="m-0 font-display text-3xl font-black text-ink">Actualités : {t.label}</h1>
      <div className="grid gap-10 md:grid-cols-2">{actus.map((a) => <ActuCard key={a.slug} actu={a} />)}</div>
    </div>
  )
}
