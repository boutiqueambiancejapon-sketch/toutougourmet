import type { Pool } from 'pg'
import { TEST_EMAIL_PATTERN, USAGE_TOOLS, fillWeeks, lastMondays, zeroCounts, type AccountUsage, type UsageTool } from '@/lib/dashboard/account-usage'
import { parisDate } from '@/lib/emails/schedule'
import { quietRead } from './dashboard-safe'

// @cdc tableau de bord — usage des outils du compte (demande du propriétaire, 29/12/2026). Comptes de
// test exclus (adresse qui contient cetani, toutou-gourmet, test ou example). Une pesée compte si elle
// est saisie après la création du chien : le poids du formulaire de création écrit déjà une ligne.
// La photo n'a pas de date de création : on prend sa dernière mise à jour.

const REAL_USERS = `SELECT id FROM app."user" WHERE email !~* $1`
const DOGS = `SELECT d.id, d.user_id, d.created_at FROM app.dog d WHERE d.user_id IN (${REAL_USERS})`

const EVENTS = `
  SELECT 'comptes' AS k, u.created_at AS at FROM app."user" u WHERE u.email !~* $1
  UNION ALL SELECT 'chiens', d.created_at FROM dogs d
  UNION ALL SELECT 'pesees', w.created_at FROM app.weight_log w JOIN dogs d ON d.id = w.dog_id WHERE w.created_at > d.created_at + interval '1 minute'
  UNION ALL SELECT 'rappel-' || CASE WHEN r.kind IN ('vaccin', 'antiparasitaire', 'vermifuge') THEN r.kind ELSE 'autre' END, r.created_at FROM app.dog_reminder r JOIN dogs d ON d.id = r.dog_id
  UNION ALL SELECT 'anniversaires', b.created_at FROM app.dog_birthday b JOIN dogs d ON d.id = b.dog_id
  UNION ALL SELECT 'soins', l.created_at FROM app.dog_log l JOIN dogs d ON d.id = l.dog_id WHERE l.kind = 'soin'
  UNION ALL SELECT 'carnet', l.created_at FROM app.dog_log l JOIN dogs d ON d.id = l.dog_id
  UNION ALL SELECT 'photos', p.updated_at FROM app.dog_photo p JOIN dogs d ON d.id = p.dog_id`

async function readEvents(pool: Pool, since: string) {
  const { rows } = await pool.query<{ k: string; w: string | null; n: number }>(
    `WITH dogs AS (${DOGS}), ev AS (${EVENTS})
     SELECT k, to_char(date_trunc('week', at AT TIME ZONE 'Europe/Paris'), 'YYYY-MM-DD') AS w, count(*)::int AS n
       FROM ev WHERE (at AT TIME ZONE 'Europe/Paris')::date >= $2::date GROUP BY 1, 2
     UNION ALL SELECT k, NULL, count(*)::int FROM ev GROUP BY 1`,
    [TEST_EMAIL_PATTERN, since],
  )
  return rows
}

async function readTools(pool: Pool): Promise<{ withDog: number; tools: Record<UsageTool, number> }> {
  const has = (sql: string) => `count(*) FILTER (WHERE EXISTS (${sql}))::int`
  const { rows } = await pool.query<Record<'with_dog' | UsageTool, number>>(
    `WITH dogs AS (${DOGS}), owners AS (SELECT DISTINCT user_id FROM dogs)
     SELECT count(*)::int AS with_dog,
       ${has(`SELECT 1 FROM app.dog_reminder r JOIN dogs d ON d.id = r.dog_id WHERE d.user_id = o.user_id`)} AS rappels,
       ${has(`SELECT 1 FROM app.dog_reminder r JOIN dogs d ON d.id = r.dog_id WHERE d.user_id = o.user_id AND r.kind = 'vaccin'`)} AS vaccin,
       ${has(`SELECT 1 FROM app.dog_reminder r JOIN dogs d ON d.id = r.dog_id WHERE d.user_id = o.user_id AND r.kind = 'antiparasitaire'`)} AS antiparasitaire,
       ${has(`SELECT 1 FROM app.weight_log w JOIN dogs d ON d.id = w.dog_id WHERE d.user_id = o.user_id AND w.created_at > d.created_at + interval '1 minute'`)} AS pesee,
       ${has(`SELECT 1 FROM app.dog_birthday b JOIN dogs d ON d.id = b.dog_id WHERE d.user_id = o.user_id`)} AS anniversaire,
       ${has(`SELECT 1 FROM app.dog_log l JOIN dogs d ON d.id = l.dog_id WHERE d.user_id = o.user_id`)} AS carnet,
       ${has(`SELECT 1 FROM app.dog_log l JOIN dogs d ON d.id = l.dog_id WHERE d.user_id = o.user_id AND l.kind = 'soin'`)} AS soin,
       ${has(`SELECT 1 FROM app.dog_photo p JOIN dogs d ON d.id = p.dog_id WHERE d.user_id = o.user_id`)} AS photo
     FROM owners o`,
    [TEST_EMAIL_PATTERN],
  )
  const r = rows[0]
  return { withDog: r?.with_dog ?? 0, tools: Object.fromEntries(USAGE_TOOLS.map((t) => [t, r?.[t] ?? 0])) as Record<UsageTool, number> }
}

export const EMPTY_USAGE: AccountUsage = { weeks: [], totals: zeroCounts(), withDog: 0, tools: Object.fromEntries(USAGE_TOOLS.map((t) => [t, 0])) as Record<UsageTool, number> }

export async function getAccountUsage(today = parisDate(new Date())): Promise<{ value: AccountUsage; ok: boolean }> {
  const mondays = lastMondays(today)
  const [events, tools] = await Promise.all([
    quietRead('usage du compte, semaines', null, (pool) => readEvents(pool, mondays[0])),
    quietRead('usage du compte, outils', null, readTools),
  ])
  const rows = events.value ?? []
  const totals = zeroCounts()
  for (const r of rows) if (r.w === null && r.k in totals) totals[r.k as keyof typeof totals] += r.n
  const weekly = rows.flatMap((r) => (r.w === null ? [] : [{ k: r.k, w: r.w, n: r.n }]))
  return {
    value: { weeks: fillWeeks(mondays, weekly), totals, withDog: tools.value?.withDog ?? 0, tools: tools.value?.tools ?? EMPTY_USAGE.tools },
    ok: events.ok && tools.ok,
  }
}
