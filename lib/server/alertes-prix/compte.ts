import { randomBytes } from 'node:crypto'
import { getPool } from '../db'

// @cdc compte — alerte prix en un geste sur « Mes aliments » (propriétaire, 20/12/2026). Réutilise app.price_alert et
// l'envoi de scripts/alertes-prix.ts. Membre connecté à l'adresse vérifiée : l'alerte est confirmée tout de suite, au
// seuil du prix au kilo le plus bas du jour (on prévient dès qu'il baisse). Sans prix relevé, pas d'alerte possible.

export interface MembreAlerte { id: string; email: string; emailVerified?: boolean }

/** Fiches suivies par une alerte active du membre (par son compte ou son adresse). */
export async function alertesDuCompte(m: MembreAlerte): Promise<Set<string>> {
  const pool = getPool()
  if (!pool) return new Set()
  const { rows } = await pool.query<{ f: string }>(
    `SELECT DISTINCT food_analysis_id AS f FROM app.price_alert
      WHERE cible = 'fiche' AND confirme_le IS NOT NULL AND arrete_le IS NULL AND food_analysis_id IS NOT NULL
        AND (user_id = $1 OR lower(email) = lower($2))`,
    [m.id, m.email],
  )
  return new Set(rows.map((r) => r.f))
}

/** Prix au kilo le plus bas relevé ces 2 derniers jours (Maxi Zoo ou Amazon), null sans relevé. */
export async function prixDuJourKg(foodId: string): Promise<number | null> {
  const pool = getPool()
  if (!pool) return null
  const { rows } = await pool.query<{ kg: string | null }>(
    `SELECT least(
        (SELECT min(prix_kg) FROM app.food_price WHERE food_analysis_id = $1 AND maj_le > now() - interval '2 days'),
        (SELECT min(prix_kg) FROM app.food_amazon WHERE food_analysis_id = $1 AND dispo AND maj_le > now() - interval '2 days')
      ) AS kg`,
    [foodId],
  )
  const kg = rows[0]?.kg
  return kg === null || kg === undefined ? null : Number(kg)
}

export type Resultat = 'ok' | 'inconnu' | 'sans-prix' | 'non-verifie' | 'indispo'

/** Pose (on) ou arrête (off) l'alerte du membre sur une fiche. */
export async function basculerAlerteCompte(m: MembreAlerte, slug: string, on: boolean): Promise<Resultat> {
  const pool = getPool()
  if (!pool) return 'indispo'
  const { rows } = await pool.query<{ id: string }>('SELECT id FROM app.food_analysis WHERE slug = $1 LIMIT 1', [slug])
  const foodId = rows[0]?.id
  if (!foodId) return 'inconnu'
  await pool.query(
    `UPDATE app.price_alert SET arrete_le = now()
      WHERE cible = 'fiche' AND food_analysis_id = $1 AND arrete_le IS NULL AND (user_id = $2 OR lower(email) = lower($3))`,
    [foodId, m.id, m.email],
  )
  if (!on) return 'ok'
  if (m.emailVerified === false) return 'non-verifie'
  const kg = await prixDuJourKg(foodId)
  if (kg === null) return 'sans-prix'
  await pool.query(
    `INSERT INTO app.price_alert (email, cible, food_analysis_id, seuil_kg, token, source, user_id, confirme_le)
     VALUES (lower($1), 'fiche', $2, $3, $4, 'compte-aliments', $5, now())`,
    [m.email, foodId, Math.round(kg * 100) / 100, randomBytes(24).toString('base64url'), m.id],
  )
  return 'ok'
}
