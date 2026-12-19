import Link from 'next/link'
import { BREEDS } from '@/data/breeds'
import { RationQuick } from '@/components/tools/RationQuick'
import { CARNET_PATH } from '@/components/rail/rail-links'
import type { FoodVerdict } from '@/lib/food-verdicts'
import type { RankedRecipe } from '@/lib/server/rankings'
import { HomeChiffres } from './HomeChiffres'
import { HomeProfil } from './HomeProfil'
import { HomeToolbox } from './HomeToolbox'
import { MangerPane, ScannerPane } from './ToolboxPanes'

// @cdc V3 accueil — haut de page (maquette da-home.html, validée le 19/12/2026) : H1, accroche et bouton du test,
// chiffres réels qui défilent, profil du chien (ordinateur), et à droite les chiens détourés penchés sur la boîte
// à outils à trois onglets. Texte indexable rendu côté serveur ; seuls les onglets et l'outil sont des îlots client.
// Animations : entrée du titre en CSS (.tg-entree), coupée par prefers-reduced-motion.

export function HomeHeroV3({ recipes, foods, foodCount }: { recipes: RankedRecipe[]; foods: FoodVerdict[]; foodCount: number }) {
  const chiffres = [
    { n: recipes.length, label: 'aliments notés' },
    { n: foodCount, label: 'aliments « peut-il manger » vérifiés' },
    { n: BREEDS.length, label: 'races suivies' },
  ]
  return (
    <section className="v2 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-x-12">
      <div className="flex flex-col gap-4">
        <h1 className="tg-entree m-0 font-display text-[clamp(2.4rem,5.4vw,4rem)] font-black leading-[1.02] tracking-tight text-ink">
          Bien nourrir ton <span className="tg-marker rounded-box bg-rose pr-0.5 pl-2">chien</span>, sans deviner.
        </h1>
        <p className="tg-entree m-0 max-w-[560px] text-lg leading-relaxed text-ink-2 [animation-delay:.12s]">
          Il fixe ton assiette avec ses yeux de chien battu ? Avant de céder, vérifie ici combien de grammes il lui faut et ce qu&apos;il a le droit de manger. <strong className="text-ink">Chaque chiffre renvoie à son étude.</strong>
        </p>
        <div className="tg-entree flex flex-col items-start gap-2.5 [animation-delay:.24s]">
          <Link
            href="/quiz"
            data-cta="home-quiz"
            className="inline-flex min-h-12 max-w-full items-center whitespace-nowrap rounded-control bg-orange px-5 py-3 text-base font-bold text-ink no-underline shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
          >
            Faire le test de mon chien&nbsp;→
          </Link>
          <Link
            href={CARNET_PATH}
            data-cta="home-carnet"
            className="inline-flex min-h-[46px] items-center whitespace-nowrap rounded-control border-[1.5px] border-ink bg-paper px-5 font-bold text-ink no-underline lg:hidden"
          >
            Créer le profil de mon chien
          </Link>
          <p className="m-0 text-[13.5px] text-ink-2 lg:hidden">Gratuit, sans application.</p>
        </div>
        <div className="mt-3">
          <HomeChiffres chiffres={chiffres} />
        </div>
        <HomeProfil compact className="mt-4 hidden lg:grid" />
      </div>
      <div className="lg:self-start">
        <HomeToolbox
          tabs={[
            { id: 'ration', label: 'Sa ration', pane: <RationQuick headingId="ration-accueil" bare /> },
            { id: 'scanner', label: 'Scanner', pane: <ScannerPane list={recipes} /> },
            { id: 'manger', label: 'Peut-il manger ?', pane: <MangerPane foods={foods} foodCount={foodCount} /> },
          ]}
        />
      </div>
    </section>
  )
}
