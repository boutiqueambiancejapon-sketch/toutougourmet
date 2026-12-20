import type { Faq } from './facettes'

// @cdc boutique — rayons accessoires des repas (propriétaire, 12/12/2026 : « ajoute les accessoires »). Produits Amazon
// relevés par scripts/accessoires-amazon.ts. Recherches visées (Semrush, 12/12) : boîte / conteneur à croquettes 12 220
// par mois au total, pochette à friandises 4 040. Pas de note de composition : critères lus dans la fiche Amazon.

export const ACCESSOIRES_PATH = '/accessoires-repas-chien'

export interface RayonAccessoire {
  slug: string
  label: string
  h1: [string, string]
  title: string
  description: string
  chapo: string
  /** Recherches envoyées à l'API Amazon */
  requetes: string[]
  /** Le titre Amazon doit correspondre, sinon le produit est écarté */
  garde: RegExp
  faq: Faq[]
}

export const RAYONS_ACCESSOIRES: RayonAccessoire[] = [
  {
    slug: 'boite-croquettes', label: 'Boîte à croquettes', h1: ['Boîte à', 'croquettes'],
    title: 'Boîte à croquettes pour chien : laquelle garde le sac frais ?',
    description: 'Boîtes et conteneurs à croquettes hermétiques pour chien : contenance, fermeture, roulettes et prix Amazon du jour, comparés.',
    chapo: "Une fois le sac ouvert, l'air et l'humidité font rancir les graisses des croquettes en quelques semaines. Une boîte hermétique les garde fraîches et loin des insectes. Voici {n} modèles comparés sur la contenance, la fermeture et le prix.",
    requetes: ['boîte à croquettes hermétique chien', 'conteneur croquettes chien', 'bac à croquettes roulettes'],
    garde: /bo[iî]te|conteneur|bac|r[ée]cipient|container|seau|stockage/i,
    faq: [
      { q: 'Quelle taille de boîte pour un sac de 12 kg ?', a: 'Compte environ 2,5 litres par kilo de croquettes : un sac de 12 kg demande une boîte de 30 litres environ. Les fabricants indiquent souvent la contenance en kilos.' },
      { q: 'Faut-il vider le sac dans la boîte ?', a: "Le mieux est de glisser le sac ouvert dans la boîte : il garde le numéro de lot et la date, et les graisses ne collent pas aux parois. Lave la boîte entre deux sacs." },
    ],
  },
  {
    slug: 'distributeur-croquettes', label: 'Distributeur de croquettes', h1: ['Distributeur de', 'croquettes'],
    title: 'Distributeur de croquettes pour chien : lequel choisir ?',
    description: 'Distributeurs de croquettes automatiques et programmables pour chien : contenance, nombre de repas, prix Amazon du jour.',
    chapo: "Un distributeur programmable sert les repas à heure fixe et en portions égales, pratique si tu rentres tard. Voici {n} modèles comparés sur la contenance, le nombre de repas et le prix.",
    requetes: ['distributeur croquettes automatique chien', 'distributeur croquettes programmable chien'],
    garde: /distributeur|feeder|mangeoire automatique/i,
    faq: [
      { q: 'Un distributeur automatique convient-il à tous les chiens ?', a: "Aux chiens qui mangent des croquettes de taille petite ou moyenne. Les très grosses croquettes bloquent certains modèles : vérifie le diamètre maximal indiqué." },
      { q: 'Peut-on laisser son chien seul un week-end avec un distributeur ?', a: "Non : il faut aussi de l'eau fraîche, une présence et une vérification que l'appareil fonctionne. Il aide pour un retard, pas pour une absence." },
    ],
  },
  {
    slug: 'gamelle-anti-glouton', label: 'Gamelle anti-glouton', h1: ['Gamelle', 'anti-glouton'],
    title: 'Gamelle anti-glouton : laquelle ralentit le plus ton chien ?',
    description: 'Gamelles anti-glouton pour chien qui mange trop vite : matière, taille, antidérapant et prix Amazon du jour.',
    chapo: "Un chien qui avale sa ration en 30 secondes avale aussi de l'air, et les grandes races risquent une torsion d'estomac. Les reliefs d'une gamelle anti-glouton ralentissent le repas. Voici {n} modèles comparés.",
    requetes: ['gamelle anti glouton chien'],
    garde: /anti.?glouton|alimentation lente|slow feed|puzzle/i,
    faq: [
      { q: 'Une gamelle anti-glouton est-elle utile ?', a: 'Pour un chien qui avale sa ration en moins d’une minute, oui : elle ralentit le repas et limite les régurgitations. Choisis une taille adaptée à son museau.' },
    ],
  },
  {
    slug: 'pochette-friandises', label: 'Pochette à friandises', h1: ['Pochette à', 'friandises'],
    title: 'Pochette à friandises pour chien : laquelle choisir ?',
    description: 'Pochettes et sacs à friandises pour le dressage du chien : fermeture, attache, lavage et prix Amazon du jour.',
    chapo: "Pour récompenser au bon moment, la friandise doit sortir en une seconde. Une pochette à la ceinture laisse les mains libres pour la laisse. Voici {n} modèles comparés sur la fermeture, l'attache et le prix.",
    requetes: ['pochette friandises chien', 'sac friandises dressage chien'],
    garde: /pochette|sac|sacoche|pouch|banane/i,
    faq: [
      { q: 'Quelle pochette pour le dressage ?', a: "Une ouverture qui se ferme seule (aimant ou ressort) et une attache ceinture. Une doublure lavable évite les odeurs des friandises molles." },
    ],
  },
  {
    slug: 'gamelle-chien', label: 'Gamelle et bol', h1: ['Gamelle et', 'bol pour chien'],
    title: 'Gamelle pour chien : inox, céramique ou surélevée ?',
    description: 'Gamelles et bols pour chien en inox, céramique ou surélevés : contenance, antidérapant, lavage et prix Amazon du jour.',
    chapo: "L'inox se lave sans garder d'odeur, la céramique pèse assez lourd pour ne pas glisser, et une gamelle surélevée soulage les grands chiens qui mangent tête basse. Voici {n} modèles comparés sur la matière, la contenance et le prix.",
    requetes: ['gamelle inox chien', 'gamelle céramique chien', 'gamelle surélevée chien'],
    garde: /gamelle|bol|écuelle|ecuelle|bowl/i,
    faq: [
      { q: 'Quelle matière choisir pour la gamelle de son chien ?', a: "L'inox ou la céramique : ils se lavent à fond et ne se rayent pas comme le plastique, dont les rayures retiennent les restes de repas." },
      { q: 'Faut-il une gamelle surélevée ?', a: "Pour un grand chien ou un chien âgé qui a mal au dos, elle rend le repas plus confortable. Pour les autres, une gamelle posée au sol convient." },
    ],
  },
  {
    slug: 'tapis-lechage', label: 'Tapis de léchage', h1: ['Tapis de', 'léchage'],
    title: 'Tapis de léchage pour chien : lequel choisir ?',
    description: 'Tapis de léchage pour chien en silicone, à ventouses ou à poser : taille, lavage et prix Amazon du jour.',
    chapo: "Étalée dans les reliefs d'un tapis de léchage, la pâtée se mange coup de langue après coup de langue, bien plus lentement qu'à la gamelle. Voici {n} modèles comparés sur la taille, la fixation et le prix.",
    requetes: ['tapis de léchage chien', 'lick mat chien'],
    garde: /l[ée]chage|lick/i,
    faq: [
      { q: 'Que mettre sur un tapis de léchage ?', a: "Une partie de sa pâtée, du fromage blanc nature ou des croquettes ramollies dans un peu d'eau, en comptant cette quantité dans sa ration du jour." },
      { q: 'Peut-on laisser son chien seul avec un tapis de léchage ?', a: "Mieux vaut rester à côté au début : un chien qui mâchonne le silicone peut en arracher des morceaux. Range le tapis une fois vide." },
    ],
  },
  {
    slug: 'jouet-a-remplir', label: 'Jouet à remplir', h1: ['Jouet à', 'remplir'],
    title: 'Jouet à remplir pour chien : lequel occupe le plus longtemps ?',
    description: 'Jouets à remplir de friandises ou de pâtée pour chien : taille, résistance, lavage et prix Amazon du jour.',
    chapo: "Un jouet creux rempli d'une partie de la ration, passé quelques heures au congélateur, occupe un chien seul bien plus longtemps qu'une gamelle. Voici {n} modèles comparés sur la taille, la résistance et le prix.",
    requetes: ['jouet à remplir chien', 'jouet distributeur friandises chien', 'kong chien'],
    garde: /remplir|distributeur|kong|friandises?|puzzle/i,
    faq: [
      { q: 'Quelle taille de jouet à remplir choisir ?', a: "Un modèle trop grand pour être avalé : le jouet doit dépasser nettement de la gueule. Les fabricants indiquent la taille selon le poids du chien." },
      { q: 'Avec quoi remplir un jouet pour chien ?', a: "Avec une partie de sa ration : croquettes trempées, pâtée ou fromage blanc nature. Retire cette quantité de sa gamelle pour ne pas le faire grossir." },
    ],
  },
  {
    slug: 'fontaine-eau', label: "Fontaine à eau", h1: ['Fontaine à eau', 'pour chien'],
    title: "Fontaine à eau pour chien : laquelle choisir ?",
    description: "Fontaines à eau pour chien : contenance, filtre, bruit, nettoyage et prix Amazon du jour.",
    chapo: "Une fontaine garde l'eau en mouvement et filtrée, et certains chiens qui boivent peu s'y intéressent plus qu'à un bol. Voici {n} modèles comparés sur la contenance, le filtre et le prix.",
    requetes: ['fontaine à eau chien', 'fontaine eau animaux chien'],
    garde: /fontaine|abreuvoir|distributeur d.eau/i,
    faq: [
      { q: 'Une fontaine à eau est-elle utile pour un chien ?', a: "Pour un chien qui boit peu, elle peut l'aider à boire plus souvent. Un chien qui boit d'un coup beaucoup plus que d'habitude doit voir un vétérinaire." },
      { q: 'Tous les combien nettoyer une fontaine ?', a: "Change l'eau tous les jours et lave la fontaine chaque semaine. Le filtre se change selon la notice, en général toutes les deux à quatre semaines." },
    ],
  },
]

export const rayonAccessoire = (slug: string): RayonAccessoire | undefined => RAYONS_ACCESSOIRES.find((r) => r.slug === slug)
