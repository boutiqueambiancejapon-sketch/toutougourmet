// @cdc V3 — Dog Chef dans la colonne de droite seulement quand le sujet s'y prête (plan V3 du 19/12/2026) :
// chien difficile, appétit, digestion, ration, croquettes, repas frais, pages race. Jamais sur une urgence,
// un aliment « danger » ou une page de santé hors digestion.

const SUJETS = /difficile|boude|ne-mange|appetit|app[eé]tit|digest|diarrh|vomi|ration|croquette|repas|frais|barf|menager|maison|dog-chef|gourmand|mange-trop|poids|maigr|grossi|sterilis/

const CATEGORIES_OK = new Set(['alimentation-quotidienne', 'comportement-alimentaire', 'race', 'avis-marques'])

export function dogChefFits({ slug, categorySlug, urgent, verdict }: { slug: string; categorySlug: string; urgent?: boolean; verdict?: string }): boolean {
  if (urgent || verdict === 'danger' || categorySlug === 'urgences') return false
  if (categorySlug === 'race') return true
  if (!CATEGORIES_OK.has(categorySlug) && !/digest|diarrh/.test(slug)) return false
  return SUJETS.test(slug)
}
