import type { Pool } from 'pg'
import { birthdayEmail } from '@/lib/emails/birthday'
import { birthdaySlug } from '@/lib/compte/anniversaire'
import { addDays } from '@/lib/compte/rappels'
import { nextBirthday } from '@/lib/compte/copains'
import { sendTransactionalEmail } from './mailer'

// @cdc V3 lot 5 — e-mail 7 jours avant l'anniversaire du chien (appelé par scripts/rappel-confirmation.ts
// à partir de 9 h, heure de Paris). Date de naissance exacte seulement (pas d'âge estimé), adresse
// confirmée, un e-mail par chien et par an (notified_year). BIRTHDAY_EMAILS_OFF=1 coupe tout.

interface Row {
  dog_id: string
  dog_name: string
  birth: string
  email: string
  page_email: boolean | null
  notified_year: number | null
}

export async function sendBirthdayEmails(pool: Pool, today: string, essai: boolean): Promise<{ dogs: number; sent: number }> {
  if (process.env.BIRTHDAY_EMAILS_OFF === '1') return { dogs: 0, sent: 0 }
  const target = addDays(today, 7)
  const { rows } = await pool
    .query<Row>(
      `SELECT d.id AS dog_id, d.name AS dog_name, to_char(d.birth_date, 'YYYY-MM-DD') AS birth, u.email, b.email AS page_email, b.notified_year
         FROM app.dog d JOIN app."user" u ON u.id = d.user_id LEFT JOIN app.dog_birthday b ON b.dog_id = d.id
        WHERE d.birth_date IS NOT NULL AND NOT d.birth_date_estimated AND u.email_verified
          AND to_char(d.birth_date, 'MM-DD') IN ($1, '02-29')`,
      [target.slice(5)],
    )
    .catch(() => ({ rows: [] as Row[] }))
  const year = Number(target.slice(0, 4))
  const due = rows.filter((r) => r.page_email !== false && (r.notified_year ?? 0) < year && r.birth < target && nextBirthday(r.birth, today).days === 7)
  let sent = 0
  for (const r of due) {
    if (essai) {
      sent += 1
      continue
    }
    try {
      await pool.query('INSERT INTO app.dog_birthday (dog_id, slug) VALUES ($1, $2) ON CONFLICT (dog_id) DO NOTHING', [r.dog_id, birthdaySlug(r.dog_name)])
      const taken = await pool.query('UPDATE app.dog_birthday SET notified_year = $2 WHERE dog_id = $1 AND (notified_year IS NULL OR notified_year < $2)', [r.dog_id, year])
      if (taken.rowCount !== 1) continue
      const next = nextBirthday(r.birth, today)
      await sendTransactionalEmail(birthdayEmail(r.email, r.dog_id, r.dog_name, next.age, next.iso))
      sent += 1
    } catch (err) {
      console.error('[anniversaire] échec', err instanceof Error ? err.message : err)
    }
  }
  return { dogs: due.length, sent }
}
