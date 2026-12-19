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
]

export const rayonAccessoire = (slug: string): RayonAccessoire | undefined => RAYONS_ACCESSOIRES.find((r) => r.slug === slug)
