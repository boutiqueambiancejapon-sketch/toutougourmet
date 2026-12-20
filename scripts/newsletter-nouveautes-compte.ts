// Annonce du nouveau compte gratuit (demande du propriétaire, 20/12/2026) : campagne Brevo sur les listes lettre
// et actus, programmée le 20/12 à 10 h (Paris), test à NEWSLETTER_TEST_EMAIL. Exception voulue par le propriétaire
// à la règle « une lettre par mois » : la lettre de décembre (Black Friday) reste notée telle quelle.
//   node_modules/.bin/tsx scripts/newsletter-nouveautes-compte.ts --dry
//   node_modules/.bin/tsx scripts/newsletter-nouveautes-compte.ts
import { writeFileSync } from 'node:fs'
import { BREVO_UNSUBSCRIBE_TAG } from '../lib/emails/monthly'
import { NOUVEAUTES_PREVIEW, NOUVEAUTES_SUBJECT, buildNouveautesEmail } from '../lib/emails/nouveautes-compte'
import { createCampaign, sendCampaignTest, suspendCampaign } from '../lib/server/brevo-newsletter'

const SEND_AT = '2026-12-20T10:00:00+01:00'
const dry = process.argv.includes('--dry')

async function main(): Promise<void> {
  const mail = buildNouveautesEmail()
  if (!mail.html.includes(BREVO_UNSUBSCRIBE_TAG)) throw new Error('balise de désinscription absente du HTML')
  console.log(`[nouveautes] objet : ${NOUVEAUTES_SUBJECT}\n  envoi : ${SEND_AT}`)
  if (dry) {
    writeFileSync('/tmp/newsletter-nouveautes.html', mail.html)
    return
  }
  if (new Date(SEND_AT).getTime() <= Date.now()) throw new Error(`heure d'envoi déjà passée : ${SEND_AT}`)
  const remplace = process.argv.find((a) => a.startsWith('--remplace='))
  if (remplace) {
    await suspendCampaign(Number(remplace.split('=')[1]))
    console.log(`[nouveautes] campagne ${remplace.split('=')[1]} suspendue`)
  }
  const actus = Number(process.env.BREVO_ACTUS_LIST_ID)
  const campaignId = await createCampaign({
    name: 'Nouveau compte gratuit (20/12/2026)',
    subject: NOUVEAUTES_SUBJECT,
    previewText: NOUVEAUTES_PREVIEW,
    htmlContent: mail.html,
    scheduledAt: SEND_AT,
    ...(actus ? { extraListIds: [actus] } : {}),
  })
  console.log(`[nouveautes] campagne ${campaignId} programmée pour ${SEND_AT}`)
  const testTo = process.env.NEWSLETTER_TEST_EMAIL
  if (testTo) await sendCampaignTest(campaignId, testTo).then(() => console.log('[nouveautes] test envoyé'))
}

main().catch((err: unknown) => {
  console.error('[nouveautes] échec', err instanceof Error ? err.message : err)
  process.exitCode = 1
})
