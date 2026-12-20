import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getActu, getAllActus } from '@/lib/actualites'
import { getAllArticles, extractTldr, stripTldr, unSeulEncadre, estimateReadTime, extractFaqs, type Article } from '@/lib/mdx'
import { formatDate } from '@/lib/utils'
import { ArticleLayout } from '@/components/blog/ArticleLayout'
import { StickyOffer } from '@/components/blog/StickyOffer'
import { articleMdxComponents } from '@/components/mdx/article-components'
import { remarkFormula } from '@/lib/remark-formula'
import { signupInvitePlugins } from '@/lib/article-signup'
import { compactDiscount, partnerSlugFromName } from '@/data/partner-discounts'
import { DEFAULT_AUTHOR } from '@/data/authors'
import { ActusOptin } from '@/components/actualites/ActusOptin'

// @cdc actualites — même gabarit et même CRO que les articles de blog (propriétaire, 02/12/2026 : « même template,
// même CRO, juste on le met dans actualité ») ; seules changent l'adresse et l'image propre 1200 × 675 (Discover).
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

export default async function ActuPage({ params }: Props) {
  const a = getActu((await params).slug)
  if (!a) notFound()
  const f = a.frontmatter, url = `${SITE}/actualites/${a.slug}`
  const article: Article = {
    slug: a.slug, content: a.content, rawContent: a.content,
    frontmatter: { title: f.title, description: f.description, date: f.date, updatedAt: f.updatedAt ?? f.date, category: 'Actualités', categorySlug: 'actualites', tags: f.tags, image: f.image, author: DEFAULT_AUTHOR.name },
  }
  const tldr = extractTldr(a.content)
  const faqs = extractFaqs(a.content)
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'NewsArticle', headline: f.title, description: f.description,
      image: [{ '@type': 'ImageObject', url: `${SITE}${f.image}`, width: 1200, height: 675 }],
      mainEntityOfPage: { '@type': 'WebPage', '@id': url, primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${f.image}` } },
      datePublished: f.date, dateModified: f.updatedAt ?? f.date,
      author: { '@type': 'Person', name: DEFAULT_AUTHOR.name, url: `${SITE}${DEFAULT_AUTHOR.url}` },
      publisher: { '@type': 'Organization', name: 'Toutou Gourmet', logo: { '@type': 'ImageObject', url: `${SITE}/images/brand/logo.webp` } },
    },
    ...(faqs.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })) }] : []),
  ]
  // Barre collante : le premier partenaire posé dans l'actualité (BrandCTA), avec sa remise confirmée.
  const cta = /<BrandCTA[^>]*brandName="([^"]+)"[^>]*affiliateUrl="([^"]+)"/.exec(a.content)
  const partner = cta ? partnerSlugFromName(cta[1]) : null
  const offer = partner ? compactDiscount(partner) : null
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <ArticleLayout
        article={article}
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Actualités', href: '/actualites' }, { label: f.title }]}
        canonicalUrl={url}
        dateDisplay={formatDate(f.updatedAt ?? f.date)}
        readTime={estimateReadTime(a.content)}
        tldrItems={tldr}
        allArticles={getAllArticles()}
        categorySlug="actualites"
        coverImage={{ src: f.image, alt: f.imageAlt }}
        categoryLink={{ href: '/actualites', label: 'Actualités' }}
      >
        <MDXRemote
          source={unSeulEncadre(stripTldr(a.content))}
          components={articleMdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm, remarkFormula, ...signupInvitePlugins({ slug: a.slug, categorySlug: 'actualites', verdict: undefined, hasBreed: false })] } }}
        />
        {f.sources && f.sources.length > 0 && (
          <>
            <h2>Sources</h2>
            <ul className="[overflow-wrap:anywhere]">{f.sources.map((s) => <li key={s}>{s}</li>)}</ul>
          </>
        )}
        <div className="not-prose mt-10"><ActusOptin /></div>
      </ArticleLayout>
      {cta && offer ? <StickyOffer brandName={cta[1]} href={cta[2]} offer={offer} stopAt='[data-cta^="brand"]' /> : null}
    </>
  )
}
