// @cdc affiliation — visiteurs belges (propriétaire, 11 et 12/12/2026) : un lien Amazon France devient le même lien sur
// amazon.com.be avec l'identifiant Partenaire belge, sinon la vente n'est pas commissionnée. Fonction pure.

const AMAZON_FR = /^(www\.)?amazon\.fr$/i

/** Lien Amazon France réécrit pour la Belgique (même chemin, même ASIN, tag belge), ou null s'il n'y a rien à changer. */
export function versAmazonBelgique(url: string, tagBe: string | undefined): string | null {
  if (!tagBe) return null
  let u: URL
  try { u = new URL(url) } catch { return null }
  if (!AMAZON_FR.test(u.hostname)) return null
  u.hostname = 'www.amazon.com.be'
  u.searchParams.set('tag', tagBe)
  return u.toString()
}
