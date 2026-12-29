import Link from 'next/link'
import { BreadcrumbNav, type BreadcrumbItem } from '@/components/ui/BreadcrumbNav'
import { Illustration } from '@/components/ui/Illustration'
import type { Breed } from '@/data/breeds'
import { heroFigures, heroName, heroTitle } from '@/lib/race-hero-offres'

// @cdc V3 hub de race — haut de page « question + chiffres » (maquette du 29/12/2026, derrière RACE_HERO_OFFRES) :
// H1 en question, deux phrases chiffrées tirées des données du site (poids de data/breeds.ts, ration de lib/calculators.ts,
// prix de départ de data/dogchef-grid.ts), deux boutons, puis les offres juste en dessous. Chiffre absent : phrase sans lui.

export const OFFERS_ID = 'offres'

function intro(breed: Breed): string {
  const f = heroFigures(breed)
  const name = heroName(breed)
  const first = `Un ${name} adulte pèse de ${f.weight}.`
  if (!f.kibble) return first
  const fresh = f.freshMonth ? `, ou un repas frais Dog Chef dès ${f.freshMonth} € par mois` : ''
  return `${first} Il mange environ ${f.kibble} de croquettes par jour${fresh}.`
}

interface Props {
  breed: Breed
  breadcrumb: BreadcrumbItem[]
  coverSlot: string
}

export function BreedOffersHero({ breed, breadcrumb, coverSlot }: Props) {
  const { mid } = heroFigures(breed)
  return (
    <header className="v2 flex flex-col gap-3">
      <BreadcrumbNav items={breadcrumb} />
      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[minmax(0,1fr)_260px] md:gap-8">
        <div className="flex min-w-0 flex-col gap-3">
          <h1 className="m-0 font-display text-[clamp(1.6rem,3vw,2.1rem)] font-black leading-[1.12] tracking-tight text-ink [text-wrap:balance]">{heroTitle(breed)}</h1>
          <p className="m-0 max-w-[60ch] text-base leading-relaxed text-ink-2">{intro(breed)}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <a href={`#${OFFERS_ID}`} className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-control bg-orange px-5 sm:flex-none text-base font-bold text-ink no-underline hover:underline">
              Voir les offres
            </a>
            <Link href={mid ? `/outils/ration?poids=${mid}` : '/outils/ration'} className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-control border border-ink bg-paper px-5 sm:flex-none text-base font-bold text-ink no-underline hover:underline">
              Calculer sa ration
            </Link>
          </div>
        </div>
        <div className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-hero md:block">
          <Illustration slot={coverSlot} alt={`Photo : ${breed.name}`} fill priority sizes="260px" className="!rounded-none" />
        </div>
      </div>
    </header>
  )
}
