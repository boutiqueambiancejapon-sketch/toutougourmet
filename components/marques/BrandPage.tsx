import { brandPath } from '@/data/brands'
import Link from 'next/link'
import { brandOfferLabel, type Brand } from '@/data/brands'
import { BRAND_HUB } from '@/data/brand-hub'
import { sansDoublons } from '@/lib/faq-doublons'
import { brandDescriptions, brandFaqs, brandRecipes, brandVerdicts, fullReviews, relatedComparatifs } from '@/data/brand-content'
import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { FaqItem, FaqList } from '@/components/article/Faq'
import { frTypo } from '@/lib/utils'
import { getPromoPage, promoPath } from '@/data/promo-codes'
import { compactDiscount, shortDiscount, isOfferSlug } from '@/data/partner-discounts'
import { BrandHero, BrandIdentity } from './BrandHero'
import { BrandPresentation, BrandProsCons, BrandRecipes } from './BrandDetails'
import { AutresFiches, BrandHub } from './BrandHub'
import { BrandVerdict } from './BrandVerdict'
import { StickyOffer } from '@/components/blog/StickyOffer'
import { RecettesPartenaire } from '@/components/promo/RecettesPartenaire'
import { DogChefExtras } from './DogChefExtras'
import { STOP_BRAND_PAGE } from '@/lib/sticky-cta-config'

// @cdc 04-pages — fiche marque V2 (/chien/marque/[slug]) : en-tête, bande encre d'identité,
// présentation, points forts et limites, recettes, un seul CTA principal, FAQ, liens utiles.
// JSON-LD : FAQPage + Brand. Une marque n'est pas un produit : le Product reste aux fiches du scanner.

const SITE = 'https://www.toutou-gourmet.com'

// @cdc 04-pages — « code promo » retiré du titre de ces fiches, qui passaient devant /codes-promo/<marque> (SEO 2026-11-25).
// En échange, un lien visible vers la page code promo en haut de la fiche.
export const NO_PROMO_IN_TITLE = ['franklin', 'elmut', 'dog-chef', 'dogfy-diet', 'ultra-premium-direct']

export function BrandPage({ brand }: { brand: Brand }) {
  // Une question déjà traitée par une section de la page (data/brand-hub.ts) ne revient pas dans la FAQ (2026-11-07).
  const faqs = sansDoublons(brandFaqs[brand.slug] ?? [], (BRAND_HUB[brand.slug]?.sections ?? []).map((x) => x.h2))
  const verdict = brandVerdicts[brand.slug] ?? brand.tagline
  // Page « code promo » du partenaire, en tête : c'est le lien le plus cherché (« code promo X »).
  const promo = isOfferSlug(brand.slug) && getPromoPage(brand.slug) ? [{ href: promoPath(brand.slug), label: `Code promo ${brand.name} : ${shortDiscount(brand.slug)}, mode d'emploi` }] : []
  const links = [
    ...promo,
    ...(fullReviews[brand.slug] ? [fullReviews[brand.slug]] : []),
    ...(relatedComparatifs[brand.slug] ?? []).map((c) => ({ href: `${brandPath(c.slug)}`, label: c.label })),
    { href: '/comparateur', label: 'Comparer les 6 marques' },
    { href: '/chien/marque', label: 'Quelle marque pour ton chien ?' },
  ]
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const brandSchema = {
    '@context': 'https://schema.org',
    '@type': 'Brand',
    '@id': `${SITE}${brandPath(brand.slug)}#marque`,
    name: brand.name,
    description: brand.tagline,
    url: `${SITE}${brandPath(brand.slug)}`,
    ...(brand.logo ? { logo: `${SITE}${brand.logo}` } : {}),
  }

  return (
    <>
      {faqs.length > 0 ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema) }} />

      <div className="v2 mx-auto flex max-w-page flex-col gap-12 px-4 pt-6 pb-24 md:px-8 md:pt-10">
        <div className="flex flex-col gap-6">
          <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Guides', href: '/chien' }, { label: 'Marques', href: '/chien/marque' }, { label: brand.name }]} />
          <BrandHero brand={brand} />
          <BrandIdentity brand={brand} />
          {promo.length > 0 && isOfferSlug(brand.slug) && NO_PROMO_IN_TITLE.includes(brand.slug) ? (
            <p className="m-0">
              <Link href={promo[0].href} className="font-semibold text-orange-ink underline underline-offset-4 hover:text-ink">{frTypo(`Tu cherches la remise ? Code promo ${brand.name} : ${shortDiscount(brand.slug)} →`)}</Link>
            </p>
          ) : null}
        </div>
        <BrandPresentation brand={brand} paragraphs={brandDescriptions[brand.slug] ?? []} />
        <BrandProsCons brand={brand} />
        {/* @cdc seo — prix, avis négatifs et résiliation avant les recettes : ce sont les requêtes de la page (02/01/2027). */}
        <BrandHub brand={brand} recettesAilleurs={isOfferSlug(brand.slug)} />
        <BrandRecipes brand={brand} recipes={brandRecipes[brand.slug] ?? []} />
        {/* @cdc seo — page mère de la marque (20/12/2026) : la note de chaque recette, chacune reliée à sa fiche. */}
        {isOfferSlug(brand.slug) ? (
          <RecettesPartenaire
            brandName={brand.name}
            max={12}
            title={`Quelle note pour chaque recette ${brand.name} ?`}
            intro={`Chaque recette ${brand.name} notée sur 100 d'après son étiquette, de la mieux notée à la moins bien notée. Le nom ouvre sa fiche complète.`}
          />
        ) : null}
        {brand.slug === 'dog-chef' ? <DogChefExtras /> : null}
        {isOfferSlug(brand.slug) ? <AutresFiches brand={brand} max={12} /> : null}
        <BrandVerdict brand={brand} verdict={frTypo(verdict)} />

        {faqs.length > 0 ? (
          <section aria-labelledby="faq" className="flex max-w-prose flex-col gap-2">
            <h2 id="faq" className="m-0 font-display text-2xl font-black text-ink md:text-3xl">Questions fréquentes sur {brand.name}</h2>
            <FaqList>
              {faqs.map((f) => (
                <FaqItem key={f.q} question={frTypo(f.q)}>
                  <p className="m-0">{frTypo(f.a)}</p>
                </FaqItem>
              ))}
            </FaqList>
          </section>
        ) : null}

        <nav aria-label="Pour aller plus loin" className="flex flex-col gap-3">
          <h2 className="m-0 font-display text-xl font-black text-ink">Pour aller plus loin</h2>
          <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold text-orange-ink underline underline-offset-4 hover:text-ink">{frTypo(l.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {brand.stockNote ? null : <StickyOffer brandName={brand.name} href={brand.affiliateUrl} offer={(isOfferSlug(brand.slug) ? compactDiscount(brand.slug) : null) ?? brandOfferLabel(brand)} stopAt={STOP_BRAND_PAGE} />}
    </>
  )
}
