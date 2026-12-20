// E-mail de service unique aux comptes sans accord (stratégie e-mail du 20/12/2026) : ce qui a
// changé dans leur compte, aucune publicité, un bouton « Oui, je veux le guide du mois » (lien
// signé vers /newsletter/oui). Une seule fois par adresse : trace « service-optin » dans
// analytics.welcome_sends (empreinte, jamais l'adresse).
//
// Exclus : adresses de la liste de la lettre (accord déjà donné), désinscrits (notre lien ou
// Brevo), comptes sans adresse confirmée, adresses internes (NEWSLETTER_TEST_EMAIL, OWNER_EMAIL,
// CRM_HIDDEN_EMAILS, domaine du site, example.invalid).
//
// Lancer depuis la racine du site, variables de /srv/toutou/shared/.env chargées :
//   node_modules/.bin/tsx scripts/email-service-optin.ts            (à blanc : compte, n'envoie rien, aperçu dans /tmp)
//   node_modules/.bin/tsx scripts/email-service-optin.ts --envoi    (envoi réel)

import { writeFileSync } from 'node:fs'
import { buildOptInUrl } from '../lib/emails/optin'
import { serviceOptInEmail } from '../lib/emails/suite/relance'
import { getPool } from '../lib/server/db'
import { flushEmailLog } from '../lib/server/email-log'
import { readOptOuts } from '../lib/server/email-optouts'
import { sendTransactionalEmail } from '../lib/server/mailer'
import { brevoOptedOut, claimStep, emailHash, fetchListContacts, releaseStep, shortId } from '../lib/server/welcome-sequence'

const send = process.argv.includes('--envoi')
const log = (msg: string) => console.log(`[service-optin] ${msg}`)

const internal = new Set(
  [process.env.NEWSLETTER_TEST_EMAIL, process.env.OWNER_EMAIL, ...(process.env.CRM_HIDDEN_EMAILS ?? '').split(',')]
    .filter((v): v is string => Boolean(v?.trim()))
    .map((v) => v.trim().toLowerCase()),
)
const isInternal = (email: string): boolean => internal.has(email) || /@(toutou-gourmet\.com|example\.(invalid|com))$/.test(email)

async function main(): Promise<void> {
  const secret = process.env.NEWSLETTER_SECRET
  if (!secret) throw new Error('NEWSLETTER_SECRET absent (lien signé impossible)')
  const pool = getPool()
  if (!pool) throw new Error('DATABASE_URL absent')
  try {
    const listed = new Set((await fetchListContacts()).map((c) => c.email.trim().toLowerCase()))
    const optOuts = (await readOptOuts(pool)) ?? new Set<string>()
    const { rows } = await pool.query<{ email: string }>('SELECT email FROM app."user" WHERE email_verified')
    const { rows: done } = await pool.query<{ email_hash: string }>("SELECT email_hash FROM analytics.welcome_sends WHERE step = 'service-optin'")
    const already = new Set(done.map((r) => r.email_hash))

    const counts = { comptes: rows.length, liste: 0, internes: 0, desinscrits: 0, deja: 0 }
    const targets: { email: string; hash: string }[] = []
    for (const r of rows) {
      const email = r.email.trim().toLowerCase()
      const hash = emailHash(email, secret)
      if (listed.has(email)) counts.liste++
      else if (isInternal(email)) counts.internes++
      else if (optOuts.has(hash)) counts.desinscrits++
      else if (already.has(hash)) counts.deja++
      else targets.push({ email, hash })
    }
    log(`${counts.comptes} comptes confirmés : ${counts.liste} déjà dans la liste, ${counts.internes} internes, ${counts.desinscrits} désinscrits, ${counts.deja} déjà servis, ${targets.length} à écrire`)
    if (!send) {
      writeFileSync('/tmp/service-optin.html', serviceOptInEmail(buildOptInUrl('apercu@example.com', secret)).html)
      return log('à blanc : rien envoyé (aperçu /tmp/service-optin.html). Ajouter --envoi pour envoyer.')
    }

    const result = { sent: 0, unsubscribed: 0, failed: 0 }
    for (const t of targets) {
      try {
        if (await brevoOptedOut(t.email)) {
          result.unsubscribed++
          continue
        }
        if (!(await claimStep(pool, t.hash, 'service-optin'))) continue
      } catch (err) {
        result.failed++
        log(`reporté ${shortId(t.hash)} : ${err instanceof Error ? err.message : String(err)}`)
        continue
      }
      try {
        const mail = serviceOptInEmail(buildOptInUrl(t.email, secret))
        await sendTransactionalEmail({ to: t.email, ...mail, kind: 'service-optin', tags: ['service-optin'] })
        result.sent++
      } catch (err) {
        result.failed++
        await releaseStep(pool, t.hash, 'service-optin').catch(() => undefined)
        log(`échec ${shortId(t.hash)} : ${err instanceof Error ? err.message : String(err)}`)
      }
    }
    log(`terminé : ${result.sent} envoyés, ${result.unsubscribed} désinscrits chez Brevo, ${result.failed} échecs.`)
    if (result.failed > 0) process.exitCode = 1
  } finally {
    await flushEmailLog()
    await pool.end()
  }
}

main().catch((err: unknown) => {
  console.error('[service-optin] échec :', err instanceof Error ? err.message : String(err))
  process.exit(1)
})
