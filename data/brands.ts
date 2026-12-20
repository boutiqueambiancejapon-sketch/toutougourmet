import { CONFIRMED_DISCOUNTS } from './partner-discounts'

export interface BrandScores {
  global: number
  qualiteIngredients: number
  rapportQualitePrix: number
  digestibilite: number
  variantesDisponibles: number
  serviceClient: number
}

export interface Brand {
  slug: string
  name: string
  logo: string
  tagline: string
  affiliateUrl: string
  /** Programme d'affiliation terminé (date) : la marque sort de toutes les listes, offres et boutons. */
  ended?: string
  affiliateCode: string | null
  animal: ('chien' | 'chat')[]
  type: string[]
  scores: BrandScores
  pros: string[]
  cons: string[]
  priceRange: '€' | '€€' | '€€€'
  /** Remise affichée : toujours tirée de data/partner-discounts.ts (seule source) */
  discountOffer: string
  discountCode: string | null
  /** Alerte de disponibilité affichée à la place de l'offre (rupture de stock, etc.) */
  stockNote?: string
  /** Fiche d'identité affichée dans les tableaux et la bande encre (sources : fiches marques et tests publiés). */
  facts: BrandFacts
}

export interface BrandFacts {
  /** Prix indicatif, tel que publié dans la fiche ou le test de la marque */
  price: string
  /** Type d'aliment, en clair */
  format: string
  /** Lieu de fabrication */
  madeIn: string
  /** Mode de livraison */
  delivery: string
  /** Point fort en une phrase courte */
  strength: string
  /** Pour quel chien */
  bestFor: string
}

const ALL_BRANDS: Brand[] = [
  {
    slug: 'franklin',
    name: 'Franklin Pet Food',
    logo: '/images/marques/franklin-logo.webp',
    tagline: 'Pionniers du mono-protéine en France depuis 2018',
    affiliateUrl: 'https://c3po.link/Q3xbJhfapn',
    affiliateCode: null,
    animal: ['chien', 'chat'],
    type: ['croquettes', 'pâtée', 'friandises', 'compléments'],
    scores: {
      global: 4.6,
      qualiteIngredients: 4.7,
      rapportQualitePrix: 4.4,
      digestibilite: 4.5,
      variantesDisponibles: 4.8,
      serviceClient: 4.3,
    },
    pros: [
      "Pionniers du mono-protéine en France, pratique pour un chien allergique",
      "Jusqu'à 70 % de viande, cuisson entre 90 et 110 °C",
      "Formulé avec la Dr Charlotte Dirat (vétérinaire nutritionniste)",
      '4,6/5 sur 12 158 avis Trustpilot au 5 novembre 2026, 100 000 clients revendiqués',
      'Abonnement sans engagement : −30 % sur 3 commandes, puis −20 %',
    ],
    cons: [
      "Fabriqué en Rép. Tchèque (formulé en France, pas made in France)",
      "Livraison parfois problématique (retards, colis bloqués)",
      "Transition alimentaire délicate : prévoir 10 jours minimum",
    ],
    priceRange: '€€',
    discountOffer: CONFIRMED_DISCOUNTS.franklin ?? "",
    discountCode: null,
    facts: {
      price: 'Environ 5,20 à 9 € le kg selon la recette et le sac',
      format: 'Croquettes et pâtées',
      madeIn: 'République tchèque (recettes formulées à Paris)',
      delivery: "Colis, gratuit dès 49 € en point relais avec l'abonnement",
      strength: 'Sans céréales, jusqu’à 70 % de viande',
      bestFor: 'Chien allergique ou à la digestion sensible',
    },
  },
  {
    slug: 'dog-chef',
    name: 'Dog Chef',
    logo: '/images/marques/dogchef-logo.webp',
    tagline: 'Repas frais sur-mesure, livrés à domicile',
    affiliateUrl: 'https://www.dogchef.com/fr/code/WZU7090',
    affiliateCode: 'WZU7090',
    animal: ['chien'],
    type: ['repas frais', 'croquettes'],
    scores: {
      global: 4.8,
      qualiteIngredients: 4.9,
      rapportQualitePrix: 4.3,
      digestibilite: 4.8,
      variantesDisponibles: 4.6,
      serviceClient: 4.7,
    },
    pros: [
      "Élu Produit de l'Année 2026, 4,7/5 sur 5 569 avis Trustpilot au 5 novembre 2026",
      'Recettes formulées avec des vétérinaires nutritionnistes, selon Dog Chef',
      'Ration calculée sur le profil du chien, recalculée quand son poids change',
      'Boosters ciblés : Puppy, Senior, Mobility, Transit',
      'Livraison gratuite incluse',
      'Se conserve 7 jours au frigo et jusqu\'à 10 mois au congélateur',
    ],
    cons: [
      'Uniquement pour les chiens (pas de chat)',
      'Prix plus élevé que les croquettes classiques',
      'Inscription avec profil détaillé obligatoire avant de pouvoir commander',
    ],
    priceRange: '€€€',
    discountOffer: CONFIRMED_DISCOUNTS["dog-chef"] ?? "",
    discountCode: 'WZU7090',
    facts: {
      price: 'Repas frais dès 1,50 € par jour, plan mixte dès 1,16 € par jour, selon le profil du chien',
      format: 'Repas frais, ou mixte avec croquettes',
      madeIn: 'Atelier Dog Chef à Huldenberg (Belgique)',
      delivery: 'Camionnette réfrigérée, livraison gratuite',
      strength: 'Portions recalculées quand le poids du chien change',
      bestFor: 'Chiot, chien en surpoids ou senior',
    },
  },
  {
    slug: 'elmut',
    name: 'Elmut',
    logo: '/images/marques/elmut-logo.webp',
    tagline: 'Repas frais cuisinés maison, livrés chez toi',
    affiliateUrl: 'https://c3po.link/QWMW4k6mbU',
    affiliateCode: null,
    animal: ['chien', 'chat'],
    type: ['repas frais'],
    scores: {
      global: 4.7,
      qualiteIngredients: 4.9,
      rapportQualitePrix: 4.2,
      digestibilite: 4.8,
      variantesDisponibles: 4.3,
      serviceClient: 4.7,
    },
    pros: [
      'Ingrédients de qualité humaine',
      'Sans conservateur ni colorant artificiel',
      'Cuisson douce sous vide à 90 °C',
      'Livraison réfrigérée à domicile',
      'Recettes pour chat aussi (poulet, bœuf, dinde)',
    ],
    cons: [
      'Plus onéreux que les croquettes',
      'Nécessite de la place au frigo',
    ],
    priceRange: '€€€',
    discountOffer: CONFIRMED_DISCOUNTS.elmut ?? "",
    discountCode: null,
    facts: {
      price: 'Environ 55 à 75 € par mois pour un chien de moins de 10 kg',
      format: 'Repas frais cuisinés',
      madeIn: 'Poitou-Charentes, selon le site de la marque',
      delivery: 'Colis réfrigéré Chronofresh',
      strength: 'Cuisson douce et ration calculée au profil du chien',
      bestFor: 'Chien senior ou en surpoids',
    },
  },
  {
    slug: 'ultra-premium-direct',
    name: 'Ultra Premium Direct',
    logo: '/images/marques/ultrapremiumdirect-logo.webp',
    tagline: 'Croquettes vendues en direct, sans animalerie ni intermédiaire',
    affiliateUrl: 'https://c3po.link/QqJYNnzYD8',
    affiliateCode: null,
    animal: ['chien', 'chat'],
    type: ['croquettes', 'pâtée', 'friandises'],
    scores: {
      global: 4.4,
      qualiteIngredients: 4.3,
      rapportQualitePrix: 4.7,
      digestibilite: 4.4,
      variantesDisponibles: 4.5,
      serviceClient: 4.6,
    },
    pros: [
      "Vente directe : jusqu'à 40 % de moins que des marques équivalentes en animalerie, selon la marque",
      "Prébiotiques FOS et MOS ajoutés pour le confort digestif",
      "Sans colorants ni additifs artificiels",
      "Gamme complète chien et chat (croquettes, pâtées, friandises)",
      "« Fabriqué en France » indiqué sur la fiche produit",
    ],
    cons: [
      "La marque dit faire produire ses croquettes par des sous-traitants français, qu'elle ne nomme pas",
      "Présence de protéines végétales (pois) sur certaines recettes",
      "Taux de glucides parfois élevé (jusqu'à 35 % MS sur certaines formules)",
    ],
    priceRange: '€€',
    discountOffer: CONFIRMED_DISCOUNTS["ultra-premium-direct"] ?? "",
    discountCode: null,
    facts: {
      price: 'Environ 3 à 5 € le kg selon la gamme',
      format: 'Croquettes, pâtées et friandises',
      madeIn: 'Sous-traitants français non nommés, selon la marque',
      delivery: 'Gratuite dès 64 € au 5 novembre 2026',
      strength: 'Le prix au kilo le plus bas de la sélection',
      bestFor: 'Chien adulte sans souci particulier, budget serré',
    },
  },
  {
    slug: 'dogfy-diet',
    name: 'Dogfy Diet',
    logo: '/images/marques/dogfy-diet-logo.webp',
    tagline: 'Repas frais cuits sous vide, livrés en sachets prédosés',
    affiliateUrl: 'https://tidd.ly/4jT3Tqg',
    affiliateCode: null,
    animal: ['chien'],
    type: ['repas frais'],
    scores: {
      global: 4.4,
      qualiteIngredients: 4.4,
      rapportQualitePrix: 4.2,
      digestibilite: 4.3,
      variantesDisponibles: 4.0,
      serviceClient: 3.9,
    },
    pros: [
      'Cuisson sous vide à température douce',
      'Sachets prédosés, prêts à servir',
      'Abonnement sans engagement et suivi nutritionnel gratuit',
      'Menu bœuf : 60,5 % de bœuf et 26 % de carotte',
      '4,4/5 sur 12 609 avis Trustpilot au 5 novembre 2026',
    ],
    cons: [
      "Prélèvements de l'abonnement mal compris et résiliation jugée difficile dans une partie des avis",
      'Quelques sachets livrés abîmés selon les avis',
      'Menu bœuf riche (37,5 % de matières grasses sur matière sèche) : à doser avec soin chez un chien en surpoids',
    ],
    priceRange: '€€€',
    discountOffer: CONFIRMED_DISCOUNTS["dogfy-diet"] ?? "",
    discountCode: null,
    facts: {
      price: 'Environ 50 à 200 € par mois, de 5 à 40 kg',
      format: 'Repas frais cuits sous vide',
      madeIn: 'Non communiqué',
      delivery: 'Sachets prédosés, 30 jours au réfrigérateur ou 1 an au congélateur selon la marque',
      strength: 'Sachets prédosés et suivi nutritionnel gratuit',
      bestFor: 'Chien difficile à nourrir',
    },
  },
  {
    slug: 'fidelis',
    name: 'Fidelis',
    logo: '/images/marques/fidelis-logo.webp',
    tagline: 'Menus frais en bocaux de verre, cuits à la vapeur douce',
    // Fidelis France a mis fin au programme le 30/11/2026 (e-mail du 28/11) : plus aucun lien ni bouton.
    affiliateUrl: 'https://fidelis.fr/',
    ended: '2026-11-30',
    affiliateCode: null,
    animal: ['chien'],
    type: ['menus en bocaux'],
    scores: {
      global: 4.0,
      qualiteIngredients: 4.3,
      rapportQualitePrix: 4.0,
      digestibilite: 4.0,
      variantesDisponibles: 4.2,
      serviceClient: 3.5,
    },
    pros: [
      'Bocaux en verre qui se gardent hors du frigo avant ouverture',
      '8 recettes, dont cheval et chèvre',
      '70 % de viande dans les recettes poulet, bœuf et cheval',
      'Cuisson vapeur douce, recettes développées avec la vétérinaire Anita Kröger',
      'Environ 11 à 12,50 € le kilo',
    ],
    cons: [
      'Tous les menus en bocaux affichés en rupture de stock (« Sold Out ») au 1er novembre 2026',
      "Pas de page Trustpilot pour fidelis.fr : peu d'avis clients vérifiables",
    ],
    priceRange: '€€',
    discountOffer: '',
    discountCode: null,
    facts: {
      price: 'Environ 11 à 12,50 € le kg',
      format: 'Menus en bocaux de verre',
      madeIn: 'Allemagne (Sanadog GmbH)',
      delivery: "Colis depuis l'Allemagne, 2 à 5 jours ouvrés",
      strength: 'Bocaux qui se gardent au placard avant ouverture',
      bestFor: "Chien qui a besoin d'une viande peu courante (cheval, chèvre)",
    },
    stockNote: 'Bocaux en rupture de stock au 1er novembre 2026',
  },
]

/** Marques partenaires actives (programme en cours). */
export const brands: Brand[] = ALL_BRANDS.filter((b) => !b.ended)

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}

/** Libellé de la case « offre » : l'offre de bienvenue, sinon l'alerte de stock. */
export function brandOfferLabel(brand: Brand): string {
  return brand.discountOffer || brand.stockNote || "Pas d'offre de bienvenue"
}

/** Couleurs par marque (jetons V2) : encre pour le texte, fond teinté, pastille. */
export interface BrandTone {
  ink: string
  bg: string
  pill: string
}

const BRAND_TONES: Record<string, BrandTone> = {
  franklin: { ink: 'var(--green-ink)', bg: 'var(--green-bg)', pill: 'var(--green)' },
  elmut: { ink: 'var(--rose-ink)', bg: 'var(--rose-bg)', pill: 'var(--rose)' },
  'ultra-premium-direct': { ink: 'var(--blue-ink)', bg: 'var(--blue-bg)', pill: 'var(--blue)' },
  'dog-chef': { ink: 'var(--amber-ink)', bg: 'var(--amber-bg)', pill: 'var(--amber)' },
  'dogfy-diet': { ink: 'var(--orange-ink)', bg: 'var(--cream-2)', pill: 'var(--amber)' },
  fidelis: { ink: 'var(--ink-2)', bg: 'var(--cream-2)', pill: 'var(--line)' },
}

export function brandTone(slug: string): BrandTone {
  return BRAND_TONES[slug] ?? { ink: 'var(--orange-ink)', bg: 'var(--cream-2)', pill: 'var(--line)' }
}

/** Initiales affichées quand aucun logo n'est disponible (« Dogfy Diet » → « DD »). */
export function brandInitials(brand: Brand): string {
  return brand.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('')
}

/** Marques qui ont déjà des pages duel « a-vs-b » : aucun nouveau duel pour les autres. */
export const DUEL_BRAND_SLUGS: readonly string[] = ['franklin', 'elmut', 'ultra-premium-direct', 'dog-chef']

export function getDuelPairs(): [Brand, Brand][] {
  const duelBrands = brands.filter((b) => DUEL_BRAND_SLUGS.includes(b.slug))
  const pairs: [Brand, Brand][] = []
  for (let i = 0; i < duelBrands.length; i++) {
    for (let j = i + 1; j < duelBrands.length; j++) pairs.push([duelBrands[i], duelBrands[j]])
  }
  return pairs
}

/** Adresse finale de la page d'une marque : une marque dont la page redirige (next.config.ts) renvoie directement vers sa destination,
 *  pour ne jamais faire passer un lien interne par une redirection (audit SEO du 29/11/2026). */
const BRAND_REDIRECTS: Record<string, string> = {
  'dogfy-diet': '/chien/avis-marques/avis-dogfy-diet-repas-frais-chien',
  fidelis: '/chien/avis-marques/avis-fidelis-menus-frais-chien-bocaux',
  'petty-well': '/chien/marque/ultra-premium-direct',
}
export const brandPath = (slug: string): string => BRAND_REDIRECTS[slug] ?? `/chien/marque/${slug}`
