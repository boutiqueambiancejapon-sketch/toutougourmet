import { cache } from 'react'
import { meilleureOffre } from '@/lib/scanner/flux'
import { isPartner } from '@/lib/go'
import { getPool } from './db'

// @cdc affiliation — lien du produit exact chez Franklin ou Ultra Premium Direct (flux Affilae relevé chaque nuit par
// scripts/flux-partenaires.ts, 10/12/2026). Relevé de plus de 14 jours (flux cassé) : lien général du partenaire.

interface Ligne { food_analysis_id: string; lien: string; prix: string | null; prix_promo: string | null; dispo: boolean }

/** Lien d'achat du produit exact pour chaque fiche reconnue dans un flux partenaire (clé : id de la fiche). */
export const liensPartenaires = cache(async (): Promise<Map<string, string>> => {
  const pool = getPool()
  const out = new Map<string, string>()
  if (!pool) return out
  const { rows } = await pool
    .query<Ligne>(
      `SELECT f.food_analysis_id, o.lien, o.prix, o.prix_promo, o.dispo
         FROM app.partner_fiche f JOIN app.partner_offer o ON o.partner = f.partner AND o.chemin = f.chemin
        WHERE o.vu_le > now() - interval '14 days'`,
    )
    .catch((err: unknown) => {
      console.error('[flux partenaires] lecture impossible', err instanceof Error ? err.message : err)
      return { rows: [] as Ligne[] }
    })
  const parFiche = new Map<string, Ligne[]>()
  for (const r of rows) parFiche.set(r.food_analysis_id, [...(parFiche.get(r.food_analysis_id) ?? []), r])
  for (const [id, lignes] of parFiche) {
    const best = meilleureOffre(lignes.map((l) => ({ lien: l.lien, prix: l.prix === null ? null : Number(l.prix), prixPromo: l.prix_promo === null ? null : Number(l.prix_promo), dispo: l.dispo })))
    if (best && isPartner(best.lien)) out.set(id, best.lien)
  }
  return out
})

export async function lienPartenaire(foodAnalysisId: string): Promise<string | null> {
  return (await liensPartenaires()).get(foodAnalysisId) ?? null
}
