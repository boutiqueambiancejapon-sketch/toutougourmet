// Envoi du guide du mois aux comptes confirmés qui ont un chien de la race du guide.
//   node_modules/.bin/tsx scripts/guide-du-mois.ts <id-du-guide>            (essai : compte, n'envoie rien)
//   node_modules/.bin/tsx scripts/guide-du-mois.ts <id-du-guide> --envoi    (envoi réel, un e-mail par compte)
// app.guide_send empêche le doublon. Pas de minuteur : lancé à la main une fois par mois.
import { guideById, MONTHLY_GUIDES } from '../data/guides-du-mois'
import { monthlyGuideEmail } from '../lib/emails/guide-mois'
import { getPool } from '../lib/server/db'
import { flushEmailLog } from '../lib/server/email-log'
import { sendTransactionalEmail } from '../lib/server/mailer'

async function main() {
  const id = process.argv[2] ?? MONTHLY_GUIDES[MONTHLY_GUIDES.length - 1].id
  const guide = guideById(id)
  if (!guide) throw new Error(`Guide inconnu : ${id}`)
  const envoi = process.argv.includes('--envoi')
  const pool = getPool()
  if (!pool) throw new Error('DATABASE_URL manquant')
  const { rows } = await pool.query<{ user_id: string; email: string; dog_name: string }>(
    `SELECT DISTINCT ON (u.id) u.id AS user_id, u.email, d.name AS dog_name
       FROM app."user" u JOIN app.dog d ON d.user_id = u.id
      WHERE u.email_verified AND d.breed_slug = $1
        AND NOT EXISTS (SELECT 1 FROM app.guide_send s WHERE s.guide_id = $2 AND s.user_id = u.id)
      ORDER BY u.id, d.created_at`,
    [guide.breedSlug, guide.id],
  )
  let sent = 0
  for (const r of rows) {
    if (!envoi) continue
    const taken = await pool.query('INSERT INTO app.guide_send (guide_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [guide.id, r.user_id])
    if (taken.rowCount !== 1) continue
    try {
      await sendTransactionalEmail(monthlyGuideEmail(r.email, guide, r.dog_name))
      sent += 1
    } catch (err) {
      await pool.query('DELETE FROM app.guide_send WHERE guide_id = $1 AND user_id = $2', [guide.id, r.user_id])
      console.error('[guide-mois] échec', err instanceof Error ? err.message : err)
    }
  }
  console.log(`${guide.title} : ${rows.length} compte(s) avec un ${guide.breedName.toLowerCase()}, ${envoi ? `${sent} e-mail(s) envoyé(s)` : 'essai, rien envoyé'}`)
  await flushEmailLog().catch(() => undefined)
  await pool.end()
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
