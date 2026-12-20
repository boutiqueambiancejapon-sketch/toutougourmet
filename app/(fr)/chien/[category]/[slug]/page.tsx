import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import {
  getAllArticles,
  getArticleBySlug,
  extractTldr,
  stripTldr,
  unSeulEncadre,
  extractClassement,
  estimateReadTime,
  extractFaqs,
} from '@/lib/mdx'
import { formatDate } from '@/lib/utils'
import { StickyCta } from '@/components/blog/StickyCta'
import { StickyCtaDouble } from '@/components/blog/StickyCtaDouble'
import { StickyOffer } from '@/components/blog/StickyOffer'
import { getStickyCtaForArticle, getStickyOffer, stickyAllowed } from '@/lib/sticky-cta-config'
import { getMidCta } from '@/lib/mid-cta'
import { remarkMidCta } from '@/lib/remark-mid-cta'
import { profilDuSatellite, profilParPage } from '@/lib/cluster-croquettes'
import { FilleCroquettes } from '@/components/cluster/ClusterCroquettes'
import { remarkFormula } from '@/lib/remark-formula'
import { MidArticleCta } from '@/components/article/MidArticleCta'
import { ArticleLayout, ArticleTldr } from '@/components/blog/ArticleLayout'
import { isUrgentPage, remarkUrgentFirst } from '@/lib/remark-urgent-first'
import { getCategoryBySlug } from '@/data/categories'
import { getArticleSlot } from '@/components/blog/blog-categories'
import { getSlotPath, resolveSlot } from '@/data/image-utils'
import { DEFAULT_AUTHOR } from '@/data/authors'
import { articleMdxComponents } from '@/components/mdx/article-components'
import { Classement } from '@/components/article/Classement'
import type { SegmentSlug } from '@/lib/scanner/rankings'
import rehypeAutolinkTerms from '@/lib/rehype-autolink-terms'
import { AUTOLINK_DICTIONARY } from '@/lib/autolink-dictionary'
import remarkGfm from 'remark-gfm'
import { signupInvitePlugins } from '@/lib/article-signup'
import { guideTopPlugins } from '@/lib/remark-guide-top'
import { getBreedForArticle } from '@/data/breeds'
import { articlesDeRace, remarkRaceArticles } from '@/lib/race-articles'
import { RaceArticles } from '@/components/race/RaceArticles'
import { BreedHubLayout } from '@/components/race/hub/BreedHubLayout'
import { answerCardFor, answerCardPath, ANSWER_CARD_SIZE } from '@/lib/answer-card'

interface Props {
  params: Promise<{ category: string; slug: string }>
}

const SITE_URL = 'https://www.toutou-gourmet.com'

/**
 * Construit l'URL absolue de l'image cover pour un article — manifest-aware.
 * - Cherche le slot dans le manifest pour utiliser le bon ext (.webp / .jpeg)
 * - Fallback sur la convention historique `.webp` si le slot n'est pas déclaré
 */
function getArticleImageUrl(slug: string, category: string): string {
  const slotId = getArticleSlot(slug, category)
  const slot = resolveSlot(slotId)
  const path = slot
    ? getSlotPath(slot)
    : `/images/${slotId.startsWith('breed-') ? 'breeds' : 'articles'}/${slotId}.webp`
  return `${SITE_URL}${path}`
}

export async function generateStaticParams() {
  return getAllArticles()
    .filter((a) => a.frontmatter.categorySlug)
    .map((a) => ({ category: a.frontmatter.categorySlug, slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  const { frontmatter } = article
  const canonical = `${SITE_URL}/chien/${frontmatter.categorySlug}/${slug}`
  // og:image et twitter:image : générés par opengraph-image.tsx (miniature A1, ou carte réponse des pages « peut-il manger »)
  return {
    // @cdc seo — sans le suffixe « | Toutou Gourmet » quand il ferait dépasser 60 caractères
    title: frontmatter.title.length > 42 ? { absolute: frontmatter.title } : frontmatter.title,
    description: frontmatter.description,
    alternates: { canonical },
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.description,
      url: canonical,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: frontmatter.title,
      description: frontmatter.description,
    },
  }
}

export default async function ArticleCategoryPage({ params }: Props) {
  const { category, slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()
  // @cdc seo — un article demandé sous la mauvaise rubrique (ancien lien, rubrique déplacée)
  // redirige en 308 vers sa vraie adresse au lieu d'afficher une 404.
  if (article.frontmatter.categorySlug !== category) {
    permanentRedirect(`/chien/${article.frontmatter.categorySlug}/${slug}`)
  }

  const allArticles = getAllArticles()
  const cat = getCategoryBySlug(category)
  const { frontmatter, content, rawContent } = article
  const breed = getBreedForArticle(slug)
  // @cdc CRO compte (maquette 3A) — encart compte avant la FAQ, selon le sujet (lib/article-signup).
  const guidePlugins = guideTopPlugins({ slug, categorySlug: category, verdict: frontmatter.verdict })
  const signupPlugins = signupInvitePlugins({
    slug,
    categorySlug: category,
    verdict: frontmatter.verdict,
    hasBreed: Boolean(breed),
  })
  const canonicalUrl = `${SITE_URL}/chien/${category}/${slug}`
  const articleImageUrl = getArticleImageUrl(slug, frontmatter.category)
  const tldrItems = extractTldr(rawContent)
  const readTime = estimateReadTime(rawContent)
  // @cdc 06-seo — carte réponse (pages « peut-il manger ») : première image de l'article en ImageObject.
  const answer = answerCardFor(article)
  const answerImage = answer ? {
    '@type': 'ImageObject',
    url: `${SITE_URL}${answerCardPath(answer)}`,
    contentUrl: `${SITE_URL}${answerCardPath(answer)}`,
    width: ANSWER_CARD_SIZE.width,
    height: ANSWER_CARD_SIZE.height,
    caption: answer.alt,
    representativeOfPage: true,
  } : null

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: frontmatter.title,
    description: frontmatter.description,
    image: answerImage ? [answerImage, articleImageUrl] : [articleImageUrl],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Person',
      name: DEFAULT_AUTHOR.name,
      url: `${SITE_URL}${DEFAULT_AUTHOR.url}`,
    },
    datePublished: frontmatter.date,
    dateModified: frontmatter.updatedAt || frontmatter.date,
    publisher: {
      '@type': 'Organization',
      name: 'Toutou Gourmet',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/brand/logo.webp` },
    },
  }

  const faqs = extractFaqs(rawContent)
  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  } : null

  // ── Product + Review + AggregateRating ──────────────────────
  // Injecté uniquement si frontmatter.review est présent (articles avis-*).
  // Conformité Google Search Central « Review snippet » : l'AggregateRating
  // doit refléter des avis réels et vérifiables affichés sur la même page.
  const review = frontmatter.review
  const productSchema = review ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: review.productName,
    image: [articleImageUrl],
    description: frontmatter.description,
    brand: { '@type': 'Brand', name: review.brand },
    ...(review.productUrl ? { url: review.productUrl } : {}),
    ...(review.editorialRating ? {
      review: {
        '@type': 'Review',
        reviewRating: {
          '@type': 'Rating',
          ratingValue: review.editorialRating,
          bestRating: 10,
        },
        author: {
          '@type': 'Organization',
          name: 'Équipe Toutou Gourmet',
          url: SITE_URL,
        },
        datePublished: frontmatter.date,
      },
    } : {}),
    ...(review.aggregateRating ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: review.aggregateRating.value,
        reviewCount: review.aggregateRating.count,
        bestRating: review.aggregateRating.best ?? 5,
        worstRating: 1,
      },
    } : {}),
  } : null

  // ── Sélection du sticky CTA ─────────────────────────────────
  // Priorité : frontmatter affiliateA+B (double explicite) > affiliateA seul (single explicite)
  // > routing intent-based (getStickyCtaForArticle, slug-aware)
  const explicitDouble = frontmatter.affiliateA && frontmatter.affiliateB
  const explicitSingle = !explicitDouble && frontmatter.affiliateA
  const intentSelection = !explicitDouble && !explicitSingle
    ? getStickyCtaForArticle(frontmatter.category, slug)
    : null
  const midCta = getMidCta({
    slug,
    categorySlug: category,
    verdict: frontmatter.verdict,
    hasOwnAffiliate: Boolean(frontmatter.affiliateA),
    ownBrands: [frontmatter.affiliateA?.name, frontmatter.affiliateB?.name].filter((n): n is string => Boolean(n)),
    hasBrandCompare: rawContent.includes('<BreedBrandCompare'),
  })
  // @cdc cro-carte — bandeau collant : pages de choix d'achat sans autre offre visible (lib/sticky-cta-config).
  const showSticky = stickyAllowed({
    categorySlug: category,
    slug,
    rawContent,
    midIsPartner: Boolean(midCta?.button.href.startsWith('http')),
  })
  // @cdc cro-carte — fiche race ou avis qui met une marque en avant : sa barre passe avant les autres.
  const stickyOffer = getStickyOffer({
    categorySlug: category,
    slug,
    rawContent,
    verdict: frontmatter.verdict,
    mainBrand: frontmatter.affiliateA?.name ?? frontmatter.review?.brand,
    twoBrands: Boolean(frontmatter.affiliateB),
    stickyProduct: frontmatter.stickyProduct,
  })
  // @cdc cro-carte — urgence : les gestes d'abord, puis « L'essentiel » ; rien à vendre, même si le MDX pose une offre.
  const urgent = isUrgentPage({ slug, categorySlug: category, verdict: frontmatter.verdict })
  // @cdc 04-pages — hub de race : « Tous nos articles sur le {race} » avant la FAQ (lib/race-articles.ts).
  const raceGroupes = breed ? articlesDeRace(breed, allArticles, slug) : []
  const mdxComponents = {
    ...articleMdxComponents,
    ...(breed && raceGroupes.length ? { RaceArticles: () => <RaceArticles breed={breed} groupes={raceGroupes} /> } : {}),
    ...(midCta ? { MidCta: () => <MidArticleCta cta={midCta} /> } : {}),
    ...(urgent ? { UrgentTldr: () => <ArticleTldr items={tldrItems} />, BrandCTA: () => null, BreedBrandCompare: () => null } : {}),
  }

  const classement = extractClassement(content)
  const hasSticky = Boolean(stickyOffer) || (showSticky && Boolean(explicitDouble || explicitSingle || intentSelection?.kind === 'single'))

  const profilCluster = profilParPage(`/chien/${category}/${slug}`)
  const satellite = profilCluster ? undefined : profilDuSatellite(`/chien/${category}/${slug}`)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {productSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      )}

      {breed && category === 'race' ? (
        // @cdc V3 hub de race (maquette public.html#race) : même adresse, même titre, même H1, texte de l'article gardé.
        <BreedHubLayout
          article={article}
          breed={breed}
          breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Races', href: '/chien/race' }, { label: breed.name }]}
          dateDisplay={formatDate(frontmatter.updatedAt || frontmatter.date)}
          readTime={readTime}
          tldrItems={tldrItems}
          hasRaceArticles={raceGroupes.length > 0}
          mobileBar={!hasSticky}
        >
          <MDXRemote
            source={unSeulEncadre(stripTldr(classement.content))}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm, remarkFormula, ...(midCta ? [remarkMidCta] : []), ...signupPlugins, ...guidePlugins, ...(urgent ? [remarkUrgentFirst] : []), ...(raceGroupes.length ? [remarkRaceArticles] : [])],
                rehypePlugins: [
                  [rehypeAutolinkTerms, { terms: AUTOLINK_DICTIONARY, maxTotal: 3 }],
                ],
              },
            }}
          />
        </BreedHubLayout>
      ) : (
        <ArticleLayout
          article={article}
          breadcrumb={[
            { label: 'Accueil', href: '/' },
            { label: 'Guides', href: '/chien' },
            ...(cat ? [{ label: cat.label, href: `/chien/${category}` }] : []),
            { label: frontmatter.title },
          ]}
          canonicalUrl={canonicalUrl}
          dateDisplay={formatDate(frontmatter.updatedAt || frontmatter.date)}
          readTime={readTime}
          tldrItems={tldrItems}
          allArticles={allArticles}
          currentSlug={slug}
          categorySlug={category}
          mobileBar={!hasSticky}
          classementBefore={profilCluster || satellite || (classement.segment && classement.beforeTldr) ? <>{profilCluster ? <FilleCroquettes profil={profilCluster} /> : satellite ? <FilleCroquettes profil={satellite} satellite /> : null}{classement.segment && classement.beforeTldr ? <Classement segment={classement.segment as SegmentSlug} /> : null}</> : undefined}
          classementAfter={classement.segment && !classement.beforeTldr ? <Classement segment={classement.segment as SegmentSlug} /> : undefined}
        >
          <MDXRemote
            source={unSeulEncadre(stripTldr(classement.content))}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm, remarkFormula, ...(midCta ? [remarkMidCta] : []), ...signupPlugins, ...guidePlugins, ...(urgent ? [remarkUrgentFirst] : []), ...(raceGroupes.length ? [remarkRaceArticles] : [])],
                rehypePlugins: [
                  [rehypeAutolinkTerms, { terms: AUTOLINK_DICTIONARY, maxTotal: 3 }],
                ],
              },
            }}
          />
        </ArticleLayout>
      )}

      {stickyOffer ? (
        <StickyOffer {...stickyOffer} />
      ) : !showSticky ? null : explicitDouble ? (
        <StickyCtaDouble
          eyebrow="Comparer les deux"
          brandA={{ label: `Acheter ${frontmatter.affiliateA!.name}`, href: frontmatter.affiliateA!.url }}
          brandB={{ label: `Acheter ${frontmatter.affiliateB!.name}`, href: frontmatter.affiliateB!.url }}
        />
      ) : explicitSingle ? (
        <StickyCta config={{
          brandName: frontmatter.affiliateA!.name,
          url: frontmatter.affiliateA!.url,
          label: frontmatter.affiliateA!.label ?? `disponible chez ${frontmatter.affiliateA!.badge ?? 'Maxi Zoo'}`,
          badge: frontmatter.affiliateA!.badge,
          badgeColor: frontmatter.affiliateA!.badgeColor,
          code: frontmatter.affiliateA!.code,
          socialProof: frontmatter.affiliateA!.socialProof,
          subButton: frontmatter.affiliateA!.subButton,
          buttonLabel: frontmatter.affiliateA!.buttonLabel,
        }} />
      ) : intentSelection?.kind === 'single' ? (
        <StickyCta config={intentSelection.config} />
      ) : null}
    </>
  )
}
