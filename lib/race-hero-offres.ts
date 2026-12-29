import { breedMidWeight } from '@/components/race/breed-size'
import { ageRows } from '@/components/race/hub/breed-ration'
import type { Breed } from '@/data/breeds'
import { dogChefRow } from '@/data/dogchef-grid'

// @cdc V3 hub de race — haut de page « question + chiffres + offres » (maquette du 29/12/2026, à valider par le propriétaire).
// Coupé par défaut : la variable RACE_HERO_OFFRES liste les races où il s'affiche (« shiba-inu,beagle » ou « toutes »).
// Sans elle, la page race reste identique à la production.

export function raceHeroOffresEnabled(slug: string): boolean {
  const list = (process.env.RACE_HERO_OFFRES ?? '').split(',').map((s) => s.trim()).filter(Boolean)
  return list.includes('toutes') || list.includes(slug)
}

/** Nom court dans le H1 (« un shiba »), sinon le nom de data/breeds.ts en minuscules. */
const H1_NAME: Record<string, string> = { 'shiba-inu': 'shiba' }

export function heroName(breed: Breed): string {
  return H1_NAME[breed.slug] ?? breed.name.toLowerCase()
}

export function heroTitle(breed: Breed): string {
  return `Quelle nourriture pour un ${heroName(breed)} ?`
}

export interface HeroFigures {
  /** « 8 à 11 kg » (data/breeds.ts) */
  weight: string
  /** « 140 à 180 g » : ration adulte du tableau de la page (lib/calculators.ts) */
  kibble: string | null
  /** Poids moyen de la race, pour le calcul de ration pré-rempli */
  mid: number | null
  /** Prix de départ Dog Chef par mois pour le poids moyen (data/dogchef-grid.ts), null hors grille */
  freshMonth: number | null
}

export function heroFigures(breed: Breed): HeroFigures {
  const [min, max] = breed.weightKg
  const mid = breedMidWeight(breed)
  const fmt = (n: number) => n.toLocaleString('fr-FR')
  return {
    weight: min === max ? `${fmt(min)}\u00a0kg` : `${fmt(min)} à ${fmt(max)}\u00a0kg`,
    kibble: mid ? ageRows(breed)[0].value : null,
    mid,
    freshMonth: mid ? dogChefRow(mid)?.perMonth ?? null : null,
  }
}
