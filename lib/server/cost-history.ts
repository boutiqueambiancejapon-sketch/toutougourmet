import { and, asc, eq, gte } from 'drizzle-orm'
import { foodAnalysis, foodPriceHistory } from '@/db/schema'
import { getDb } from './drizzle'

// @cdc compte V3 — « Coût par jour, 30 jours » : prix au kilo relevés chez Maxi Zoo pour l'aliment
// du chien (food_price_history), multipliés par sa ration du jour. Rien d'estimé entre deux relevés.

export interface CostPoint {
  day: string
  cost: number
}

export async function costHistory(slug: string | null, grams: number | null, days = 30): Promise<CostPoint[]> {
  const d = getDb()
  if (!d || !slug || !grams) return []
  const since = new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10)
  const rows = await d
    .select({ day: foodPriceHistory.jour, prixKg: foodPriceHistory.prixKg })
    .from(foodPriceHistory)
    .innerJoin(foodAnalysis, eq(foodAnalysis.id, foodPriceHistory.foodAnalysisId))
    .where(and(eq(foodAnalysis.slug, slug), gte(foodPriceHistory.jour, since)))
    .orderBy(asc(foodPriceHistory.jour))
    .catch(() => [])
  return rows
    .filter((r) => r.prixKg !== null)
    .map((r) => ({ day: String(r.day), cost: Math.round((grams / 1000) * Number(r.prixKg) * 100) / 100 }))
}
