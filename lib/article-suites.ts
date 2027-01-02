// @cdc cro — suite logique des articles les plus lus (02/01/2027) : où va le lecteur une fois sa question réglée.
// `lien` remplace le lien secondaire de l'encart du milieu (l'offre Dog Chef reste) ; `lire` passe en tête de « À lire ensuite ».
// Aucune vente sur une page d'urgence ou de maladie : seulement des guides.

export interface ArticleSuite {
  lien?: { label: string; href: string }
  lire: string[]
}

const PATEES = { label: 'Ou vois les pâtées les mieux notées', href: '/chien/alimentation-quotidienne/meilleures-patees-chien' }

const SUITES: Record<string, ArticleSuite> = {
  'quelle-quantite-patee-chien-par-jour': { lien: PATEES, lire: ['meilleures-patees-chien', 'croquettes-ou-patee', 'conserver-patee-chien-apres-ouverture'] },
  'conserver-patee-chien-apres-ouverture': { lien: PATEES, lire: ['meilleures-patees-chien', 'quelle-quantite-patee-chien-par-jour', 'comprendre-etiquette-patee-chien'] },
  'psyllium-chien-bienfaits-dosage': {
    lien: { label: 'Ou vois les croquettes pour digestion sensible', href: '/chien/alimentation-quotidienne/croquettes-chien-digestion-sensible' },
    lire: ['croquettes-chien-digestion-sensible', 'croquettes-chien-constipation', 'diarrhee-chien-que-faire-alimentation'],
  },
  'graine-de-lin-chien-bienfaits-dosage': {
    lien: { label: 'Ou compare les sources d’oméga-3', href: '/chien/alimentation-quotidienne/omega-3-chien-comparatif-sources' },
    lire: ['omega-3-chien-comparatif-sources', 'huile-saumon-chien-bienfaits-dosage', 'alimentation-beau-pelage-chien-guide'],
  },
  'avis-croquettes-orlando-lidl': { lire: ['comprendre-etiquette-croquettes-chien', 'transition-alimentaire-chien', 'meilleures-croquettes-petit-chien'] },
  'meilleures-patees-chien': { lire: ['quelle-quantite-patee-chien-par-jour', 'croquettes-ou-patee', 'comprendre-etiquette-patee-chien'] },
  'pancreatite-chien-alimentation-guide': { lire: ['croquettes-chien-digestion-sensible', 'transition-alimentaire-chien', 'diarrhee-chien-que-faire-alimentation'] },
  'nourriture-spitz-nain': { lire: ['meilleures-croquettes-petit-chien', 'croquettes-chien-tartre', 'croquettes-chien-sterilise'] },
}

export const suiteDe = (slug: string): ArticleSuite | undefined => SUITES[slug]
