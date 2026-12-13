// @cdc boutique — seuil d'indexation des pages de la boutique (ouverture validée par le propriétaire le 13/12/2026) :
// une page trop maigre reste en ligne mais hors index, et entre d'elle-même dans Google quand le rayon s'étoffe.

export const MIN_PRODUITS = 8
export const MIN_MARQUES = 3

export function rayonIndexable(produits: { brand?: string; marque?: string | null }[]): boolean {
  const marques = new Set(produits.map((p) => (p.brand ?? p.marque ?? '').toLowerCase()).filter(Boolean))
  return produits.length >= MIN_PRODUITS && marques.size >= MIN_MARQUES
}
