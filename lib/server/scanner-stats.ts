import { cache } from 'react'
import { getPool } from './db'

// @cdc scanner — vrai nombre d'aliments notés (fiches non écartées avec une note), pour la ligne de chiffres de /scanner.

export const ratedFoodCount = cache(async (): Promise<number | null> => {
  const pool = getPool()
  if (!pool) return null
  const { rows } = await pool
    .query<{ n: string }>('SELECT count(*) AS n FROM app.food_analysis WHERE score IS NOT NULL AND NOT discarded')
    .catch(() => ({ rows: [] as { n: string }[] }))
  return rows[0] ? Number(rows[0].n) : null
})
