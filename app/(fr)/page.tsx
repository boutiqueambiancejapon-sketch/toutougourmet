import type { Metadata } from 'next'
import Link from 'next/link'
import { HomeHeroV3 } from '@/components/home-v3/HomeHeroV3'
import { HomeProfil } from '@/components/home-v3/HomeProfil'
import { HomeDogChef, HomeTempsFort } from '@/components/home-v3/HomeBandeaux'
import { HomeBreeds } from '@/components/home-v2/HomeBreeds'
import { HomeBrands } from '@/components/home-v2/HomeBrands'
import { HomeBoutique } from '@/components/home-v2/HomeBoutique'
import { HomeClassements } from '@/components/home-v2/HomeClassements'
import { HomePromos } from '@/components/home-v2/HomePromos'
import { HomeThemes } from '@/components/home-v2/HomeThemes'
import { ArticleTile } from '@/components/article/ArticleTile'
import { GuideOffer } from '@/components/guide/GuideOffer'
import { bookSummary } from '@/lib/guide/book'
import { getAllArticles } from '@/lib/mdx'
import { getFoodVerdicts } from '@/lib/food-verdicts'
import { rankedRecipes } from '@/lib/server/rankings'

export const metadata: Metadata = {
  // absolute : la page est sous le groupe (fr), le gabarit « %s | Toutou Gourmet » du
  // layout racine s'appliquerait. En V1 il ne s'appliquait pas (même segment) : on garde ce titre.
  title: { absolute: 'Toutou Gourmet : bien nourrir son chien, calculs et guides' },
  description:
    'Ration en grammes et aliments à éviter, race par race : plus de 350 guides sourcés et des calculateurs gratuits pour nourrir ton chien.',
  alternates: { canonical: 'https://www.toutou-gourmet.com' },
}

// @cdc V3 accueil — ordre de la maquette da-home.html (validée le 19/12/2026) : haut de page avec la boîte à outils,
// temps fort de saison (lib/temps-fort.ts), profil du chien (mobile ; sur ordinateur il est dans le haut de page),
// boutique, classements, Dog Chef, promos, races, derniers guides, thèmes, marques, guide de la gamelle.
// Textes indexables rendus côté serveur ; chiffres et temps fort recalculés chaque heure.
export const revalidate = 3600

export default async function HomePage() {
  const articles = getAllArticles()
  const foods = getFoodVerdicts()
  const recipes = await rankedRecipes()
  const summary = bookSummary()
  const latest = [...articles]
    .sort((a, b) => (b.frontmatter.updatedAt || b.frontmatter.date).localeCompare(a.frontmatter.updatedAt || a.frontmatter.date))
    .slice(0, 3)

  return (
    <div className="v2 flex flex-col gap-14 pb-16">
      <div className="mx-auto flex w-full max-w-page flex-col gap-14 px-4 pt-6 md:px-8 md:pt-10">
        <HomeHeroV3 recipes={recipes} foods={foods} foodCount={summary.foodCount} />
        <HomeTempsFort />
        <HomeProfil className="lg:hidden" />
        <HomeBoutique />
        <HomeClassements />
        <HomeDogChef />
        <HomePromos />
        <HomeBreeds />
        <section aria-labelledby="derniers-guides" className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="derniers-guides" className="m-0 font-display text-2xl font-black text-ink">Tout juste publiés</h2>
            <Link href="/chien" className="text-sm font-semibold text-orange-ink no-underline hover:underline">Tous les guides →</Link>
          </div>
          <ul role="list" className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
            {latest.map((a) => (
              <li key={a.slug} className="tg-tuile">
                <ArticleTile article={a} />
              </li>
            ))}
          </ul>
        </section>
        <HomeThemes />
      </div>
      <HomeBrands />
      <div className="mx-auto flex w-full max-w-page flex-col gap-14 px-4 md:px-8">
        <GuideOffer place="accueil" summary={summary} className="" />
        <p className="m-0 text-sm text-ink-2">Les conseils de ce site ne remplacent pas une consultation vétérinaire.</p>
      </div>
    </div>
  )
}
