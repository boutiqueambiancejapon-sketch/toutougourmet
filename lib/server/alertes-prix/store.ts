import { randomBytes } from 'node:crypto'
import { getPool } from '../db'

// @cdc V3 lot 2 — alertes prix (app.price_alert) : création en attente, confirmation par le lien de l'e-mail (double accord),
// arrêt en un clic. Une adresse ne garde qu'une alerte active par fiche : la nouvelle remplace l'ancienne.

export type Cible = 'fiche' | 'promos'

export interface NouvelleAlerte {
  email: string
  cible: Cible
  foodAnalysisId: string | null
  seuilKg: number | null
  source: string | null
}

export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i

/** Crée l'alerte en attente et rend son jeton (lien de confirmation et d'arrêt). */
export async function creerAlerte(a: NouvelleAlerte): Promise<string | null> {
  const pool = getPool()
  if (!pool) return null
  const token = randomBytes(24).toString('base64url')
  await pool.query(
    `INSERT INTO app.price_alert (email, cible, food_analysis_id, seuil_kg, token, source, user_id)
     VALUES (lower($1), $2, $3, $4, $5, $6, (SELECT id FROM app."user" WHERE lower(email) = lower($1) LIMIT 1))`,
    [a.email.trim(), a.cible, a.foodAnalysisId, a.seuilKg, token, a.source],
  )
  return token
}

export interface AlerteConfirmee {
  email: string
  cible: Cible
  produit: string | null
  slug: string | null
  seuilKg: number | null
}

/** Confirme l'alerte (et arrête les autres alertes actives de la même adresse sur la même cible). null : lien inconnu. */
export async function confirmerAlerte(token: string): Promise<AlerteConfirmee | null> {
  const pool = getPool()
  if (!pool || !/^[\w-]{20,64}$/.test(token)) return null
  const { rows } = await pool.query<{ id: string; email: string; cible: Cible; food_analysis_id: string | null; seuil_kg: string | null; produit: string | null; slug: string | null }>(
    `UPDATE app.price_alert a SET confirme_le = coalesce(a.confirme_le, now()), arrete_le = NULL
      WHERE a.token = $1
      RETURNING a.id, a.email, a.cible, a.food_analysis_id, a.seuil_kg,
        (SELECT concat_ws(' ', f.brand, f.product) FROM app.food_analysis f WHERE f.id = a.food_analysis_id) AS produit,
        (SELECT f.slug FROM app.food_analysis f WHERE f.id = a.food_analysis_id) AS slug`,
    [token],
  )
  const r = rows[0]
  if (!r) return null
  await pool.query(
    `UPDATE app.price_alert SET arrete_le = now() WHERE email = $1 AND cible = $2 AND food_analysis_id IS NOT DISTINCT FROM $3 AND id <> $4 AND arrete_le IS NULL`,
    [r.email, r.cible, r.food_analysis_id, r.id],
  )
  return { email: r.email, cible: r.cible, produit: r.produit, slug: r.slug, seuilKg: r.seuil_kg === null ? null : Number(r.seuil_kg) }
}

/** Arrête l'alerte du lien. false : lien inconnu. */
export async function arreterAlerte(token: string): Promise<boolean> {
  const pool = getPool()
  if (!pool || !/^[\w-]{20,64}$/.test(token)) return false
  const r = await pool.query('UPDATE app.price_alert SET arrete_le = coalesce(arrete_le, now()) WHERE token = $1', [token])
  return (r.rowCount ?? 0) > 0
}
