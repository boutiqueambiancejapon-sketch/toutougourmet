import { fallbackSlotFor } from '@/data/image-utils'

/**
 * Mapping catégorie (libellé frontmatter) → présentation blog hub.
 * Utilisé pour les chips, les covers Illustration et les cards.
 *
 * Source de vérité unique pour les couleurs par catégorie. Les composants
 * dérivent leur palette depuis `pillVar`/`bgVar`/`textOnVar` — ne pas
 * hardcoder de couleurs dans les cards.
 */

export interface CategoryVisual {
  /** Slot Illustration à utiliser pour cette catégorie (featured card) */
  slot: string
  /** Pill colorée (pastel saturé) — ex: chips de filtres, accent */
  pillVar: string
  /** Fond pâle de la card en mode Option C */
  bgVar: string
  /** Couleur texte foncée lisible sur fond pillVar / bgVar */
  textOnVar: string
  /** Emoji catégorie (utilisé en watermark sur les cards) */
  emoji: string
}

const DEFAULT_VISUAL: CategoryVisual = {
  slot: 'cat-nutrition',
  pillVar: 'var(--pill-amber)',
  bgVar: 'var(--bg-amber)',
  textOnVar: 'var(--text-on-amber)',
  emoji: '📚',
}

const CATEGORY_TABLE: Record<string, CategoryVisual> = {
  Alimentation: {
    slot: 'cat-alimentation',
    pillVar: 'var(--pill-rose)',
    bgVar: 'var(--bg-rose)',
    textOnVar: 'var(--text-on-rose)',
    emoji: '🥩',
  },
  Santé: {
    slot: 'cat-sante',
    pillVar: 'var(--pill-green)',
    bgVar: 'var(--bg-green)',
    textOnVar: 'var(--text-on-green)',
    emoji: '💊',
  },
  'Avis & Comparatif': {
    slot: 'cat-avis-marques',
    pillVar: 'var(--pill-blue)',
    bgVar: 'var(--bg-blue)',
    textOnVar: 'var(--text-on-blue)',
    emoji: '🔍',
  },
  Race: {
    slot: 'cat-par-race',
    pillVar: 'var(--pill-amber)',
    bgVar: 'var(--bg-amber)',
    textOnVar: 'var(--text-on-amber)',
    emoji: '🐕',
  },
  'Urgences & Intoxications': {
    slot: 'cat-urgences',
    pillVar: 'var(--pill-rose)',
    bgVar: 'var(--bg-rose)',
    textOnVar: 'var(--text-on-rose)',
    emoji: '⚠️',
  },
  Comportement: {
    slot: 'cat-comportement',
    pillVar: 'var(--pill-blue)',
    bgVar: 'var(--bg-blue)',
    textOnVar: 'var(--text-on-blue)',
    emoji: '🐾',
  },
}

export function getCategoryVisual(label: string): CategoryVisual {
  return CATEGORY_TABLE[label] ?? DEFAULT_VISUAL
}

/**
 * Ordre préféré des chips dans la barre de filtres (les catégories absentes
 * du tableau d'articles ne seront pas affichées).
 */
export const CATEGORY_ORDER: string[] = [
  'Alimentation',
  'Santé',
  'Avis & Comparatif',
  'Race',
  'Urgences & Intoxications',
  'Comportement',
]

/**
 * Articles de race (slugs `nourriture-{breed}`) → slot de cover dédié.
 * Chaque race a maintenant son image unique (.webp pour les 6 historiques,
 * .jpg pour le batch Gemini de 36 races). La fallback `breed-generic`
 * reste disponible pour toute future race non encore mappée.
 */
const BREED_SLOT_BY_SLUG: Record<string, string> = {
  // Batch 1 — webp historique
  'labrador-retriever': 'breed-labrador',
  'golden-retriever': 'breed-golden',
  'bouledogue-francais': 'breed-bouledogue',
  'berger-australien': 'breed-berger-australien',
  chihuahua: 'breed-chihuahua',
  'cavalier-king-charles': 'breed-cavalier',
  // Batch 2 — jpg Gemini (36 races)
  'akita-inu': 'breed-akita-inu',
  'basset-hound': 'breed-basset-hound',
  beagle: 'breed-beagle',
  'berger-allemand': 'breed-berger-allemand',
  'berger-belge-malinois': 'breed-berger-belge-malinois',
  'berger-de-beauce': 'breed-berger-de-beauce',
  'berger-des-shetland': 'breed-berger-des-shetland',
  'bichon-frise': 'breed-bichon-frise',
  'border-collie': 'breed-border-collie',
  'bouledogue-anglais': 'breed-bouledogue-anglais',
  'bouvier-bernois': 'breed-bouvier-bernois',
  boxer: 'breed-boxer',
  'cane-corso': 'breed-cane-corso',
  caniche: 'breed-caniche',
  carlin: 'breed-carlin',
  'chow-chow': 'breed-chow-chow',
  'cocker-spaniel': 'breed-cocker-spaniel',
  dachshund: 'breed-dachshund',
  dalmatien: 'breed-dalmatien',
  doberman: 'breed-doberman',
  'epagneul-breton': 'breed-epagneul-breton',
  'husky-siberien': 'breed-husky-siberien',
  'jack-russell-terrier': 'breed-jack-russell-terrier',
  rottweiler: 'breed-rottweiler',
  'saint-bernard': 'breed-saint-bernard',
  samoyed: 'breed-samoyed',
  'schnauzer-nain': 'breed-schnauzer-nain',
  'shiba-inu': 'breed-shiba-inu',
  'shih-tzu': 'breed-shih-tzu',
  'spitz-nain': 'breed-spitz-nain',
  'staffordshire-bull-terrier': 'breed-staffordshire-bull-terrier',
  teckel: 'breed-teckel',
  'terre-neuve': 'breed-terre-neuve',
  'welsh-corgi-pembroke': 'breed-welsh-corgi-pembroke',
  westie: 'breed-westie',
  'yorkshire-terrier': 'breed-yorkshire-terrier',
}

/**
 * Articles génériques (non-race) avec featured image dédiée.
 * Alimenté par la tâche planifiée `toutougourmet-daily-article` qui génère
 * une image unique par article via Nano Banana et ajoute le slot correspondant
 * à `data/images-manifest.ts` (ou `data/extra-image-slots.ts` quand le manifest
 * principal est trop volumineux pour être réécrit via l'API). Le slot suit la
 * convention `art-{slug}` (.jpeg).
 *
 * La présence d'une entrée ici remplace la cover de catégorie par défaut
 * (cf. `getArticleSlot`) — c'est le mécanisme « featured image » par article.
 * Elle écrase aussi la cover breed historique pour les articles de race.
 */
const ARTICLE_SLOT_BY_SLUG: Record<string, string> = {
  'avis-royal-canin-bichon-frise-adulte': 'art-avis-royal-canin-bichon-frise-adulte',
  'chien-peut-manger-citron': 'art-chien-peut-manger-citron',
  'chien-avion-repas-avant-vol': 'art-chien-avion-repas-avant-vol',
  'avis-royal-canin-x-small-adult': 'art-avis-royal-canin-x-small-adult',
  'avis-royal-canin-berger-allemand-chiot': 'art-avis-royal-canin-berger-allemand-chiot',
  'avis-royal-canin-sterilised-medium': 'art-avis-royal-canin-sterilised-medium',
  'os-a-macher-chien': 'art-os-a-macher-chien',
  'chien-a-bu-alcool-urgence': 'art-chien-a-bu-alcool-urgence',
  'avis-pro-plan-large-athletic-puppy-sensitive-digestion': 'art-avis-pro-plan-large-athletic-puppy-sensitive-digestion',
  'avis-royal-canin-medium-starter': 'art-avis-royal-canin-medium-starter',
  'chien-peut-manger-quinoa': 'art-chien-peut-manger-quinoa',
  'croquettes-chien-moyen': 'art-croquettes-chien-moyen',
  'avis-eukanuba-west-highland': 'art-avis-eukanuba-west-highland',
  'avis-royal-canin-maxi-adulte': 'art-avis-royal-canin-maxi-adulte',
  'avis-acana-adult-small-breed': 'art-avis-acana-adult-small-breed',
  'croquettes-grand-chien': 'art-croquettes-grand-chien',
  'avis-ultima-petit-junior-poulet': 'art-avis-ultima-petit-junior-poulet',
  'avis-royal-canin-golden-retriever-chiot': 'art-avis-royal-canin-golden-retriever-chiot',
  'chien-sterilise-changer-croquettes': 'art-chien-sterilise-changer-croquettes',
  'croquettes-senior-quel-age': 'art-croquettes-senior-quel-age',
  'quantite-croquettes-chiot': 'art-quantite-croquettes-chiot',
  'croquettes-light-ou-sterilise-chien': 'art-croquettes-light-ou-sterilise-chien',
  'avis-real-nature-wilderness-pure-salmon': 'art-avis-real-nature-wilderness-pure-salmon',
  'chien-peut-manger-saucisson': 'art-chien-peut-manger-saucisson',
  'chien-maigrit-perte-de-poids': 'art-chien-maigrit-perte-de-poids',
  'chien-mange-nougat': 'art-chien-mange-nougat',
  'chien-galette-des-rois': 'art-chien-galette-des-rois',
  'chien-peut-manger-beurre': 'art-chien-peut-manger-beurre',
  'chien-peut-manger-moules': 'art-chien-peut-manger-moules',
  'avis-natures-variety-no-grain-mini': 'art-avis-natures-variety-no-grain-mini',
  'fromage-a-macher-chien': 'art-fromage-a-macher-chien',
  'avis-royal-canin-giant-chiot': 'art-avis-royal-canin-giant-chiot',
  'avis-royal-canin-giant-junior': 'art-avis-royal-canin-giant-junior',
  'croquettes-chiot-petite-race': 'art-croquettes-chiot-petite-race',
  'royal-canin-vs-hills': 'art-royal-canin-vs-hills',
  'eukanuba-vs-pro-plan': 'art-eukanuba-vs-pro-plan',
  'edgard-cooper-vs-royal-canin': 'art-edgard-cooper-vs-royal-canin',
  'pro-plan-vs-hills': 'art-pro-plan-vs-hills',
  'chien-mange-sel-urgence': 'art-chien-mange-sel-urgence',
  'avis-royal-canin-dermacomfort-mini': 'art-avis-royal-canin-dermacomfort-mini',
  'chien-peut-manger-dattes': 'art-chien-peut-manger-dattes',
  'chien-peut-manger-pois-chiches': 'art-chien-peut-manger-pois-chiches',
  'chien-peut-manger-grenade': 'art-chien-peut-manger-grenade',
  'repas-frais-chien-senior': 'art-repas-frais-chien-senior',
  'combien-coute-chien-par-an': 'art-combien-coute-chien-par-an',
  'chien-peut-manger-boudin': 'art-chien-peut-manger-boudin',
  'chien-allergique-poulet-dinde': 'art-chien-allergique-poulet-dinde',
  'esperance-vie-chien-race-poids': 'art-esperance-vie-chien-race-poids',
  'avis-eukanuba-berger-allemand': 'art-avis-eukanuba-berger-allemand',
  'repas-frais-chiot-age-quantite': 'art-repas-frais-chiot-age-quantite',
  'chien-peut-manger-litchi': 'art-chien-peut-manger-litchi',
  'avis-royal-canin-chihuahua-puppy': 'art-avis-royal-canin-chihuahua-puppy',
  'croquettes-premium-ou-supermarche': 'art-croquettes-premium-ou-supermarche',
  'complement-alimentaire-chien-senior': 'art-complement-alimentaire-chien-senior',
  'complement-alimentaire-chien-demangeaisons': 'art-complement-alimentaire-chien-demangeaisons',
  'complement-alimentaire-articulation-chien': 'art-complement-alimentaire-articulation-chien',
  'avis-natures-variety-healthy-grains-chiot-mini': 'art-avis-natures-variety-healthy-grains-chiot-mini',
  'avis-natures-variety-healthy-grains-mini': 'art-avis-natures-variety-healthy-grains-mini',
  'fruits-chien-peut-manger-liste': 'art-fruits-chien-peut-manger-liste',
  'avis-select-gold-complete-adulte-medium-poulet': 'art-avis-select-gold-complete-adulte-medium-poulet',
  'avis-select-gold-complete-senior-maxi-poulet': 'art-avis-select-gold-complete-senior-maxi-poulet',
  'avis-real-nature-country-selection-scandinavia': 'art-avis-real-nature-country-selection-scandinavia',
  'chien-peut-manger-panais': 'art-chien-peut-manger-panais',
  'quelles-croquettes-choisir-maxi-zoo': 'art-quelles-croquettes-choisir-maxi-zoo',
  'chien-peut-manger-pain-epices': 'art-chien-peut-manger-pain-epices',
  'chien-bien-nourri-signes': 'art-chien-bien-nourri-signes',
  'partir-vacances-chien-liste-a-emporter': 'art-partir-vacances-chien-liste-a-emporter',
  'avis-edgard-cooper-barquette': 'art-avis-edgard-cooper-barquette',
  'avis-pro-plan-puppy-medium-sensitive-digestion': 'art-avis-pro-plan-puppy-medium-sensitive-digestion',
  'complement-alimentaire-chien': 'art-complement-alimentaire-chien',
  'chien-peut-manger-kaki': 'art-chien-peut-manger-kaki',
  'chien-peut-manger-choux-de-bruxelles': 'art-chien-peut-manger-choux-de-bruxelles',
  'chien-peut-manger-huitres': 'art-chien-peut-manger-huitres',
  'chien-peut-manger-saint-jacques': 'art-chien-peut-manger-saint-jacques',
  'royal-canin-vs-pro-plan': 'art-royal-canin-vs-pro-plan',
  'orijen-vs-acana': 'art-orijen-vs-acana',
  'pourquoi-chien-se-gratte': 'art-pourquoi-chien-se-gratte',
  'chien-peut-manger-ketchup': 'art-chien-peut-manger-ketchup',
  'avis-whimzees': 'art-avis-whimzees',
  'comment-savoir-si-chien-trop-gros': 'art-comment-savoir-si-chien-trop-gros',
  'avis-dentalife': 'art-avis-dentalife',
  'avis-dentastix': 'art-avis-dentastix',
  'chien-ne-mange-plus-reste-couche': 'art-chien-ne-mange-plus-reste-couche',
  'avis-cesar': 'art-avis-cesar',
  'combien-croquettes-chien-10-kg': 'art-combien-croquettes-chien-10-kg',
  'chien-peut-manger-curry': 'art-chien-peut-manger-curry',
  'chien-peut-manger-skyr': 'art-chien-peut-manger-skyr',
  'avis-natures-variety': 'art-avis-natures-variety',
  'avis-ultima': 'art-avis-ultima',
  'avis-advance': 'art-avis-advance',
  'avis-pedigree': 'art-avis-pedigree',
  'avis-carnilove': 'art-avis-carnilove',
  'avis-eukanuba': 'art-avis-eukanuba',
  'avis-multifit': 'art-avis-multifit',
  'chien-peut-manger-choucroute': 'art-chien-peut-manger-choucroute',
  'chien-peut-manger-merguez': 'art-chien-peut-manger-merguez',
  'chien-peut-manger-foie-gras': 'art-chien-peut-manger-foie-gras',
  'avis-real-nature': 'art-avis-real-nature',
  'avis-atavik': 'art-avis-atavik',
  'avis-select-gold': 'art-avis-select-gold',
  'avis-premiere': 'art-avis-premiere',
  'avis-edgard-cooper': 'art-avis-edgard-cooper',
  'chien-peut-manger-paprika': 'art-chien-peut-manger-paprika',
  'friandises-franklin-avis-composition': 'art-friandises-franklin-avis-composition',
  'calendrier-avent-chien': 'art-calendrier-avent-chien',
  'zinc-chien-carence-besoins-sources': 'art-zinc-chien-carence-besoins-sources',
  'chien-mange-cafe-urgence': 'art-chien-mange-cafe-urgence',
  // Urgences : covers dédiées générées le 2026-11-01 (remplacent la photo chocolat partagée)
  'chien-mange-raisin-urgence': 'art-chien-mange-raisin-urgence',
  'chien-mange-ail-oignon-urgence': 'art-chien-mange-ail-oignon-urgence',
  'aliments-toxiques-chien-liste-complete': 'art-aliments-toxiques-chien-liste-complete',
  'chien-mange-noix-cajou': 'art-chien-mange-noix-cajou',
  'chien-mange-crapaud-urgence': 'art-chien-mange-crapaud-urgence',
  'chien-mange-pistaches': 'art-chien-mange-pistaches',
  'chien-mange-limace-urgence': 'art-chien-mange-limace-urgence',
  'chien-mange-os-cuit-urgence': 'art-chien-mange-os-cuit-urgence',
  'chien-mange-glands-chene-urgence': 'art-chien-mange-glands-chene-urgence',
  'chien-mange-mort-aux-rats-urgence': 'art-chien-mange-mort-aux-rats-urgence',
  'chien-mange-os-poulet-urgence': 'art-chien-mange-os-poulet-urgence',
  'chien-peut-manger-oignons': 'art-chien-peut-manger-oignons',
  'chien-peut-manger-piment': 'art-chien-peut-manger-piment',
  'halloween-chien-bonbons-citrouille-dangers': 'art-halloween-chien-bonbons-citrouille-dangers',
  'os-poulet-chien-danger': 'art-os-poulet-chien-danger',
  'nourriture-berger-blanc-suisse': 'art-nourriture-berger-blanc-suisse',
  'nourriture-dogue-de-bordeaux': 'art-nourriture-dogue-de-bordeaux',
  'choisir-taille-croquettes-chien': 'art-choisir-taille-croquettes-chien',
  'chien-peut-manger-thon': 'art-chien-peut-manger-thon',
  'quelle-quantite-patee-chien-par-jour': 'art-quelle-quantite-patee-chien-par-jour',
  'recette-bouillon-os-maison-chien': 'art-recette-bouillon-os-maison-chien',
  'chien-peut-manger-beurre-de-cacahuete': 'art-chien-peut-manger-beurre-de-cacahuete',
  'tapis-de-lechage-chien-guide-utilisation': 'art-tapis-de-lechage-chien-guide-utilisation-v2',
  'mycotoxines-croquettes-chien-risques-prevention': 'art-mycotoxines-croquettes-chien-risques-prevention-v2',
  'recette-friandises-saumon-patate-douce-chien': 'art-recette-friandises-saumon-patate-douce-chien',
  'comprendre-etiquette-patee-chien': 'art-comprendre-etiquette-patee-chien-v2',
  'chien-peut-manger-courgette': 'art-chien-peut-manger-courgette',
  'omega-3-chien-comparatif-sources': 'art-omega-3-chien-comparatif-sources-v4',
  'avis-franklin-light-dinde-patate-douce-epinards': 'art-avis-franklin-light-dinde-patate-douce-epinards',
  'prix-repas-frais-chien-par-mois': 'art-prix-repas-frais-chien-par-mois',
  'avis-dog-chef-croquettes-canard-frais': 'art-avis-dog-chef-croquettes-canard-frais',
  'avis-fidelis-menus-frais-chien-bocaux': 'art-avis-fidelis-menus-frais-chien-bocaux-v2',
  'avis-dogfy-diet-repas-frais-chien': 'art-avis-dogfy-diet-repas-frais-chien',
  'chien-barbecue-securite-aliments-eviter': 'art-chien-barbecue-securite-aliments-eviter',
  'faut-il-rehydrater-croquettes-chien': 'art-faut-il-rehydrater-croquettes-chien-2',
  'chien-peut-manger-pain': 'art-chien-peut-manger-pain',
  'psyllium-chien-bienfaits-dosage': 'art-psyllium-chien-bienfaits-dosage',
  'huile-olive-chien-bienfaits-dosage': 'art-huile-olive-chien-bienfaits-dosage',
  'recette-biscuits-potiron-chien': 'art-recette-biscuits-potiron-chien',
  'proteines-chien-besoins-qualite': 'art-proteines-chien-besoins-qualite',
  'croquettes-chiot-grande-race': 'art-croquettes-chiot-grande-race',
  'chien-peut-manger-noix': 'art-chien-peut-manger-noix',
  'chien-peut-manger-lentilles': 'art-chien-peut-manger-lentilles',
  'recette-poulet-seche-chien': 'art-recette-poulet-seche-chien',
  'chien-peut-manger-kiwi': 'art-chien-peut-manger-kiwi',
  'recette-friandises-foie-seche-chien': 'art-recette-friandises-foie-seche-chien-2',
  'meilleures-croquettes-chien-senior': 'art-meilleures-croquettes-chien-senior',
  'chien-peut-manger-avoine': 'art-chien-peut-manger-avoine',
  'additifs-croquettes-chien-conservateurs-colorants': 'art-additifs-croquettes-chien-conservateurs-colorants',
  'chien-peut-manger-melon': 'art-chien-peut-manger-melon',
  'chien-mange-xylitol-urgence': 'art-chien-mange-xylitol-urgence',
  'chardon-marie-chien-bienfaits-dosage': 'art-chardon-marie-chien-bienfaits-dosage',
  'chien-toujours-faim-causes-solutions': 'art-chien-toujours-faim-causes-solutions',
  'chien-peut-manger-carottes': 'art-chien-peut-manger-carottes',
  'croquettes-a-volonte-ou-rationnees': 'art-croquettes-a-volonte-ou-rationnees',
  'recette-patee-maison-poulet-chien': 'art-recette-patee-maison-poulet-chien',
  'recette-patee-maison-poisson-chien': 'art-recette-patee-maison-poisson-chien',
  'recette-patee-maison-boeuf-chien': 'art-recette-patee-maison-boeuf-chien',
  'recette-patee-maison-agneau-chien': 'art-recette-patee-maison-agneau-chien-v2',
  'chien-peut-manger-pomme': 'art-chien-peut-manger-pomme',
  'gamelle-surelevee-chien': 'art-gamelle-surelevee-chien-v2',
  'recette-patate-douce-sechee-chien': 'art-recette-patate-douce-sechee-chien',
  'chien-peut-manger-haricots-verts': 'art-chien-peut-manger-haricots-verts',
  'glucides-croquettes-chien': 'art-glucides-croquettes-chien',
  'fibres-alimentaires-chien-role-sources-dosage': 'art-fibres-alimentaires-chien-role-sources-dosage',
  'recette-friandises-banane-avoine-chien': 'art-recette-friandises-banane-avoine-chien',
  'nourriture-braque-de-weimar': 'art-nourriture-braque-de-weimar',
  'nourriture-american-staffordshire-terrier': 'art-nourriture-american-staffordshire-terrier',
  'chien-peut-manger-prunes': 'art-chien-peut-manger-prunes',
  'meilleures-croquettes-petit-chien': 'art-meilleures-croquettes-petit-chien',
  'chien-a-bu-eau-de-mer-que-faire': 'art-chien-a-bu-eau-de-mer-que-faire',
  'conserver-patee-chien-apres-ouverture': 'art-conserver-patee-chien-apres-ouverture',
  'chien-peut-manger-pates': 'art-chien-peut-manger-pates',
  'chien-boit-beaucoup-eau-causes': 'art-chien-boit-beaucoup-eau-causes',
  'recette-biscuits-sardine-chien': 'art-recette-biscuits-sardine-chien',
  'recette-friandises-education-chien': 'art-recette-friandises-education-chien',
  'friandises-recompense-chien': 'art-friandises-recompense-chien',
  'pica-chien-causes-solutions': 'art-pica-chien-causes-solutions',
  'chien-peut-manger-noix-de-coco': 'art-chien-peut-manger-noix-de-coco',
  'avis-butternut-box': 'art-avis-butternut-box',
  'donner-comprime-chien-refuse-medicament': 'art-donner-comprime-chien-refuse-medicament',
  'nourriture-braque-allemand': 'art-nourriture-braque-allemand',
  'chien-peut-manger-jambon': 'art-chien-peut-manger-jambon',
  'collagene-chien-bienfaits-dosage': 'art-collagene-chien-bienfaits-dosage',
  'recette-friandises-dentaires-maison-chien': 'art-recette-friandises-dentaires-maison-chien',
  'alimentation-poisson-chien-guide': 'art-alimentation-poisson-chien-guide',
  'meilleure-gamelle-anti-glouton-chien': 'art-meilleure-gamelle-anti-glouton-chien',
  'chien-mange-noix-macadamia-urgence': 'art-chien-mange-noix-macadamia-urgence',
  'nourriture-setter-irlandais': 'art-nourriture-setter-irlandais',
  'alimentation-chien-sportif-avant-apres-effort': 'art-alimentation-chien-sportif-avant-apres-effort',
  'coup-de-chaleur-chien-symptomes-premiers-gestes': 'art-coup-de-chaleur-chien-symptomes-premiers-gestes',
  'nourriture-bull-terrier': 'art-nourriture-bull-terrier',
  'recette-biscuits-pomme-cannelle-chien': 'art-recette-biscuits-pomme-cannelle-chien',
  'alimentation-chien-grande-race-adulte-guide': 'art-alimentation-chien-grande-race-adulte-guide',
  'nourriture-braque-hongrois': 'art-nourriture-braque-hongrois',
  'chien-peut-boire-lait': 'art-chien-peut-boire-lait',
  'nourriture-coton-de-tulear': 'art-nourriture-coton-de-tulear',
  'nourriture-malamute-alaska': 'art-nourriture-malamute-alaska',
  'chien-mange-poireau-urgence': 'art-chien-mange-poireau-urgence',
  'recette-patee-maison-dinde-chien': 'art-recette-patee-maison-dinde-chien',
  'recette-friandises-maison-occuper-chien-rentree': 'art-recette-friandises-maison-occuper-chien-rentree',
  'fontaine-eau-chien-comment-choisir': 'art-fontaine-eau-chien-comment-choisir',
  'recette-patee-maison-lapin-chien': 'art-recette-patee-maison-lapin-chien-2',
  'chien-peut-manger-figue': 'art-chien-peut-manger-figue',
  'nourriture-bichon-havanais': 'art-nourriture-bichon-havanais',
  'chute-poils-chien-causes-alimentation': 'art-chute-poils-chien-causes-alimentation',
  'chien-peut-manger-cannelle': 'art-chien-peut-manger-cannelle',
  'comment-nourrir-chien-sans-dents': 'art-comment-nourrir-chien-sans-dents',
  'recette-croquettes-maison-chien': 'art-recette-croquettes-maison-chien',
  'megaoesophage-chien-alimentation': 'art-megaoesophage-chien-alimentation',
  'chien-peut-manger-clementine-orange': 'art-chien-peut-manger-clementine-orange',
  'nourriture-shar-pei': 'art-nourriture-shar-pei',
  'distributeur-croquettes-automatique-chien': 'art-distributeur-croquettes-automatique-chien',
  'congeler-repas-maison-chien-guide': 'art-congeler-repas-maison-chien-guide',
  'chien-peut-manger-petits-pois': 'art-chien-peut-manger-petits-pois',
  'recette-muffins-sales-poulet-courgette-chien': 'art-recette-muffins-sales-poulet-courgette-chien',
  'gamelle-chien-inox-ceramique-plastique-silicone': 'art-gamelle-chien-inox-ceramique-plastique-silicone',
  'chataignes-marrons-inde-chien-difference-danger': 'art-chataignes-marrons-inde-chien-difference-danger',
  'recette-patee-maison-canard-chien': 'art-recette-patee-maison-canard-chien',
  'nourriture-springer-spaniel-anglais': 'art-nourriture-springer-spaniel-anglais',
  'biotine-chien-bienfaits-dosage': 'art-biotine-chien-bienfaits-dosage-v2',
  'chien-peut-manger-amandes': 'art-chien-peut-manger-amandes',
  'recette-riz-poulet-chien-diete-legere': 'art-recette-riz-poulet-chien-diete-legere',
  'chien-peut-manger-cacahuetes': 'art-chien-peut-manger-cacahuetes',
}

/**
 * Résout le slot Illustration à utiliser pour un article donné.
 * Ordre de priorité :
 *  1. Article générique avec featured dédiée (ARTICLE_SLOT_BY_SLUG)
 *  2. Article de race (`nourriture-{breed}`) → slot breed dédié ou `breed-generic`
 *  3. Autres articles → slot dérivé de `frontmatter.category` (cf. CATEGORY_TABLE)
 */
export function getArticleSlot(slug: string, category: string): string {
  if (ARTICLE_SLOT_BY_SLUG[slug]) {
    return ARTICLE_SLOT_BY_SLUG[slug]
  }
  if (slug.startsWith('nourriture-')) {
    const breed = slug.slice('nourriture-'.length)
    return BREED_SLOT_BY_SLUG[breed] ?? 'breed-generic'
  }
  // 4. Pas d'image dédiée : cover de rubrique ou image neutre existante, stable par slug (pas de génération)
  return fallbackSlotFor(slug, getCategoryVisual(category).slot)
}
