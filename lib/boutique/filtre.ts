import type { RankedRecipe } from '@/lib/server/rankings'

// @cdc boutique — filtres et tri de la liste (maquette scanner-boutique.html#boutique) : logique pure, partagée par la
// liste, la colonne de gauche, le tiroir du bas et les pastilles des filtres actifs. Aucune adresse indexable en plus.

export interface OffreAffichee { prix: number; ancien: number | null; kg: number | null }
export interface BoutiqueItem {
  recipe: RankedRecipe
  kg: number | null
  promo: boolean
  tags: string[]
  remise: string | null
  offre: OffreAffichee | null
  /** Coût par jour pour un chien adulte de 10 kg (ration de /outils/ration), en euros */
  jour?: number | null
  /** « Maxi Zoo », « Amazon », « Site de la marque » */
  marchands?: string[]
}
export interface Etat { tags: string[]; marques: string[]; marchands: string[]; budget: number | null; note: number | null; promo: boolean }
export interface GroupeDef { titre: string; choix: { id: string; label: string }[] }
export type Tri = 'note' | 'kilo' | 'promo'

export const VIDE: Etat = { tags: [], marques: [], marchands: [], budget: null, note: null, promo: false }
export const BUDGETS = [5, 7, 10]
export const NOTES = [75, 55]
export const MARCHANDS = ['Maxi Zoo', 'Amazon', 'Site de la marque']

export function filtrer(items: BoutiqueItem[], groupes: GroupeDef[], e: Etat, tri: Tri): BoutiqueItem[] {
  const f = items.filter((i) =>
    groupes.every((g) => {
      const actifs = g.choix.map((c) => c.id).filter((id) => e.tags.includes(id))
      return !actifs.length || actifs.some((id) => i.tags.includes(id))
    }) &&
    (!e.marques.length || e.marques.includes(i.recipe.brand)) &&
    (!e.marchands.length || e.marchands.some((m) => i.marchands?.includes(m))) &&
    (e.budget === null || (i.kg !== null && i.kg < e.budget)) &&
    (e.note === null || i.recipe.score >= e.note) &&
    (!e.promo || i.promo))
  if (tri === 'kilo') return [...f].sort((a, b) => (a.kg ?? Infinity) - (b.kg ?? Infinity))
  if (tri === 'promo') return [...f].sort((a, b) => Number(b.promo) - Number(a.promo) || b.recipe.score - a.recipe.score)
  return f
}

export const nbActifs = (e: Etat): number =>
  e.tags.length + e.marques.length + e.marchands.length + (e.budget === null ? 0 : 1) + (e.note === null ? 0 : 1) + (e.promo ? 1 : 0)

/** Pastilles des filtres actifs, chacune avec l'état sans elle. */
export function pastilles(e: Etat, groupes: GroupeDef[], marque: (id: string) => string): { label: string; sans: Etat }[] {
  const label = (id: string) => groupes.flatMap((g) => g.choix).find((c) => c.id === id)?.label ?? id
  return [
    ...(e.promo ? [{ label: 'En promo', sans: { ...e, promo: false } }] : []),
    ...e.tags.map((t) => ({ label: label(t), sans: { ...e, tags: e.tags.filter((x) => x !== t) } })),
    ...(e.note !== null ? [{ label: `${e.note} et plus`, sans: { ...e, note: null } }] : []),
    ...(e.budget !== null ? [{ label: `Moins de ${e.budget} €/kg`, sans: { ...e, budget: null } }] : []),
    ...e.marchands.map((m) => ({ label: m, sans: { ...e, marchands: e.marchands.filter((x) => x !== m) } })),
    ...e.marques.map((m) => ({ label: marque(m), sans: { ...e, marques: e.marques.filter((x) => x !== m) } })),
  ]
}
