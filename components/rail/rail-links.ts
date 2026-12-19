import { signupHref, type SignupPlace } from '@/lib/signup-places'

// @cdc V3 — liens communs de la colonne de droite, de la barre du bas et de l'accueil : l'inscription renvoie
// vers l'ajout du chien, avec le prénom, le poids et la race déjà saisis (page /compte/chien/nouveau).

export const CARNET_PATH = '/carnet-de-sante-chien'

export interface ProfilPrefill {
  nom?: string
  poids?: string
  race?: string
}

export function profilHref(place: SignupPlace, prefill: ProfilPrefill = {}): string {
  const q = new URLSearchParams()
  if (prefill.nom?.trim()) q.set('nom', prefill.nom.trim().slice(0, 40))
  if (prefill.poids?.trim()) q.set('poids', prefill.poids.trim().replace(',', '.'))
  if (prefill.race) q.set('race', prefill.race)
  const s = q.toString()
  return signupHref(place, `/compte/chien/nouveau${s ? `?${s}` : ''}`)
}

/** Classes partagées des cartes de la colonne de droite. */
export const RAIL_CARD = 'flex flex-col gap-3 rounded-card border border-line bg-paper p-4'
export const RAIL_BTN = 'inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-control px-4 text-[15px] font-semibold no-underline'
