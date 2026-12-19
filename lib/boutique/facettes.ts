import type { SegmentSlug } from '@/lib/scanner/rankings'

// @cdc boutique — rayon « Croquettes pour chien » au format des facettes du moteur produits (propriétaire, 12/12/2026).
// Une requête, une page : la boutique vise les recherches catalogue (« croquettes pour chiot »), les classements gardent
// « meilleures croquettes… ». Mots-clés et volumes : ~/docs/plan-toutou-rayons.md, exports Semrush du 12/12.

export const BOUTIQUE_PATH = '/croquettes-chien'

export interface Faq { q: string; a: string }
export interface Facette {
  slug: string
  /** Segment des classements dont on reprend le filtre de recettes ; null pour un filtre de prix */
  segment: SegmentSlug | null
  /** Prix au kilo maximal, pour la page « pas cher » */
  maxKg?: number
  label: string
  /** Mot surligné du H1 : « Croquettes pour [chiot] » */
  h1: [string, string]
  title: string
  description: string
  chapo: string
  /** Classement qui porte « meilleures croquettes … » */
  classement: string
  faq: Faq[]
}

export const HUB: Omit<Facette, 'slug' | 'segment' | 'label'> = {
  h1: ['Croquettes pour', 'chien'],
  title: 'Croquettes pour chien : lesquelles choisir ?{dès}',
  description: "Croquettes pour chien notées sur 100 d'après l'étiquette, prix au kilo chez Maxi Zoo et Amazon. Chiot, stérilisé, sans céréales, hypoallergéniques.",
  chapo: 'Une bonne croquette affiche une viande nommée en premier ingrédient, au moins 25 % de protéines et aucun sucre ajouté. Les {n} recettes ci-dessous sont notées sur 100 d\'après leur étiquette, avec le prix du jour au kilo.',
  classement: '/meilleures-croquettes',
  faq: [
    { q: 'Quelle est la meilleure marque de croquettes pour chien ?', a: "Aucune marque n'est bonne partout : chez une même marque, les notes vont parfois de 45 à 95. Compare la recette, pas le logo, et regarde le premier ingrédient." },
    { q: 'Combien coûtent de bonnes croquettes au kilo ?', a: 'Plusieurs recettes à moins de 5 € le kilo dépassent 70/100. Le gros sac fait souvent baisser le prix au kilo de 15 à 20 %.' },
    { q: 'Combien de temps se garde un sac ouvert ?', a: 'Environ 6 semaines, bien fermé et au sec. Au-delà, les graisses rancissent et le chien boude sa gamelle.' },
    { q: 'Croquettes molles : bonne idée pour un vieux chien ?', a: "Pour un chien qui a perdu des dents, oui. Elles contiennent plus d'eau : compare leur prix au kilo de matière sèche, pas au kilo de sac." },
  ],
}

export const FACETTES: Facette[] = [
  {
    slug: 'chiot', segment: 'chiot', label: 'Chiot', h1: ['Croquettes pour', 'chiot'],
    title: 'Croquettes pour chiot : lesquelles choisir ?{dès}',
    description: "Croquettes pour chiot notées sur 100, de la petite à la grande race, avec le prix au kilo du jour et la ration selon l'âge.",
    chapo: "Un chiot a besoin de plus de protéines et d'un calcium dosé pour sa taille adulte : une grande race grandit trop vite avec une recette trop riche. Voici les {n} recettes chiot notées sur leur étiquette, avec le prix du jour.",
    classement: '/meilleures-croquettes/chiot',
    faq: [
      { q: 'Combien de repas par jour pour un chiot ?', a: "4 repas jusqu'à 3 mois, 3 jusqu'à 6 mois, puis 2. La quantité totale dépend de son âge et de son poids adulte prévu : le calculateur de ration la donne en grammes." },
      { q: 'Quand passer aux croquettes adulte ?', a: "Vers 12 mois pour un petit chien, 15 à 18 mois pour un moyen, jusqu'à 24 mois pour une grande race. Fais la transition sur 7 jours en mélangeant les deux." },
      { q: 'Des croquettes sans céréales pour un chiot ?', a: "Pas nécessaire s'il digère bien. Regarde d'abord la viande en premier ingrédient et une recette prévue pour sa taille adulte." },
    ],
  },
  {
    slug: 'sterilise', segment: 'sterilise', label: 'Chien stérilisé', h1: ['Croquettes pour chien', 'stérilisé'],
    title: 'Croquettes chien stérilisé : lesquelles choisir ?{dès}',
    description: 'Croquettes pour chien stérilisé notées sur 100 : moins de gras, plus de fibres, avec le prix au kilo du jour chez Maxi Zoo et Amazon.',
    chapo: "Après la stérilisation, les besoins en énergie baissent et l'appétit, lui, augmente : sans changer de croquettes, le chien prend vite du poids. Ces {n} recettes pour chien stérilisé sont notées sur leur étiquette, avec le prix du jour.",
    classement: '/chien/alimentation-quotidienne/croquettes-chien-sterilise',
    faq: [
      { q: 'Faut-il changer de croquettes après la stérilisation ?', a: "Pas forcément : on peut garder la même recette en réduisant la ration. Une croquette « stérilisé » aide surtout quand le chien réclame, grâce à plus de fibres et moins de gras." },
      { q: 'Combien de croquettes pour un chien stérilisé ?', a: 'En général 10 à 20 % de moins que la ration indiquée pour un chien entier. Pèse-le tous les mois pendant 3 mois pour ajuster.' },
    ],
  },
  {
    slug: 'sans-cereales', segment: 'sans-cereales', label: 'Sans céréales', h1: ['Croquettes', 'sans céréales'],
    title: 'Croquettes sans céréales : lesquelles choisir ?{dès}',
    description: 'Croquettes sans céréales pour chien notées sur 100 d\'après l\'étiquette, avec le prix au kilo du jour chez Maxi Zoo et Amazon.',
    chapo: "Sans céréales ne veut pas dire sans glucides : pomme de terre, pois ou patate douce prennent souvent la place du blé. Ces {n} recettes sans céréales sont notées sur leur étiquette, la viande en premier compte plus que l'absence de blé.",
    classement: '/chien/alimentation-quotidienne/croquettes-sans-cereales-chien',
    faq: [
      { q: 'Les croquettes sans céréales sont-elles meilleures ?', a: 'Pas toujours : une recette sans céréales peut contenir 40 % de pois. Elles aident surtout un chien intolérant aux céréales, à confirmer avec ton vétérinaire.' },
      { q: 'Sans céréales et cœur du chien : faut-il s\'inquiéter ?', a: "Des cas de cardiomyopathie ont été signalés aux États-Unis chez des chiens nourris avec des recettes riches en légumineuses. Le lien n'est pas établi ; en cas de doute, parles-en à ton vétérinaire." },
    ],
  },
  {
    slug: 'hypoallergeniques', segment: 'hypoallergeniques', label: 'Hypoallergéniques', h1: ['Croquettes', 'hypoallergéniques'],
    title: 'Croquettes hypoallergéniques pour chien : laquelle prendre ?',
    description: 'Croquettes hypoallergéniques pour chien notées sur 100, avec leur source de protéines et le prix au kilo du jour.',
    chapo: "Démangeaisons, oreilles rouges, selles molles : une croquette à une seule protéine animale aide à trouver l'aliment en cause, avec ton vétérinaire. Voici les {n} recettes hypoallergéniques notées sur leur étiquette.",
    classement: '/chien/alimentation-quotidienne/croquettes-chien-allergique',
    faq: [
      { q: 'Comment savoir si mon chien est allergique à ses croquettes ?', a: "Seul un régime d'éviction de 6 à 8 semaines, suivi par le vétérinaire, le confirme. Les croquettes hypoallergéniques servent à ce test et ensuite au quotidien." },
      { q: 'Hypoallergénique ou vétérinaire : quelle différence ?', a: "Les recettes vétérinaires à protéines hydrolysées se donnent sur prescription. Les recettes du commerce limitent les sources de protéines sans les transformer." },
    ],
  },
  {
    slug: 'senior', segment: 'senior', label: 'Senior', h1: ['Croquettes pour chien', 'senior'],
    title: 'Croquettes chien senior : lesquelles choisir ?{dès}',
    description: 'Croquettes pour chien senior notées sur 100, avec le prix au kilo du jour chez Maxi Zoo et Amazon.',
    chapo: "Après 7 ans (5 à 6 ans pour une grande race), un chien bouge moins mais garde besoin de protéines pour ses muscles. Ces {n} recettes senior sont notées sur leur étiquette, avec le prix du jour.",
    classement: '/chien/avis-marques/meilleures-croquettes-chien-senior',
    faq: [
      { q: 'À quel âge passer aux croquettes senior ?', a: 'Vers 7 ans pour un petit ou moyen chien, 5 à 6 ans pour une grande race. Rien ne presse si ton chien garde son poids et son énergie.' },
      { q: 'Croquettes senior et arthrose ?', a: "Certaines recettes ajoutent glucosamine ou oméga-3. Elles ne remplacent pas un traitement : en cas de raideur, vois ton vétérinaire." },
    ],
  },
  {
    slug: 'petit-chien', segment: 'petit-chien', label: 'Petit chien', h1: ['Croquettes pour', 'petit chien'],
    title: 'Croquettes pour petit chien : lesquelles choisir ?{dès}',
    description: 'Croquettes pour petit chien (mini, small) notées sur 100, petite taille de croquette, avec le prix au kilo du jour.',
    chapo: "Un petit chien brûle plus d'énergie par kilo qu'un grand et mâche des croquettes plus petites. Voici les {n} recettes pour petit chien notées sur leur étiquette, avec le prix du jour au kilo.",
    classement: '/chien/avis-marques/meilleures-croquettes-petit-chien',
    faq: [
      { q: 'Faut-il des croquettes spéciales pour un petit chien ?', a: 'La taille de la croquette compte plus que le reste : une croquette mini se croque mieux et limite le tartre. La composition se juge comme pour les autres.' },
      { q: 'Combien de croquettes pour un petit chien ?', a: 'Entre 40 et 120 g par jour selon son poids et son activité : le calculateur de ration donne le chiffre pour la recette choisie.' },
    ],
  },
  {
    slug: 'grand-chien', segment: 'grand-chien', label: 'Grand chien', h1: ['Croquettes pour', 'grand chien'],
    title: 'Croquettes pour grand chien : le gros sac au meilleur prix',
    description: 'Croquettes pour grand chien (maxi, large) notées sur 100, avec le prix au kilo du jour et le prix du gros sac.',
    chapo: "Un grand chien mange 400 à 600 g par jour : le prix au kilo pèse vite dans le budget, et ses articulations demandent une recette adaptée. Voici les {n} recettes pour grand chien notées sur leur étiquette.",
    classement: '/meilleures-croquettes/grand-chien',
    faq: [
      { q: 'Pourquoi des croquettes « grande race » ?', a: 'Croquette plus grosse, densité maîtrisée et souvent glucosamine pour les articulations. Pour un chiot grande race, le calcium dosé compte le plus.' },
      { q: 'Quel sac acheter pour un grand chien ?', a: 'Le sac de 12 à 15 kg revient en général moins cher au kilo et dure 3 à 4 semaines : assez court pour que les croquettes restent fraîches.' },
    ],
  },
  {
    slug: 'pas-cher', segment: null, maxKg: 5, label: 'Pas cher', h1: ['Croquettes pour chien', 'pas cher'],
    title: 'Croquettes pour chien pas cher : bien notées sous 5 €/kg',
    description: 'Croquettes pour chien à moins de 5 € le kilo, notées sur 100 : les recettes correctes au prix le plus bas, prix du jour.',
    chapo: "Bien nourrir son chien ne demande pas de payer 12 € le kilo. Ces {n} recettes coûtent moins de 5 € le kilo aujourd'hui, et leur note sur 100 montre lesquelles restent correctes.",
    classement: '/meilleures-croquettes',
    faq: [
      { q: 'Des croquettes pas chères peuvent-elles être de qualité ?', a: 'Oui, si la viande reste en premier et sans sous-produits non nommés. Filtre par note : plusieurs recettes sous 5 € le kilo dépassent 70/100.' },
      { q: 'Comment payer moins cher ses croquettes ?', a: 'Le gros sac, les promos de Maxi Zoo et les remises en abonnement des marques en ligne. Active une alerte prix sur la recette de ton chien.' },
    ],
  },
]

export const facetteBySlug = (slug: string): Facette | undefined => FACETTES.find((f) => f.slug === slug)
/** Titre Google : pas de compteur (« 378 recettes notées » fait inventaire), une question ou un prix réel.
 *  `{dès}` devient « Dès 4,20 €/kg » avec le plus petit prix au kilo d'une recette notée 70 ou plus, sinon disparaît. */
export const fill = (s: string, n: number, prixKg?: number | null): string =>
  s.replace('{n}', String(n)).replace('{dès}', prixKg ? ` Dès ${prixKg.toFixed(2).replace('.', ',')} €/kg` : '')

export const RACES: [string, string][] = [
  ['Bouledogue français', 'bouledogue-francais'], ['Berger australien', 'berger-australien'], ['Staffordshire', 'staffordshire-bull-terrier'],
  ['Chihuahua', 'chihuahua'], ['Malinois', 'berger-belge-malinois'], ['Berger allemand', 'berger-allemand'], ['Golden retriever', 'golden-retriever'],
  ['Labrador', 'labrador-retriever'], ['Husky', 'husky-siberien'], ['Yorkshire', 'yorkshire-terrier'], ['Cavalier King Charles', 'cavalier-king-charles'],
  ['Shih tzu', 'shih-tzu'], ['Border collie', 'border-collie'], ['Dogue allemand', 'dogue-allemand'],
]
