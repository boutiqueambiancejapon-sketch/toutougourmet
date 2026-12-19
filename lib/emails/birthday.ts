import type { TransactionalEmail } from '@/lib/server/mailer'
import { ans, longDay } from '@/lib/compte/anniversaire'
import { button, paragraph, renderEmail, siteUrl, smallPrint } from './layout'

// @cdc V3 lot 5 — e-mail au maître 7 jours avant l'anniversaire de son chien : sa page est prête,
// il l'envoie à ses copains. Arrêt : bouton « Couper l'e-mail » de la page anniversaire du compte.

export function birthdayEmail(to: string, dogId: string, dogName: string, age: number, iso: string): TransactionalEmail {
  const subject = `${dogName} a ${ans(age)} dans une semaine`
  const page = siteUrl(`/compte/chien/${dogId}/anniversaire`)
  const r = renderEmail({
    subject,
    preheader: `Sa page d'anniversaire est prête : liste d'envies, livre d'or, gâteau.`,
    blocks: [
      paragraph('Bonjour,'),
      paragraph(`${dogName} fête ses ${ans(age)} le ${longDay(iso)}. Sa page d'anniversaire est prête : note deux ou trois envies, puis envoie le lien à ses copains sur WhatsApp. Ils peuvent y laisser un mot.`),
      paragraph("Pour le goûter, la page donne aussi une recette de gâteau à la patate douce, sans sucre ni beurre."),
      button('Préparer son anniversaire', page),
      smallPrint("Pour ne plus recevoir cet e-mail, touche « Couper l'e-mail » sur la page anniversaire de ton chien."),
    ],
    reason: "Tu reçois cet e-mail parce que tu as noté la date de naissance de ton chien dans ton compte Toutou Gourmet.",
  })
  return { to, subject, kind: 'anniversaire', text: r.text, html: r.html, tags: ['compte', 'anniversaire'] }
}
