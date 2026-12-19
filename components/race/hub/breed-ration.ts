import type { ActivityLevel as BreedActivity, Breed } from '@/data/breeds'
import { calculateDailyCalories, caloriesToGramsKibble, KIBBLE_KCAL_100G, type ActivityLevel, type AgeGroup } from '@/lib/calculators'

// @cdc outils — rations du hub de race calculées avec la formule unique du site (lib/calculators.ts), pour le bas et le haut
// de la fourchette de poids adulte de la race. Aucun chiffre écrit à la main.

export const KIBBLE_KCAL_KG = KIBBLE_KCAL_100G * 10

export const ACTIVITY_OF: Record<BreedActivity, ActivityLevel> = { Faible: 'sedentaire', Modérée: 'normal', Élevée: 'actif', 'Très élevée': 'tres-actif' }

export function grams(weightKg: number, ageGroup: AgeGroup = 'adulte', activityLevel: ActivityLevel = 'normal', sterilized = false): number {
  return caloriesToGramsKibble(calculateDailyCalories({ animal: 'chien', weightKg, ageGroup, activityLevel, sterilized }))
}

const r5 = (n: number) => Math.round(n / 5) * 5
const span = (a: number, b: number) => (r5(a) === r5(b) ? `${r5(a)} g` : `${r5(a)} à ${r5(b)} g`)

export interface RationRow { label: string; value: string; hl: boolean }

export function ageRows(breed: Breed): RationRow[] {
  const [min, max] = breed.weightKg
  const act = breed.activity ? ACTIVITY_OF[breed.activity] : 'normal'
  return [
    { label: 'Adulte', value: span(grams(min, 'adulte', act), grams(max, 'adulte', act)), hl: true },
    { label: 'Adulte stérilisé', value: span(grams(min, 'adulte', act, true), grams(max, 'adulte', act, true)), hl: false },
    { label: 'Senior', value: span(grams(min, 'senior', act), grams(max, 'senior', act)), hl: false },
  ]
}

const ACTIVITIES: { id: ActivityLevel; label: string }[] = [
  { id: 'sedentaire', label: 'Calme, peu de sorties' },
  { id: 'normal', label: 'Balades chaque jour' },
  { id: 'actif', label: 'Actif, longues sorties' },
  { id: 'tres-actif', label: 'Sportif, canicross' },
]

export function activityRows(breed: Breed): RationRow[] {
  const [min, max] = breed.weightKg
  const own = breed.activity ? ACTIVITY_OF[breed.activity] : null
  return ACTIVITIES.map((a) => ({ label: a.label, value: span(grams(min, 'adulte', a.id), grams(max, 'adulte', a.id)), hl: a.id === own }))
}
