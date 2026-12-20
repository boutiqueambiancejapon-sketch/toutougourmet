import { CONFIRMED_DISCOUNTS, type OfferSlug } from '@/data/partner-discounts'
import { getPromoPage, promoPath } from '@/data/promo-codes'
import { button, linkItem, paragraph, renderEmail, siteUrl, type EmailBlock, type RenderedEmail } from '../layout'
import { offerCard } from '../offer-card'
import { DOG_CHEF_PRICE, DOG_CHEF_RECIPES, SUITE_REASON, momentFor, partnerUrl } from './common'

// @cdc e-mails — e-mails d'offre de la suite du 20/12/2026 : ils poussent une offre, clairement.
// Dog Chef (50 € par client) un e-mail d'offre sur deux au moins, Franklin et les repas frais
// concurrents ensuite. Remise de data/partner-discounts.ts, aucune fausse urgence, argument
// vétérinaire seulement attribué à la marque. La carte d'offre porte la mention « lien partenaire ».

function offerMail(slug: OfferSlug, utm: string, subject: string, preheader: string, blocks: EmailBlock[], unsubscribeUrl: string): RenderedEmail {
  const card = offerCard(slug, utm)
  const code = getPromoPage(slug)?.code
  return renderEmail({
    subject,
    preheader,
    blocks: [
      ...blocks,
      ...(card ? [card] : []),
      linkItem(code ? `Code ${code} : mode d'emploi et conditions` : "Mode d'emploi et conditions de l'offre", siteUrl(promoPath(slug))),
      paragraph('Milo'),
    ],
    unsubscribeUrl,
    reason: SUITE_REASON,
  })
}

const dogChefDiscount = (): string => CONFIRMED_DISCOUNTS['dog-chef']?.split(',')[0] ?? "l'offre de bienvenue"

/** J5 : Dog Chef et le budget. `day` : date d'envoi (temps fort). */
export function dogChefBudgetEmail(unsubscribeUrl: string, day: string): RenderedEmail {
  const moment = momentFor(day)
  return offerMail(
    'dog-chef',
    'suite-m5',
    moment ? `${moment.lead}, un repas frais dès ${DOG_CHEF_PRICE.mixed} par jour` : `Du repas frais dès ${DOG_CHEF_PRICE.mixed} par jour`,
    `Plan mixte frais et croquettes chez Dog Chef, et ${dogChefDiscount()}.`,
    [
      paragraph('Salut,'),
      ...(moment ? [paragraph(moment.intro)] : []),
      paragraph(`Le repas frais paraît hors de prix jusqu'au moment où on le compte par jour. Chez Dog Chef, le plan 100 % frais commence à ${DOG_CHEF_PRICE.fresh} par jour, et le plan mixte, moitié frais moitié croquettes, à ${DOG_CHEF_PRICE.mixed} par jour, selon le profil du chien.`),
      paragraph("Le prix exact dépend de son poids, de son âge et de son activité : Dog Chef le calcule après un court questionnaire, avant toute commande."),
      button('Calculer son prix chez Dog Chef', partnerUrl('dog-chef'), 'sponsored nofollow'),
      linkItem('Comparer avec ses croquettes actuelles', siteUrl('/outils/budget'), 'Le coût par mois selon la marque et son poids.'),
    ],
    unsubscribeUrl,
  )
}

/** J18 : Dog Chef et les objections. */
export function dogChefObjectionsEmail(unsubscribeUrl: string, day: string): RenderedEmail {
  const moment = momentFor(day)
  return offerMail(
    'dog-chef',
    'suite-m18',
    moment ? `${moment.lead}, un repas frais qui se garde 10 mois au congélateur` : 'Le repas frais prend-il trop de place au frigo ?',
    "7 jours au frigo, 10 mois au congélateur, et un plan mixte dès 1,16 € par jour.",
    [
      paragraph('Salut,'),
      ...(moment ? [paragraph(moment.intro)] : []),
      paragraph(`Côté prix, le plan mixte commence à ${DOG_CHEF_PRICE.mixed} par jour.`),
      paragraph("Côté frigo, les portions se gardent 7 jours au frais et jusqu'à 10 mois au congélateur, selon Dog Chef : on sort la semaine, le reste attend."),
      paragraph(`Pour un chien difficile, il y a sept recettes fraîches : ${DOG_CHEF_RECIPES.join(', ')}. Elles sont formulées avec des vétérinaires nutritionnistes, selon Dog Chef.`),
      paragraph("Le passage se fait sur 7 à 10 jours en mélangeant l'ancien et le nouveau, comme pour des croquettes. Moi, j'ai mis deux jours à décider que c'était mon idée."),
      linkItem('Notre avis sur Dog Chef : prix, recettes, points faibles', siteUrl('/chien/marque/dog-chef')),
    ],
    unsubscribeUrl,
  )
}

/** J38 : Franklin. */
export function franklinEmail(unsubscribeUrl: string): RenderedEmail {
  return offerMail(
    'franklin',
    'suite-m38',
    'Croquettes à une seule viande : −30 % chez Franklin',
    "Franklin, pionnier du mono-protéine en France : −30 % sur 3 commandes en abonnement, puis −20 %.",
    [
      paragraph('Salut,'),
      paragraph("Pour un chien qui réagit au poulet, la piste la plus simple est une croquette qui n'en contient pas, à voir avec ton vétérinaire. Franklin fait des recettes à une seule viande depuis 2018, avec jusqu'à 70 % de viande."),
      paragraph("L'abonnement est sans engagement : −30 % sur 3 commandes, puis −20 %."),
      button('Voir les recettes Franklin', partnerUrl('franklin'), 'sponsored nofollow'),
    ],
    unsubscribeUrl,
  )
}

/** J58 : Dog Chef pour un chiot ou un senior. */
export function dogChefAgeEmail(unsubscribeUrl: string, day: string): RenderedEmail {
  const moment = momentFor(day)
  return offerMail(
    'dog-chef',
    'suite-m58',
    moment ? `${moment.lead}, un repas frais pour ton chiot ou ton senior` : 'Chiot ou senior : une ration qui suit son âge',
    "Dog Chef recalcule la ration quand le poids change, et ajoute un booster selon l'âge.",
    [
      paragraph('Salut,'),
      ...(moment ? [paragraph(moment.intro)] : []),
      paragraph("Un chiot change de poids chaque semaine, un senior bouge moins : la ration d'il y a trois mois n'est plus la bonne. Dog Chef la recalcule quand le poids change."),
      paragraph("La marque ajoute des compléments selon l'âge. Le Puppy Booster est offert à ses clients jusqu'aux 6 mois du chiot, et le Senior Booster se mélange aux repas d'un chien âgé, selon Dog Chef. Ton vétérinaire reste le bon interlocuteur pour un chien malade."),
    ],
    unsubscribeUrl,
  )
}

/** J78 : les autres repas frais. */
export function otherFreshEmail(unsubscribeUrl: string): RenderedEmail {
  const elmut = CONFIRMED_DISCOUNTS.elmut
  return offerMail(
    'dogfy-diet',
    'suite-m78',
    'Repas frais : deux autres marques à essayer moins cher',
    `Dogfy Diet : ${CONFIRMED_DISCOUNTS['dogfy-diet'] ?? 'offre de bienvenue'}. Elmut : ${elmut ?? 'offre de bienvenue'}.`,
    [
      paragraph('Salut,'),
      paragraph("Dog Chef n'est pas seul sur le repas frais. Si ton chien n'a pas accroché, ou si tu veux comparer, deux marques partenaires ont une offre de bienvenue."),
      paragraph(`Elmut cuisine en Poitou-Charentes, en cuisson douce sous vide${elmut ? ` : ${elmut}` : ''}.`),
      button("Voir l'offre Elmut", partnerUrl('elmut'), 'sponsored nofollow'),
      paragraph('Dogfy Diet livre des sachets prédosés, prêts à servir :'),
    ],
    unsubscribeUrl,
  )
}
