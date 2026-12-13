// Mail des actus (propriétaire, 02/12/2026 ; une fois par semaine à toute la base depuis le 13/12/2026) : le vendredi,
// crée la campagne Brevo sur la liste de la newsletter (BREVO_LIST_ID) et la liste des actus (BREVO_ACTUS_LIST_ID), programmée à 8 h 30 (heure de Paris), avec les actualités publiées depuis le dernier mail,
// et envoie un test à NEWSLETTER_TEST_EMAIL. Les autres jours, ou sans nouvelle actualité : ne fait rien.
//   node_modules/.bin/tsx scripts/newsletter-actus.ts [--dry] [--force] [--create-list]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { getAllActus } from '../lib/actualites'
import { actusMail } from '../lib/emails/actus'
import { parisDate } from '../lib/emails/schedule'
import { createCampaign, createList, sendCampaignTest } from '../lib/server/brevo-newsletter'

const args = process.argv.slice(2)
const dry = args.includes('--dry'), force = args.includes('--force')
const stateFile = process.env.ACTUS_STATE_FILE || '/srv/toutou/shared/actus-mail-state.json'
type State = { last?: string; sent: { day: string; campaignId: number; subject: string }[] }
const readState = (): State => (existsSync(stateFile) ? (JSON.parse(readFileSync(stateFile, 'utf-8')) as State) : { sent: [] })

async function main(): Promise<void> {
  if (args.includes('--create-list')) { console.log(`[actus] liste créée : ${await createList('Actus du matin (lun, mer, ven)')}`); return }
  const now = new Date(), day = parisDate(now)
  const dow = new Date(`${day}T12:00:00Z`).getUTCDay()
  if (dow !== 5 && !force) { console.log(`[actus] ${day} : pas un vendredi.`); return }
  const state = readState()
  if (state.sent.some((s) => s.day === day) && !dry) { console.log(`[actus] déjà envoyé le ${day}.`); return }
  const since = state.last ? new Date(state.last) : new Date(now.getTime() - 7 * 24 * 3600_000)
  const actus = getAllActus(now).filter((a) => new Date(a.frontmatter.date) > since)
  const mail = actusMail(actus, day, state.sent.length)
  if (!mail) { console.log('[actus] aucune actualité nouvelle depuis le dernier mail.'); return }
  const sendAt = new Date(`${day}T08:30:00${new Intl.DateTimeFormat('en', { timeZone: 'Europe/Paris', timeZoneName: 'longOffset' }).formatToParts(now).find((p) => p.type === 'timeZoneName')?.value.replace('GMT', '') || '+01:00'}`)
  console.log(`[actus] ${day} · objet : ${mail.subject} · vedette : ${mail.featured} · autres : ${mail.others.join(', ') || '—'} · offre : ${mail.offer}`)
  if (dry) { writeFileSync(`/tmp/actus-${day}.html`, mail.html); console.log(`[actus] --dry : HTML dans /tmp/actus-${day}.html`); return }
  const list = Number(process.env.BREVO_ACTUS_LIST_ID)
  if (!Number.isInteger(list) || list <= 0) throw new Error('BREVO_ACTUS_LIST_ID absent')
  if (sendAt.getTime() <= Date.now() + 5 * 60_000) throw new Error(`heure d'envoi trop proche ou passée : ${sendAt.toISOString()}`)
  const campaignId = await createCampaign({ name: `Actus ${day}`, subject: mail.subject, previewText: mail.previewText, htmlContent: mail.html, scheduledAt: sendAt.toISOString(), listId: Number(process.env.BREVO_LIST_ID) || list, extraListIds: [list] })
  mkdirSync(dirname(stateFile), { recursive: true })
  writeFileSync(stateFile, `${JSON.stringify({ last: now.toISOString(), sent: [...state.sent, { day, campaignId, subject: mail.subject }] }, null, 2)}\n`)
  console.log(`[actus] campagne ${campaignId} programmée pour ${sendAt.toISOString()}`)
  const testTo = process.env.NEWSLETTER_TEST_EMAIL
  if (testTo) await sendCampaignTest(campaignId, testTo).catch((e: unknown) => console.error('[actus] test non envoyé', e instanceof Error ? e.message : e))
}

main().catch((err: unknown) => { console.error('[actus] échec', err instanceof Error ? err.message : err); process.exitCode = 1 })
