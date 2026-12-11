// @cdc lot 6 — encadrés écrits à la main sous une fiche, à partir de la page officielle du produit (clé : slug de la fiche).
// Les promesses de la marque restent des allégations, jamais des faits ; la note vient du barème seul.

export interface FicheNoteSection {
  id: string
  titre: string
  texte?: string
  points?: string[]
  /** Paragraphe après la liste */
  apres?: string
  /** Encadré de sécurité (fond rose) */
  securite?: boolean
}

export interface FicheNote {
  sections: FicheNoteSection[]
  /** Source affichée sous l’encadré */
  source: { label: string; releve: string }
}

export const FICHE_NOTES: Record<string, FicheNote> = {
  'franklin-pet-food-fromage-a-macher': {
    source: { label: 'Page officielle Franklin du fromage à mâcher', releve: '11 décembre 2026' },
    sections: [
      {
        id: 'promesses',
        titre: 'Que promet Franklin avec ce fromage à mâcher ?',
        texte:
          "Un bloc de fromage de lait de vache aussi dur qu’un jouet, que le chien ronge pendant plusieurs jours. La composition tient en deux ingrédients : lait de vache (99,9 %) et acide lactique (0,1 %). Il reste 0,7 % de lactose, le sucre du lait que beaucoup de chiens adultes digèrent mal.",
        points: [
          "Durée : de 7 à 15 jours de mastication selon la marque, qui écrit aussi « jusqu’à 7 jours » plus bas sur sa page. Tout dépend de la mâchoire du chien.",
          "Tartre et plaque : Franklin affirme que ce mâchouillage aide à les limiter. C’est une allégation de la marque, sans mesure publiée sur ce produit. Le brossage des dents reste le geste de référence.",
          "Allergie : un chien allergique aux protéines du lait de vache ne doit pas en manger. La marque le dit elle-même.",
        ],
      },
      {
        id: 'tailles',
        titre: 'Quelle taille choisir selon le poids du chien ?',
        points: [
          'S, pour 5 à 10 kg : pièces d’environ 40 g, 17,90 € les 4, 33,90 € les 8, 47,90 € les 12.',
          'L, pour 15 à 20 kg : pièces d’environ 95 g, 20,90 € les 2, 39,90 € les 4, 56,90 € les 6.',
          'XL, pour 25 à 35 kg : pièces d’environ 147 g, 29,90 € les 2, 56,90 € les 4, 80,90 € les 6.',
          'Entre deux tailles (12 kg, 22 kg), on prend la plus grosse : elle est plus dure à avaler d’un coup.',
        ],
        apres:
          "Côté calories, une pièce S de 40 g apporte environ 155 kcal, près de la moitié de la ration d’un chien de 5 kg s’il la finit en une soirée. Rongée sur une semaine, elle pèse une vingtaine de kcal par jour.",
      },
      {
        id: 'securite',
        titre: 'Comment le donner sans risque ?',
        securite: true,
        points: [
          'Rester à côté du chien quand il ronge, surtout les premières fois.',
          'Retirer le dernier morceau dès qu’il peut passer dans la gorge. Franklin propose de le passer au micro-ondes, où il gonfle, pour en faire une friandise soufflée, à laisser refroidir.',
          'Laisser de l’eau fraîche à côté.',
          'Pas de chiot ni de chien aux dents abîmées : la texture est très dure, la marque le réserve aux adultes. Trempé quelques minutes dans l’eau chaude puis refroidi, il ramollit un peu.',
          'Toux, haut-le-cœur ou refus de manger après un gros morceau avalé : appeler le vétérinaire sans attendre.',
        ],
      },
    ],
  },
}
