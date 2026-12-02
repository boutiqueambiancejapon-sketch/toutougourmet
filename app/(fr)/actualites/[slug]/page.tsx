import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getActu, getAllActus, tagSlug } from '@/lib/actualites'
import { articleMdxComponents } from '@/components/mdx/article-components'
import { ActuCard } from '@/components/actualites/ActuCard'
import { ActusOptin } from '@/components/actualites/ActusOptin'
import { DEFAULT_AUTHOR } from '@/data/authors'

// @cdc actualites — article Discover : image propre 1200 × 675 en og:image, primaryImageOfPage et NewsArticle.image.
export const revalidate = 3600
const SITE = 'https://www.toutou-gourmet.com'
interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getAllActus().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getActu((await params).slug)
  if (!a) return {}
  const f = a.frontmatter, url = `${SITE}/actualites/${a.slug}`, img = { url: `${SITE}${f.image}`, width: 1200, height: 675, alt: f.imageAlt }
  return {
    title: f.title.length > 42 ? { absolute: f.title } : f.title,
    description: f.description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title: f.title, description: f.description, images: [img], publishedTime: f.date, modifiedTime: f.updatedAt ?? f.date },
    twitter: { card: 'summary_large_image', title: f.title, description: f.description, images: [img.url] },
  }
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })

export default async function ActuPage({ params }: Props) {
  const a = getActu((await params).slug)
  if (!a) notFound()
  const f = a.frontmatter, url = `${SITE}/actualites/${a.slug}`
  const ld = {
    '@context': 'https://schema.org', '@type': 'NewsArticle', headline: f.title, description: f.description,
    image: [{ '@type': 'ImageObject', url: `${SITE}${f.image}`, width: 1200, height: 675 }],
    mainEntityOfPage: { '@type': 'WebPage', '@id': url, primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${f.image}` } },
    datePublished: f.date, dateModified: f.updatedAt ?? f.date,
    author: { '@type': 'Person', name: DEFAULT_AUTHOR.name, url: `${SITE}${DEFAULT_AUTHOR.url}` },
    publisher: { '@type': 'Organization', name: 'Toutou Gourmet', logo: { '@type': 'ImageObject', url: `${SITE}/images/brand/logo.webp` } },
  }
  const more = getAllActus().filter((x) => x.slug !== a.slug).slice(0, 2)
  return (
    <article className="v2 mx-auto flex max-w-prose flex-col gap-6 px-4 pt-6 pb-16 md:pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Fil d’Ariane" className="text-sm text-ink-3"><Link href="/" className="underline">Accueil</Link> › <Link href="/actualites" className="underline">Actualités</Link></nav>
      <header className="flex flex-col gap-3">
        <h1 className="m-0 font-display text-[clamp(1.8rem,3.4vw,2.4rem)] font-black leading-[1.1] tracking-tight text-ink">{f.title}</h1>
        <p className="m-0 text-lg leading-relaxed text-ink-2">{f.description}</p>
        <p className="m-0 text-sm text-ink-3">
          Par <Link href={DEFAULT_AUTHOR.url} className="underline">{DEFAULT_AUTHOR.name}</Link> · <time dateTime={f.date}>{fmt(f.date)}</time>
          {f.tags.map((t) => <span key={t}> · <Link href={`/actualites/tag/${tagSlug(t)}`} className="underline">{t}</Link></span>)}
        </p>
      </header>
      <Image src={f.image} alt={f.imageAlt} width={1200} height={675} priority sizes="(min-width: 768px) 680px, 100vw" className="h-auto w-full rounded-2xl" />
      <div className="mdx-content">
        <MDXRemote source={a.content} components={articleMdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </div>
      {f.sources && f.sources.length > 0 && (
        <section aria-labelledby="sources" className="text-sm text-ink-3">
          <h2 id="sources" className="m-0 mb-2 text-base font-bold text-ink-2">Sources</h2>
          <ul className="m-0 pl-5">{f.sources.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>
      )}
      <ActusOptin />
      {more.length > 0 && (
        <section aria-labelledby="suite" className="flex flex-col gap-6 border-t border-line pt-8">
          <h2 id="suite" className="m-0 font-display text-2xl font-black text-ink">À lire aussi</h2>
          {more.map((m) => <ActuCard key={m.slug} actu={m} />)}
        </section>
      )}
    </article>
  )
}
