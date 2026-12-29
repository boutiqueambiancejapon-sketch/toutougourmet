// @cdc affiliation — grille de prix « à partir de » publiée par Dog Chef (pension complète, mâle adulte de 4 ans stérilisé,
// livraison comprise), relevée le 22/11/2026 et reprise telle quelle du tableau de content/blog/prix-repas-frais-chien-par-mois.mdx.
// Prix par mois = prix par jour × 30, arrondi comme dans l'article. Toute mise à jour se fait ici et dans l'article.

export interface DogChefGridRow {
  /** Poids du chien en kg [min, max] ; max null pour « 35 kg et plus » */
  kg: [number, number | null]
  perDay: number
  perMonth: number
}

export const DOGCHEF_GRID_DATE = '2026-11-22'

export const DOGCHEF_GRID: DogChefGridRow[] = [
  { kg: [2, 4], perDay: 2.1, perMonth: 63 },
  { kg: [5, 7], perDay: 2.33, perMonth: 70 },
  { kg: [8, 11], perDay: 2.77, perMonth: 83 },
  { kg: [12, 15], perDay: 3.42, perMonth: 103 },
  { kg: [16, 20], perDay: 4.16, perMonth: 125 },
  { kg: [21, 24], perDay: 5.11, perMonth: 153 },
  { kg: [25, 29], perDay: 5.42, perMonth: 163 },
  { kg: [30, 34], perDay: 6.15, perMonth: 185 },
  { kg: [35, null], perDay: 6.57, perMonth: 197 },
]

/** Ligne de la grille qui contient ce poids ; null entre deux lignes (11,5 kg par exemple) ou hors grille. */
export function dogChefRow(weightKg: number): DogChefGridRow | null {
  return DOGCHEF_GRID.find(({ kg: [min, max] }) => weightKg >= min && (max === null || weightKg <= max)) ?? null
}
