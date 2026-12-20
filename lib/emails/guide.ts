import { GUIDE_PDF_PATH, GUIDE_TITLE } from '@/lib/guide/config'
import { button, paragraph, renderEmail, siteUrl, type RenderedEmail } from './layout'
import { partnerNote } from './suite/common'

// @cdc e-mails — e-mail du guide, envoyé juste après l'inscription au guide (texte de la maquette
// validée). Lien direct vers le PDF. Une fois par adresse : lib/server/guide-email.ts.

export const guideSubject = (foodCount: number) => `Ton guide est là : ${foodCount} aliments classés (PDF)`

export interface GuideEmailInput {
  foodCount: number
  recipeCount: number
  /** Lien de désinscription signé ; absent sans NEWSLETTER_SECRET (pied réduit). */
  unsubscribeUrl?: string
}

export function guideEmail({ foodCount, recipeCount, unsubscribeUrl }: GuideEmailInput): RenderedEmail {
  return renderEmail({
    subject: guideSubject(foodCount),
    preheader: `${GUIDE_TITLE} : ${foodCount} aliments classés, les numéros antipoison et ${recipeCount} recettes.`,
    blocks: [
      paragraph('Salut,'),
      paragraph(`Voici ton guide : ${foodCount} aliments classés, les numéros antipoison et ${recipeCount} recettes. Imprime la page urgences et colle-la sur le frigo.`),
      button('Télécharger le guide (PDF)', siteUrl(GUIDE_PDF_PATH)),
      paragraph(`Côté recettes, j'en accepte une sur ${recipeCount}. Un Shiba ne se refait pas, ton chien sera sûrement moins compliqué.`),
      paragraph("Pendant trois mois, je t'écris tous les dix jours environ : un conseil, puis une offre d'un de nos partenaires, à tour de rôle. Ensuite, une lettre par mois."),
      partnerNote(),
      paragraph('Milo'),
    ],
    unsubscribeUrl,
    reason: 'Tu reçois cet e-mail parce que tu as demandé le guide sur toutou-gourmet.com.',
  })
}
