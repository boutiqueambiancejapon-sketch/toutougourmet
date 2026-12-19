import { and, eq, not } from 'drizzle-orm'
import { foodAnalysis, foodPrice, type Dog } from '@/db/schema'
import { ageGroupOf } from '@/lib/dog-profile'
import { calculateDailyCalories, FRESH_KCAL_100G, KIBBLE_KCAL_100G } from '@/lib/calculators'
import { foodName } from './food-suggest'
import { getDb } from './drizzle'

// @cdc compte V3 — « Sa gamelle » sur l'accueil du chien : fiche liée au profil (nom, note, image,
// prix Maxi Zoo du jour) et ration du jour. Calories : celles de l'étiquette quand la fiche les
// donne, sinon la valeur moyenne des croquettes (360 kcal/100 g) ou de la pâtée (133 kcal/100 g),
// annoncée comme estimation. Coût par jour seulement avec un prix au kilo relevé.

export interface Gamelle {
  slug: string
  name: string
  score: number | null
  imageUrl: string | null
  wet: boolean
  kcal100g: number
  kcalFromLabel: boolean
  prixKg: number | null
  prixLe: Date | null
}

const SLUG = /^[a-z0-9-]{1,100}$/

export async function getGamelle(slug: string | null): Promise<Gamelle | null> {
  const d = getDb()
  if (!d || !slug || !SLUG.test(slug)) return null
  const [r] = await d
    .select({
      slug: foodAnalysis.slug,
      brand: foodAnalysis.brand,
      product: foodAnalysis.product,
      score: foodAnalysis.score,
      imageUrl: foodAnalysis.imageUrl,
      extracted: foodAnalysis.extracted,
      prixKg: foodPrice.prixKg,
      prixLe: foodPrice.majLe,
    })
    .from(foodAnalysis)
    .leftJoin(foodPrice, eq(foodPrice.foodAnalysisId, foodAnalysis.id))
    .where(and(eq(foodAnalysis.slug, slug), not(foodAnalysis.discarded)))
    .limit(1)
    .catch(() => [])
  if (!r) return null
  const wet = r.extracted?.typeAliment === 'humide'
  const e = r.extracted?.energie
  const fromLabel = e?.kcal100g ?? (e?.kcalKg ? e.kcalKg / 10 : null)
  return {
    slug: r.slug,
    name: foodName(r.brand, r.product),
    score: r.score,
    imageUrl: r.imageUrl,
    wet,
    kcal100g: fromLabel ?? (wet ? FRESH_KCAL_100G : KIBBLE_KCAL_100G),
    kcalFromLabel: fromLabel !== null,
    prixKg: r.prixKg ?? null,
    prixLe: r.prixKg ? r.prixLe : null,
  }
}

export interface DailyRation {
  grams: number
  meals: number
  costPerDay: number | null
  estimated: boolean
}

/** Ration du jour du chien avec son aliment (ou des croquettes moyennes sans fiche liée). */
export function dailyRation(dog: Pick<Dog, 'weightKg' | 'birthDate' | 'activity' | 'sterilized'>, g: Gamelle | null): DailyRation | null {
  if (!dog.weightKg) return null
  const ageGroup = ageGroupOf(dog.birthDate) ?? 'adulte'
  const kcal = calculateDailyCalories({ animal: 'chien', weightKg: dog.weightKg, ageGroup, activityLevel: dog.activity, sterilized: dog.sterilized })
  const per100 = g?.kcal100g ?? KIBBLE_KCAL_100G
  const grams = Math.round((kcal / per100) * 100)
  const meals = ageGroup === 'chiot' ? 3 : 2
  const costPerDay = g?.prixKg ? Math.round((grams / 1000) * g.prixKg * 100) / 100 : null
  return { grams, meals, costPerDay, estimated: !g?.kcalFromLabel }
}
