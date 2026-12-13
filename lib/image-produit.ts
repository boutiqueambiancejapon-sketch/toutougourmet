// @cdc boutique — adresse d'une photo marchand servie par notre domaine (app/img/produit/route.ts). Fonction pure.
const LOCAL_OPTIMISE = /^https:\/\/images2\.productserve\.com\//

/** Photo Maxi Zoo : optimiseur Next (domaine autorisé) ; autres marchands : relais /img/produit. */
export function photoProduit(src: string): { src: string; optimise: boolean } {
  return LOCAL_OPTIMISE.test(src) ? { src, optimise: true } : { src: `/img/produit?u=${encodeURIComponent(src)}`, optimise: false }
}
