import type { Pool } from 'pg'
import { careReminderEmail, type CareItem } from '@/lib/emails/care-reminder'
import { addDays, nextDue } from '@/lib/compte/rappels'
import { sendTransactionalEmail } from './mailer'

// @cdc V3 lot 3 — envoi des rappels de soin la veille (appelé par scripts/rappel-confirmation.ts
// à partir de 18 h, heure de Paris). Un e-mail par chien et par jour ; notified_for empêche le
// doublon d'un passage à l'autre. Adresse confirmée seulement. CARE_REMINDERS_OFF=1 coupe tout.

interface Row {
  id: string
  dog_id: string
  dog_name: string
  email: string
  label: string
  note: string | null
  due_on: string
  every_months: number | null
  notified_for: string | null
}

export async function sendCareReminders(pool: Pool, today: string, essai: boolean): Promise<{ dogs: number; sent: number }> {
  if (process.env.CARE_REMINDERS_OFF === '1') return { dogs: 0, sent: 0 }
  const tomorrow = addDays(today, 1)
  const { rows } = await pool
    .query<Row>(
      `SELECT r.id, r.dog_id, d.name AS dog_name, u.email, r.label, r.note, to_char(r.due_on, 'YYYY-MM-DD') AS due_on,
              r.every_months, to_char(r.notified_for, 'YYYY-MM-DD') AS notified_for
         FROM app.dog_reminder r JOIN app.dog d ON d.id = r.dog_id JOIN app."user" u ON u.id = r.user_id
        WHERE r.email AND u.email_verified AND r.due_on <= $1 AND (r.notified_for IS NULL OR r.notified_for < $1)`,
      [tomorrow],
    )
    .catch(() => ({ rows: [] as Row[] }))
  // Un rappel répété dont la date est passée sans e-mail (créé dans le passé) avance d'abord.
  const due = rows.filter((r) => (r.every_months ? nextDue({ dueOn: r.due_on, everyMonths: r.every_months }, tomorrow) : r.due_on) === tomorrow)
  const byDog = new Map<string, Row[]>()
  for (const r of due) byDog.set(`${r.dog_id}|${r.email}`, [...(byDog.get(`${r.dog_id}|${r.email}`) ?? []), r])
  let sent = 0
  for (const list of byDog.values()) {
    if (essai) {
      sent += 1
      continue
    }
    const items: CareItem[] = list.map((r) => ({ dogName: r.dog_name, label: r.label, note: r.note }))
    try {
      await sendTransactionalEmail(careReminderEmail(list[0].email, list[0].dog_id, items))
      sent += 1
      // La date d'un rappel répété reste la première : la suivante se calcule (nextDue).
      await pool.query('UPDATE app.dog_reminder SET notified_for = $2 WHERE id = ANY($1::uuid[])', [list.map((r) => r.id), tomorrow])
    } catch (err) {
      console.error('[rappel-soin] échec', err instanceof Error ? err.message : err)
    }
  }
  return { dogs: byDog.size, sent }
}
