import type { BuyLink } from './buy-link'

// @cdc boutons — ordre des marchands (propriétaire, 20/12/2026 : 120 clics Maxi Zoo et 0 vente en 60 jours). Quand Amazon
// a un prix frais (relevé à jour, règle Amazon), il devient le bouton principal et Maxi Zoo passe en second. Les partenaires
// directs (Dog Chef, Franklin, Elmut, Dogfy, Ultra Premium Direct) gardent leur place. « Moins cher » : au kilo, écart d'au
// moins 2 %, sur le marchand qui l'est vraiment.

export interface OffreMarchand {
  store: string
  href: string
  prix: number | null
  prixKg: number | null
}

export interface OrdreMarchands {
  principal: OffreMarchand
  secondaire: OffreMarchand | null
  moinsCher: 'principal' | 'secondaire' | null
}

type AmazonCourt = { href: string; prix: number | null; prixKg: number | null } | null | undefined

/** Écart réel au kilo : au moins 2 % entre les deux prix connus. */
export function moinsCherKilo(a: number | null, b: number | null): 'a' | 'b' | null {
  if (!a || !b) return null
  if (Math.abs(a - b) / Math.max(a, b) < 0.02) return null
  return a < b ? 'a' : 'b'
}

export function ordreMarchands(buy: BuyLink | null | undefined, amazon: AmazonCourt): OrdreMarchands | null {
  if (!buy) return null
  const marchand: OffreMarchand = buy.amazon
    ? { store: 'Amazon', href: buy.href, prix: amazon?.prix ?? null, prixKg: amazon?.prixKg ?? null }
    : { store: buy.store, href: buy.href, prix: buy.prix?.prix ?? null, prixKg: buy.prix?.prixKg ?? null }
  const amz: OffreMarchand | null = !buy.amazon && amazon ? { store: 'Amazon', href: amazon.href, prix: amazon.prix, prixKg: amazon.prixKg } : null
  const amazonDevant = amz !== null && amz.prix !== null && buy.store === 'Maxi Zoo'
  const [principal, secondaire] = amazonDevant ? [amz, marchand] : [marchand, amz]
  const m = moinsCherKilo(principal.prixKg, secondaire?.prixKg ?? null)
  return { principal, secondaire, moinsCher: m === 'a' ? 'principal' : m === 'b' ? 'secondaire' : null }
}

/** Libellé du bouton : « Voir sur Amazon », sinon « Voir chez … ». */
export const libelleMarchand = (store: string): string => (store === 'Amazon' ? 'Voir sur Amazon' : `Voir chez ${store}`)
