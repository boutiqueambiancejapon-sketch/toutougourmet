import { GUIDE_PDF_PATH } from '@/lib/guide/config'
import { button, linkItem, paragraph, renderEmail, siteUrl, smallPrint, type RenderedEmail } from '../layout'
import { SUITE_REASON, partnerNote } from './common'

// @cdc e-mails — stratégie du 20/12/2026. M0 : les inscrits d'avant la relance repartent au jour 0
// avec « On a tout refait ». Service : un seul e-mail aux comptes sans accord, sans aucune
// publicité, avec un bouton pour donner leur accord (page /newsletter/oui, lien signé).

/** J0 des anciens inscrits : ce qui change, le guide PDF, le rythme des e-mails. */
export function relaunchEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'On a tout refait, voici ce qui change pour toi',
    preheader: 'Un compte pour ton chien, un guide PDF par mois, et des e-mails plus utiles.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Toutou Gourmet a changé de tête cet hiver. Ton chien peut maintenant avoir son compte : sa ration du jour en grammes, la note de sa gamelle, ses rappels de soins et un carnet partagé avec la famille."),
      paragraph("Tes e-mails changent aussi. Pendant trois mois, je t'écris tous les dix jours environ : un conseil, puis une offre d'un de nos partenaires, à tour de rôle. Ensuite, une lettre par mois."),
      paragraph('Pour commencer, le guide de la gamelle en PDF, à garder sous la main :'),
      button('Télécharger le guide (PDF)', siteUrl(GUIDE_PDF_PATH)),
      linkItem('Créer le compte de ton chien', siteUrl('/compte'), 'Gratuit, sans carte bancaire.'),
      partnerNote(),
      paragraph('Milo'),
    ],
    unsubscribeUrl,
    reason: SUITE_REASON,
  })
}

/** E-mail de service aux comptes sans accord : ce qui a changé, aucune publicité, un bouton d'accord. */
export function serviceOptInEmail(optInUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Ton compte Toutou Gourmet a changé',
    preheader: 'Carnet partagé, rappels de soins, guide du mois : les nouveautés de ton compte.',
    blocks: [
      paragraph('Bonjour,'),
      paragraph("Ton compte Toutou Gourmet a de nouvelles pages : le carnet partagé (qui a donné quoi, et à quelle heure), les rappels de soins, la courbe de poids et une bibliothèque avec un guide PDF par mois."),
      linkItem('Ouvrir mon compte', siteUrl('/compte')),
      paragraph("Tu ne reçois de nous que les e-mails de ton compte. Si tu veux aussi le guide du mois et nos conseils par e-mail, il suffit de le dire :"),
      button('Oui, je veux le guide du mois', optInUrl),
      smallPrint("Sans réponse, rien ne change : on ne t'écrira pas d'autre e-mail de ce genre."),
    ],
    reason: 'Tu reçois cet e-mail une seule fois, parce que tu as un compte sur toutou-gourmet.com.',
  })
}
