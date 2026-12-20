// @cdc V3 lot 5 — guides PDF du mois, un par mois pour la race la plus vue du site (analytics, 30 jours).
// Texte écrit à la main (skill boileau), chiffres de ration tirés de lib/calculators.ts. Rangés dans la
// bibliothèque des membres et envoyés par e-mail aux comptes qui ont un chien de cette race.

export interface GuideTile {
  title: string
  text: string
}

export interface MonthlyGuide {
  id: string
  /** Mois de parution, AAAA-MM */
  month: string
  issue: number
  breedSlug: string
  breedName: string
  title: string
  /** Mot géant de la couverture (une ligne, deux au plus) */
  coverTitle: [string, string]
  coverLines: { big: string; text: string }[]
  sticker: string
  /** Emplacement de la photo de couverture (data/images-manifest.ts) */
  coverSlot: string
  advice: {
    question: string
    lead: string
    answer: string
    table: { head: [string, string, string]; rows: [string, string, string][]; note: string }
    tiles: GuideTile[]
    alert: GuideTile
  }
  recipe: {
    title: string
    lead: string
    ingredients: string[]
    steps: string[]
    tags: string[]
    /** Repère friandises encadré sous la recette */
    treat: string
  }
  /** Trois gestes du mois, page du chien */
  checklist: string[]
}

export const MONTHLY_GUIDES: MonthlyGuide[] = [
  {
    id: '2026-12-spitz-nain-hiver',
    month: '2026-12',
    issue: 1,
    breedSlug: 'spitz-nain',
    breedName: 'Spitz nain',
    title: 'Le spitz nain en hiver',
    coverTitle: ['Le spitz', 'nain en hiver'],
    coverLines: [
      { big: '58 g', text: "sa ration d'hiver, et quand l'augmenter" },
      { big: 'Sel', text: 'protéger les coussinets après chaque sortie' },
      { big: 'Recette', text: 'mini-os patate douce et dinde' },
    ],
    sticker: 'Antigel : danger',
    coverSlot: 'breed-spitz-nain',
    advice: {
      question: 'Faut-il le nourrir plus quand il fait froid ?',
      lead: "Son double pelage le protège bien. Sa ration ne bouge que s'il passe beaucoup de temps dehors.",
      answer:
        "Un spitz nain de 2,5 kg qui vit dedans et sort deux fois par jour garde sa ration. S'il enchaîne de longues balades au froid, on ajoute une petite poignée, et on le pèse chaque mois : sur un chien de cette taille, 10 g de trop par jour font 15 % de sa ration.",
      table: {
        head: ['Mode de vie en hiver', 'Ration pour 2,5 kg', 'Écart'],
        rows: [
          ['Dedans, 2 sorties par jour', '58 g', 'aucun'],
          ['Longues balades au froid', '70 g', '+ 20 %'],
          ['Stérilisé, activité normale', '46 g', '− 20 %'],
        ],
        note: 'Exemple pour des croquettes à 3 600 kcal/kg. Le calcul exact pour ton chien est dans son profil.',
      },
      tiles: [
        { title: 'Les coussinets', text: "Le sel de déneigement brûle et fissure la peau. Rince les pattes à l'eau tiède au retour et sèche bien entre les doigts." },
        { title: 'Le pelage', text: 'Ne le tonds jamais : chez le spitz, le poil peut mettre des mois à repousser, ou ne plus repousser du tout. Un brossage par semaine suffit.' },
        { title: 'Le froid', text: "Petit gabarit, il se refroidit vite sous la pluie. Un manteau aide un chien âgé, malade ou mouillé ; un spitz sec et en forme s'en passe." },
        { title: 'Les fêtes', text: "Chocolat, raisins secs, pâte à gâteau au xylitol : sur 2,5 kg, une petite quantité suffit à l'intoxiquer. Tout reste hors de portée." },
      ],
      alert: {
        title: 'Antigel : danger',
        text: "Le liquide de refroidissement a un goût sucré qui attire les chiens, et il est très toxique, même en petite quantité. S'il en a léché, appelle tout de suite un vétérinaire ou un centre antipoison vétérinaire.",
      },
    },
    recipe: {
      title: 'Mini-os patate douce et dinde',
      lead: "Une soixantaine de mini-os d'environ 20 kcal, 5 jours au frais ou 2 mois au congélateur. Ils comptent dans sa ration : les friandises restent sous 10 % de ce qu'il mange par jour.",
      ingredients: ['200 g de patate douce cuite', '100 g de dinde cuite, hachée', '1 œuf', "150 g de flocons d'avoine mixés", "1 c. à soupe d'huile de colza"],
      steps: [
        "Écrase la patate douce et mélange-la avec la dinde, l'œuf et l'huile.",
        "Ajoute l'avoine petit à petit jusqu'à obtenir une pâte qui ne colle plus.",
        'Étale sur 5 mm et découpe des mini-os de 3 cm.',
        'Cuis 25 min à 180 °C, puis laisse sécher 1 h four éteint, porte entrouverte.',
      ],
      tags: ['Sans sel ni sucre', 'Sans oignon ni ail', '1 mini-os par jour pour 2,5 kg'],
      treat:
        "Un spitz nain de 2,5 kg mange environ 200 kcal par jour. Ses friandises restent sous 20 kcal : un mini-os par jour, pas plus. Le jour où il en a deux, retire 5 g de croquettes de sa gamelle.",
    },
    checklist: ['Le peser début janvier et comparer avec novembre', 'Rincer ses pattes après chaque sortie sur un trottoir salé', 'Ranger chocolat, raisins secs et pâtisseries hors de sa portée'],
  },
]

export const guideById = (id: string) => MONTHLY_GUIDES.find((g) => g.id === id)
