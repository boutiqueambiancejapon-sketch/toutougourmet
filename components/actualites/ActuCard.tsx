// @cdc actualites — carte d'une actualité : image 16:9 propre à l'article, titre, date, tags.
import Image from 'next/image'
import Link from 'next/link'
import type { Actu } from '@/lib/actualites'
import { tagSlug } from '@/lib/actualites'

const fmt = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'Europe/Paris' })

export function ActuCard({ actu, first = false }: { actu: Actu; first?: boolean }) {
  const { slug, frontmatter: f } = actu
  return (
    <article className="flex flex-col gap-3">
      <Link href={`/actualites/${slug}`} className="block overflow-hidden rounded-2xl bg-bg-surface-2">
        <Image src={f.image} alt={f.imageAlt} width={1200} height={675} priority={first} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
      </Link>
      <p className="m-0 text-sm text-ink-3">
        <time dateTime={f.date}>{fmt(f.date)}</time>
        {f.tags.slice(0, 2).map((t) => <span key={t}> · <Link href={`/actualites/tag/${tagSlug(t)}`} className="text-ink-2 underline-offset-2 hover:underline">{t}</Link></span>)}
      </p>
      <h2 className="m-0 font-display text-xl font-black leading-snug text-ink">
        <Link href={`/actualites/${slug}`} className="hover:underline">{f.title}</Link>
      </h2>
      <p className="m-0 leading-relaxed text-ink-2">{f.description}</p>
    </article>
  )
}
