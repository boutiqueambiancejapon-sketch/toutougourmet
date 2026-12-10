import { isTherapeutic } from './fiche-lists'
import type { PrixMaxiZoo } from './prix'
import { partnerBrand } from './seo'

// @cdc lot 6 — où acheter le produit d'une fiche notée au moins 55. Marque partenaire : son lien.
// Marque présente chez Maxi Zoo (vérifié le 2026-11-04) : sa page de marque, lien Awin. Sinon :
// recherche Amazon avec le tag du propriétaire : elle tombe parfois sur une variante, décision du
// propriétaire du 2026-11-04, et la carte le dit. Franklin et Ultra Premium Direct : page exacte du produit d'après leur
// flux Affilae quand la fiche y est reconnue (10/12/2026), sinon leur lien général. Aucune carte sous 55, ni pour un aliment thérapeutique, qui se choisit avec le vétérinaire.

export const BUY_MIN_SCORE = 55

const AMAZON_TAG = 'ambiancejap0a-21'
const UPD_URL = 'https://www.ultrapremiumdirect.com/?utm_source=affilae&utm_medium=banniere_affiliation&utm_campaign=Toutou%20Gourmet&ae=1346'
const MAXI_ZOO_BRANDS = ['royal canin', 'edgard cooper', 'edgard & cooper', 'pedigree', 'carnilove', 'vitakraft', 'eukanuba']

export interface BuyLink {
  store: string
  href: string
  /** Recherche Amazon : peut donner une variante, avec la mention exigée par le programme Partenaires. */
  amazon: boolean
  /** Prix Maxi Zoo du produit exact (lien de la fiche seulement, pas une page de marque). */
  prix?: PrixMaxiZoo
  /** Lien Amazon vers la page exacte du produit (API Creators), et non une recherche. */
  exact?: boolean
}

/** Recherche Amazon remplacée par la page exacte du produit quand le relevé de nuit l'a trouvée. */
export function avecAmazon(link: BuyLink | null, href: string | null): BuyLink | null {
  return link?.amazon && href ? { ...link, href, exact: true } : link
}

const awin = (url: string) => `https://www.awin1.com/cread.php?awinmid=68698&awinaffid=1112904&ued=${encodeURIComponent(url)}`
const maxiZooUrl = (brand: string) => awin(`https://www.maxizoo.fr/search/?text=${encodeURIComponent(brand.replace(/\s*&\s*/g, ' '))}`)

/** partnerUrl : page exacte du produit chez Franklin ou Ultra Premium Direct, tirée de leur flux (app.partner_fiche). */
export function buyLink(f: { brand: string | null; product: string | null; score: number | null; buyUrl?: string | null; prix?: PrixMaxiZoo | null; partnerUrl?: string | null }): BuyLink | null {
  if (f.score === null || f.score < BUY_MIN_SCORE || !f.brand || isTherapeutic(f)) return null
  if (f.buyUrl) return { store: 'Maxi Zoo', href: f.buyUrl, amazon: false, ...(f.prix ? { prix: f.prix } : {}) }
  const partner = partnerBrand(f.brand)
  if (partner?.slug === 'ultra-premium-direct') return { store: partner.name, href: f.partnerUrl ?? UPD_URL, amazon: false }
  if (partner && !partner.stockNote) return { store: partner.name, href: f.partnerUrl ?? partner.affiliateUrl, amazon: false }
  if (partner) return null
  if (MAXI_ZOO_BRANDS.includes(f.brand.trim().toLowerCase())) return { store: 'Maxi Zoo', href: maxiZooUrl(f.brand.trim()), amazon: false }
  const query = `${f.brand} ${f.product ?? ''} chien`.replace(/\s+/g, ' ').trim()
  return { store: 'Amazon', href: `https://www.amazon.fr/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG}`, amazon: true }
}
