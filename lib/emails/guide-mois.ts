import type { TransactionalEmail } from '@/lib/server/mailer'
import type { MonthlyGuide } from '@/data/guides-du-mois'
import { button, paragraph, renderEmail, siteUrl, smallPrint } from './layout'

// @cdc V3 lot 5 — e-mail du guide du mois aux comptes qui ont un chien de la race du guide.
// Le PDF reste dans la bibliothèque (il porte la page du chien) : l'e-mail y renvoie.

export function monthlyGuideEmail(to: string, g: MonthlyGuide, dogName: string): TransactionalEmail {
  const subject = `${g.title} : le guide de ${dogName} est arrivé`
  const r = renderEmail({
    subject,
    preheader: `${g.advice.question} La réponse, une recette et la page de ${dogName}.`,
    blocks: [
      paragraph('Bonjour,'),
      paragraph(`Le guide du mois est écrit pour les ${g.breedName.toLowerCase()}s : ${g.advice.question.charAt(0).toLowerCase()}${g.advice.question.slice(1)} Il donne aussi la recette des ${g.recipe.title.toLowerCase()} et se termine par la page de ${dogName}, avec son poids et sa ration.`),
      button('Ouvrir le guide', siteUrl('/compte/bibliotheque')),
      smallPrint('Le guide est rangé dans ta bibliothèque, réservée aux comptes Toutou Gourmet.'),
    ],
    reason: `Tu reçois cet e-mail parce que ${dogName} est inscrit sur ton compte Toutou Gourmet.`,
  })
  return { to, subject, kind: 'guide-mois', text: r.text, html: r.html, tags: ['compte', 'guide-mois'] }
}
