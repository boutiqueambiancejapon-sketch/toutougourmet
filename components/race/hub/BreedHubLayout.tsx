import type { ReactNode } from 'react'
import { ArticleTldr } from '@/components/blog/ArticleLayout'
import { AuthorBox } from '@/components/blog/AuthorBox'
import { getArticleSlot } from '@/components/blog/blog-categories'
import { ArticleMeta, type BreadcrumbItem } from '@/components/article/ArticleHeader'
import { PrenomInvite } from '@/components/cro/PrenomInvite'
import { GuideOffer } from '@/components/guide/GuideOffer'
import { bookSummary } from '@/lib/guide/book'
import { MobileActionBar } from '@/components/rail/MobileActionBar'
import { PageRail } from '@/components/rail/PageRail'
import { RaceFoodSection, RACE_FOOD_ID } from '@/components/race/RaceFoodSection'
import { RaceNear } from '@/components/race/RaceHealthAndNear'
import { DEFAULT_AUTHOR } from '@/data/authors'
import type { Breed } from '@/data/breeds'
import { extractToc, type TocItem } from '@/lib/article-toc'
import { getFoodVerdicts } from '@/lib/food-verdicts'
import type { Article } from '@/lib/mdx'
import { RACE_ARTICLES_ID } from '@/lib/race-articles'
import { breedFoods, prixKgRange } from '@/lib/server/breed-hub'
import { complementsNotes } from '@/lib/server/rankings'
import { breedMidWeight } from '../breed-size'
import { BreedBudget, BreedHealth, BreedNames, BreedSupplements, HUB_IDS } from './BreedBlocks'
import { BreedHero } from './BreedHero'
import { BreedOfferCards } from './BreedOfferCards'
import { BreedOffersHero } from './BreedOffersHero'
import { raceHeroOffresEnabled } from '@/lib/race-hero-offres'
import { BreedRation, BREED_RATION_ID } from './BreedRation'
import { BreedToc } from './BreedToc'
import { BreedTopFoods, BREED_FOODS_ID } from './BreedTopFoods'

// @cdc V3 hub de race (maquette public.html#race, validée le 19/12/2026) : un gabarit pour toutes les races, même adresse,
// même titre et même H1. Blocs courts tirés des données réelles, puis le texte complet de l'article (rien de retiré), qui se
// termine par « Tous nos articles sur la race » et la seule FAQ. Colonne de droite fixe sur ordinateur.

const GUIDE_ID = 'guide-complet'
const FAQ = /questions?\s+fréquentes|faq/i

interface BreedHubLayoutProps {
  article: Article
  breed: Breed
  breadcrumb: BreadcrumbItem[]
  dateDisplay: string
  readTime: number
  tldrItems: string[]
  hasRaceArticles: boolean
  mobileBar: boolean
  children: ReactNode
}

export async function BreedHubLayout({ article, breed, breadcrumb, dateDisplay, readTime, tldrItems, hasRaceArticles, mobileBar, children }: BreedHubLayoutProps) {
  const { frontmatter, slug } = article
  const [foods, supplements] = await Promise.all([breedFoods(breed).catch(() => null), complementsNotes().catch(() => [])])
  const range = foods ? prixKgRange(foods.foods) : null
  const medianKg = range ? Math.round(((range[0] + range[1]) / 2) * 100) / 100 : null
  const faq = extractToc(article.rawContent).find((t) => FAQ.test(t.text))
  const has = { ration: Boolean(breedMidWeight(breed)), budget: Boolean(range && breedMidWeight(breed)), complements: supplements.length > 0, sante: breed.health.length > 0 }
  const toc: TocItem[] = [
    { id: foods ? BREED_FOODS_ID : RACE_FOOD_ID, text: 'Alimentation' },
    ...(has.ration ? [{ id: BREED_RATION_ID, text: 'Ration' }] : []),
    ...(has.complements ? [{ id: HUB_IDS.complements, text: 'Compléments' }] : []),
    ...(has.sante ? [{ id: HUB_IDS.sante, text: 'Santé' }] : []),
    ...(has.budget ? [{ id: HUB_IDS.budget, text: 'Budget' }] : []),
    { id: HUB_IDS.noms, text: 'Noms' },
    { id: GUIDE_ID, text: 'Guide complet' },
    ...(hasRaceArticles ? [{ id: RACE_ARTICLES_ID, text: 'Articles' }] : []),
    ...(faq ? [{ id: faq.id, text: 'Questions' }] : []),
  ]
  const updatedIso = frontmatter.updatedAt || frontmatter.date
  const race = { slug: breed.slug, name: breed.name }
  const meta = <ArticleMeta categorySlug="race" author={DEFAULT_AUTHOR} updatedIso={updatedIso} updatedDisplay={dateDisplay} readTime={readTime} />
  // Maquette du 29/12/2026 : haut de page question + chiffres + offres, seulement pour les races de RACE_HERO_OFFRES.
  const offersTop = raceHeroOffresEnabled(breed.slug) && foods !== null

  return (
    <article className="bg-cream pb-20">
      <div className="mx-auto grid max-w-page grid-cols-1 items-start gap-9 px-4 pt-5 md:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-10">
          {offersTop ? (
            <div className="flex flex-col gap-5">
              <BreedOffersHero breed={breed} breadcrumb={breadcrumb} coverSlot={getArticleSlot(slug, frontmatter.category)} />
              <BreedOfferCards breed={breed} data={foods} />
              <div className="flex flex-col gap-2">{meta}<BreedToc items={toc} /></div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <BreedHero
                breed={breed}
                breadcrumb={breadcrumb}
                title={frontmatter.title}
                answer={frontmatter.description}
                coverSlot={getArticleSlot(slug, frontmatter.category)}
                meta={meta}
              />
              <BreedToc items={toc} />
            </div>
          )}
          <BreedTopFoods breed={breed} data={foods} />
          {/* Mobile : la colonne de droite est masquée, la carte prénom se place sous le premier bloc (mission 127). */}
          <PrenomInvite place="race-prenom" race={race} title={`Tu as un ${breed.name.toLowerCase()} ?`} text="Donne son prénom, puis son poids : sa ration au gramme et ses aliments notés au même endroit." className="lg:hidden" />
          <div className="[&>section]:mt-0"><RaceFoodSection breed={breed} foods={getFoodVerdicts()} max={8} /></div>
          <BreedRation breed={breed} prixKg={medianKg} />
          <BreedSupplements breed={breed} items={supplements} />
          <BreedHealth breed={breed} />
          <BreedBudget breed={breed} range={range} />
          <BreedNames breed={breed} />
          <div className="[&>section]:mt-0"><RaceNear breed={breed} /></div>
          <section aria-labelledby={GUIDE_ID} className="flex flex-col">
            <h2 id={GUIDE_ID} className="v2 m-0 scroll-mt-32 font-display text-[clamp(21px,2.3vw,25px)] font-black leading-tight text-ink">{`L'alimentation du ${breed.name}, en détail`}</h2>
            <div className="mt-4"><ArticleTldr items={tldrItems} /></div>
            <div className="mdx-content mt-6">{children}</div>
            {/* @cdc guide — page race : le guide en fin de texte, seul encart du guide de la page (mission du 20/12/2026). */}
            <GuideOffer place="race-hub" summary={bookSummary()} slug={slug} />
            <AuthorBox author={DEFAULT_AUTHOR} />
          </section>
        </div>
        <PageRail options={{ race, poids: true, dogChef: true }} />
      </div>
      <MobileActionBar race={race.slug} enabled={mobileBar} />
    </article>
  )
}
