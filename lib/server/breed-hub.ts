import { breedSize, type BreedSize } from '@/components/race/breed-size'
import type { Breed } from '@/data/breeds'
import { capByBrand, segmentBySlug, type RankSegment } from '@/lib/scanner/rankings'
import { segmentRecipes, type RankedRecipe } from './rankings'

// @cdc V3 hub de race — les 5 croquettes les mieux notées pour le gabarit de la race (classements réels de
// lib/server/rankings.ts, 2 recettes par marque au plus) et leur prix au kilo relevé. Gabarit inconnu : liste vide.

const SEGMENT: Record<BreedSize, string> = { petit: 'petit-chien', moyen: 'chien-moyen', grand: 'grand-chien' }

export interface BreedFood {
  recipe: RankedRecipe
  prixKg: number | null
  store: 'Maxi Zoo' | 'Amazon' | null
}

export interface BreedFoods {
  segment: RankSegment
  foods: BreedFood[]
}

export async function breedFoods(breed: Breed): Promise<BreedFoods | null> {
  const size = breedSize(breed)
  const segment = size ? segmentBySlug(SEGMENT[size]) : undefined
  if (!segment) return null
  const list = await segmentRecipes(segment)
  const top = capByBrand(list, 2).slice(0, 5)
  if (top.length < 3) return null
  return {
    segment,
    foods: top.map((recipe) => {
      const mz = recipe.buy?.prix?.prixKg ?? null
      const amz = recipe.amazon?.prixKg ?? null
      return { recipe, prixKg: mz ?? amz, store: mz ? 'Maxi Zoo' : amz ? 'Amazon' : null }
    }),
  }
}

/** Fourchette des prix au kilo relevés parmi ces aliments (2 prix au moins), sinon null. */
export function prixKgRange(foods: BreedFood[]): [number, number] | null {
  const p = foods.flatMap((f) => (f.prixKg ? [f.prixKg] : []))
  return p.length >= 2 ? [Math.min(...p), Math.max(...p)] : null
}
