import { cache } from 'react'
import { getPool } from './db'

// @cdc boutique — accessoires Amazon relevés chaque nuit (scripts/accessoires-amazon.ts). Prix affiché seulement s'il a
// moins de 24 heures (règle Amazon) ; au-delà, le bouton reste, sans prix.

export interface Accessoire { asin: string; rayon: string; titre: string; marque: string | null; image: string | null; caracteristiques: string[]; prix: number | null; releve: string }

export const accessoiresDe = cache(async (rayon: string): Promise<Accessoire[]> => {
  const pool = getPool()
  if (!pool) return []
  const { rows } = await pool
    .query<{ asin: string; rayon: string; titre: string; marque: string | null; image: string | null; caracteristiques: string[]; prix: string | null; frais: boolean; maj_le: Date }>(
      `SELECT asin, rayon, titre, marque, image, caracteristiques, prix, maj_le, maj_le > now() - interval '24 hours' AS frais
         FROM app.accessoire WHERE rayon = $1 AND actif AND dispo ORDER BY prix NULLS LAST`,
      [rayon],
    )
    .catch((err: unknown) => {
      console.error('[accessoires] lecture impossible', err instanceof Error ? err.message : err)
      return { rows: [] }
    })
  return rows.map((r) => ({ asin: r.asin, rayon: r.rayon, titre: r.titre, marque: r.marque, image: r.image, caracteristiques: r.caracteristiques ?? [], prix: r.frais && r.prix !== null ? Number(r.prix) : null, releve: new Date(r.maj_le).toISOString() }))
})
