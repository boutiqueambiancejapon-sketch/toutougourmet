import type { TransactionalEmail } from '@/lib/server/mailer'
import { button, paragraph, renderEmail, siteUrl, smallPrint } from './layout'

// @cdc V3 lot 3 — e-mail de rappel de soin, la veille. Il redit la date notée par le maître, sans
// aucun conseil de soin ni de dose. Arrêt : l'interrupteur « E-mail » du rappel, depuis le compte.

export interface CareItem {
  dogName: string
  label: string
  note: string | null
}

export function careReminderEmail(to: string, dogId: string, items: CareItem[]): TransactionalEmail {
  const dog = items[0].dogName
  const subject = items.length === 1 ? `Demain pour ${dog} : ${items[0].label.toLowerCase()}` : `Demain pour ${dog} : ${items.length} soins notés`
  const lines = items.map((i) => `${i.label}${i.note ? ` (${i.note})` : ''}`)
  const page = siteUrl(`/compte/chien/${dogId}/rappels`)
  const r = renderEmail({
    subject,
    preheader: `Tu as noté ${lines.join(', ')} pour demain.`,
    blocks: [
      paragraph('Bonjour,'),
      paragraph(`Tu as noté pour demain, pour ${dog} : ${lines.join(', ')}.`),
      paragraph("Si le rappel revient chaque mois ou chaque année, la date suivante est déjà dans ton compte. Une question sur le produit ou la dose ? Ton vétérinaire est la bonne personne."),
      button('Voir ses rappels', page),
      smallPrint("Pour ne plus recevoir l'e-mail d'un rappel, coupe son interrupteur « E-mail » sur la page des rappels."),
    ],
    reason: 'Tu reçois cet e-mail parce que tu as noté ce rappel dans ton compte Toutou Gourmet.',
  })
  return { to, subject, kind: 'rappel-soin', text: r.text, html: r.html, tags: ['compte', 'rappel-soin'] }
}
