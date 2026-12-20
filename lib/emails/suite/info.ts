import { FREE_MONTHLY_SCANS } from '@/lib/scanner/config'
import { button, linkItem, paragraph, renderEmail, siteUrl, type EmailBlock, type RenderedEmail } from '../layout'
import { DOG_CHEF_PRICE, SUITE_REASON, brandLine, partnerNote } from './common'

// @cdc e-mails — e-mails « on apprend quelque chose » de la suite du 20/12/2026 : un fait tiré de
// nos articles, puis les marques à acheter, Dog Chef en tête quand c'est juste. Aucune allégation
// santé au nom du site, aucun « testé ». Voix de Milo (validée le 2026-11-04).

const mail = (subject: string, preheader: string, blocks: EmailBlock[], unsubscribeUrl: string): RenderedEmail =>
  renderEmail({ subject, preheader, blocks: [...blocks, partnerNote(), paragraph('Milo')], unsubscribeUrl, reason: SUITE_REASON })

/** J2 : croquettes ou repas frais. */
export function freshOrKibbleEmail(unsubscribeUrl: string): RenderedEmail {
  return mail(
    "Croquettes ou repas frais : la différence tient à l'eau",
    "Une croquette contient 8 à 12 % d'eau, un repas frais 70 à 80 %.",
    [
      paragraph('Salut,'),
      paragraph("Une croquette contient 8 à 12 % d'eau, un repas frais 70 à 80 %. Pour les mêmes calories, la gamelle de repas frais est donc bien plus pleine. Moi, je la renifle deux fois au lieu de cinq."),
      paragraph("La croquette garde deux atouts : elle coûte moins cher au kilo et se garde des semaines dans le placard. Beaucoup de maîtres mélangent les deux."),
      button("Lire le comparatif complet", siteUrl('/chien/avis-marques/repas-frais-vs-croquettes-chien')),
      paragraph('Les marques que je conseille, selon ton choix :'),
      brandLine('dog-chef', `Repas frais dès ${DOG_CHEF_PRICE.fresh} par jour, ou plan mixte frais et croquettes dès ${DOG_CHEF_PRICE.mixed} par jour, selon le profil du chien. Cuisiné en Belgique.`),
      brandLine('franklin', "Croquettes mono-protéine, jusqu'à 70 % de viande. Pratique pour un chien qui réagit à une viande."),
      brandLine('ultra-premium-direct', 'Croquettes vendues en direct, environ 3 à 5 € le kilo selon la gamme.'),
    ],
    unsubscribeUrl,
  )
}

/** J9 : lire une étiquette, puis le scanner. */
export function labelEmail(unsubscribeUrl: string): RenderedEmail {
  return mail(
    'Le premier ingrédient du paquet dit presque tout',
    'Les ingrédients sont classés par poids avant cuisson. Le scanner fait la lecture pour toi.',
    [
      paragraph('Salut,'),
      paragraph("Au dos du sac, les ingrédients sont rangés du plus lourd au plus léger, pesés avant cuisson. Une viande fraîche à 30 % contient 70 % d'eau : une fois cuite, elle ne pèse plus qu'environ 10 % du produit fini. Le loup dans la neige, sur le devant, est de la décoration."),
      paragraph(`Le scanner lit la composition et donne une note sur 100. Code-barres connu : la note s'affiche sans compte. Sinon, une photo de l'étiquette suffit, avec un compte gratuit (${FREE_MONTHLY_SCANS} analyses par photo par mois).`),
      button('Scanner un paquet', siteUrl('/scanner')),
      linkItem("Lire une étiquette de croquettes", siteUrl('/chien/alimentation-quotidienne/comprendre-etiquette-croquettes-chien')),
      paragraph('Deux compositions qui nomment leur viande en premier :'),
      brandLine('dog-chef', "Croquettes au poulet, au canard, à la dinde, au bœuf ou à l'agneau frais, chacune avec une seule viande."),
      brandLine('franklin', 'Mono-protéine aussi, sans céréales.'),
    ],
    unsubscribeUrl,
  )
}

/** J28 : la ration. */
export function rationInfoEmail(unsubscribeUrl: string): RenderedEmail {
  return mail(
    'Combien de grammes par jour pour ton chien ?',
    'La dose du paquet vaut pour un chien moyen. Le calculateur part du tien.',
    [
      paragraph('Salut,'),
      paragraph("La dose imprimée sur le paquet vaut pour un chien moyen. Un chien stérilisé, âgé ou peu actif a besoin de moins, un sportif de plus. On a voulu mesurer ma ration une fois, j'ai regardé ailleurs."),
      paragraph('Le calculateur part de son poids, de son âge et de son activité, et donne les grammes par jour.'),
      button('Calculer sa ration', siteUrl('/outils/ration')),
      linkItem('Son poids de forme', siteUrl('/outils/poids'), "Pour savoir s'il doit perdre ou prendre quelques kilos."),
      paragraph('Si tu préfères ne plus peser :'),
      brandLine('dog-chef', 'Ration calculée sur le profil du chien, recalculée quand son poids change. Les portions arrivent prêtes.'),
    ],
    unsubscribeUrl,
  )
}

/** J48 : les friandises. */
export function treatsEmail(unsubscribeUrl: string): RenderedEmail {
  return mail(
    'Friandises : 10 % de ses calories, pas plus',
    'Une friandise ajoute des calories à la ration. Le repère des vétérinaires : 10 %.',
    [
      paragraph('Salut,'),
      paragraph("Une friandise s'ajoute à la ration du jour. Le repère courant des vétérinaires : pas plus de 10 % des calories. Les meilleures tiennent en un seul ingrédient, un poisson séché ou un bâton de carotte. Je suis pour, en quantité raisonnable. Raisonnable selon moi."),
      button('Le guide des friandises naturelles', siteUrl('/chien/alimentation-quotidienne/friandises-naturelles-chien-guide')),
      linkItem('Le classement des friandises', siteUrl('/meilleures-friandises'), 'Les friandises notées avec leur propre barème.'),
      paragraph('Côté partenaires :'),
      brandLine('dog-chef', "Friandises 100 % viande (filets de poulet séchés, tendons de bœuf) et bois d'olivier à mâcher, en complément de la box."),
      brandLine('franklin', 'Friandises et compléments dans la même boutique que ses croquettes.'),
    ],
    unsubscribeUrl,
  )
}

/** J68 : changer d'aliment. */
export function transitionEmail(unsubscribeUrl: string): RenderedEmail {
  return mail(
    "Changer de croquettes sans casse : 7 à 10 jours",
    "L'intestin du chien met 5 à 7 jours à s'habituer à un nouveau menu.",
    [
      paragraph('Salut,'),
      paragraph("Un changement brutal de croquettes finit souvent en diarrhée ou en gamelle boudée. L'intestin met 5 à 7 jours à s'habituer : on mélange l'ancien et le nouveau aliment sur 7 à 10 jours, et sur 14 jours ou plus pour un chiot, un senior ou un chien sensible."),
      button('Le plan jour par jour', siteUrl('/chien/alimentation-quotidienne/transition-alimentaire-chien')),
      paragraph("Pour passer au repas frais, trois marques livrent à domicile :"),
      brandLine('dog-chef', `Dès ${DOG_CHEF_PRICE.fresh} par jour, livré en camionnette réfrigérée.`),
      brandLine('elmut', 'Repas cuisinés en Poitou-Charentes, cuisson douce sous vide.'),
      brandLine('dogfy-diet', 'Sachets prédosés, cuits sous vide.'),
    ],
    unsubscribeUrl,
  )
}

/** J88 : dernier e-mail de la suite. */
export function lastSuiteEmail(unsubscribeUrl: string): RenderedEmail {
  return mail(
    'Trois mois de conseils : la suite, une lettre par mois',
    'Ton compte, le scanner et le guide du mois restent là. Moi aussi.',
    [
      paragraph('Salut,'),
      paragraph("Ça fait trois mois que je t'écris. À partir de maintenant, je passe à une lettre par mois : un guide, une recette, une offre vérifiée."),
      paragraph('Tout reste en place sur le site :'),
      linkItem('Le compte de ton chien', siteUrl('/compte'), 'Sa ration du jour, ses rappels et le guide PDF du mois.'),
      linkItem('Le scanner', siteUrl('/scanner'), 'La note sur 100 de ses croquettes.'),
      linkItem('Toutes les offres de nos partenaires', siteUrl('/codes-promo')),
      brandLine('dog-chef', `Si tu hésites encore pour le repas frais : dès ${DOG_CHEF_PRICE.mixed} par jour en plan mixte.`),
    ],
    unsubscribeUrl,
  )
}
