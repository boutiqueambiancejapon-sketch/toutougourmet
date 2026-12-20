import { BAND_CLASSES } from '@/components/scanner/ScoreBadge'
import { bandFor } from '@/lib/scanner/score'
import { capByBrand, displayBrand, displayName, fold, segmentBySlug, type SegmentSlug } from '@/lib/scanner/rankings'
import type { RankedRecipe } from '@/lib/server/rankings'
import { ordreMarchands } from '@/lib/scanner/ordre-marchands'

// @cdc V3 classement — données sérialisables du tableau filtrable (maquette toutou-v3/classement.html) :
// les filtres sont des étiquettes calculées côté serveur avec les mêmes règles que les pages de classement.

export type Tag = 'chiot' | 'adulte' | 'senior' | 'petit' | 'grand' | 'sanscer'

export interface Ligne {
  key: string
  rang: number
  nom: string
  href: string
  image: string | null
  score: number
  noteClass: string
  premier: string | null
  protein: number | null
  fat: number | null
  prix: number | null
  prixKg: number | null
  store: string | null
  buyHref: string | null
  /** Second marchand (Maxi Zoo quand Amazon passe devant, Amazon sinon), avec « Moins cher » au kilo. */
  autreStore: string | null
  autreKg: number | null
  autreHref: string | null
  moinsCher: 'principal' | 'secondaire' | null
  tags: Tag[]
}

const TAG_SEGMENTS: [Tag, SegmentSlug][] = [
  ['chiot', 'chiot'],
  ['adulte', 'adulte'],
  ['senior', 'senior'],
  ['petit', 'petit-chien'],
  ['grand', 'grand-chien'],
  ['sanscer', 'sans-cereales'],
]

export const nomRecette = (r: RankedRecipe) => `${displayBrand(r.brand)} ${displayName(r.name)}`
export const premierIngredient = (r: RankedRecipe): string | null => {
  const first = r.ingredients[0]?.replace(/\s*\(.*$/, '').trim()
  return first ? first.charAt(0).toUpperCase() + first.slice(1).toLowerCase() : null
}

export function tagsOf(r: RankedRecipe): Tag[] {
  return TAG_SEGMENTS.filter(([, slug]) => segmentBySlug(slug)?.match(r)).map(([t]) => t)
}

export function prixKgOf(r: RankedRecipe): number | null {
  return ordreMarchands(r.buy, r.amazon)?.principal.prixKg ?? null
}

export function toLigne(r: RankedRecipe, rang: number): Ligne {
  const o = ordreMarchands(r.buy, r.amazon)
  return {
    key: r.key,
    rang,
    nom: nomRecette(r),
    href: r.href,
    image: r.image,
    score: r.score,
    noteClass: BAND_CLASSES[bandFor(r.score)],
    premier: premierIngredient(r),
    protein: r.protein,
    fat: r.fat,
    prix: o?.principal.prix ?? null,
    prixKg: o?.principal.prixKg ?? null,
    store: o?.principal.store ?? null,
    buyHref: o?.principal.href ?? null,
    autreStore: o?.secondaire?.store ?? null,
    autreKg: o?.secondaire?.prixKg ?? null,
    autreHref: o?.secondaire?.href ?? null,
    moinsCher: o?.moinsCher ?? null,
    tags: tagsOf(r),
  }
}

/** Seuil du filtre budget : la médiane des prix au kilo affichés, arrondie à l'euro. */
export function seuilBudget(lignes: Ligne[]): number | null {
  const kg = lignes.map((l) => l.prixKg).filter((n): n is number => n !== null).sort((a, b) => a - b)
  if (kg.length < 4) return null
  return Math.max(1, Math.round(kg[Math.floor(kg.length / 2)]))
}

export interface Cas {
  titre: string
  sous: string
  recette: RankedRecipe
  texte: string
}

const SENSIBLE = /sensib|sensitive|hypoallerg/
const pct = (n: number) => `${String(n).replace('.', ',')} %`

function decrit(r: RankedRecipe): string {
  const p = premierIngredient(r)
  const parts = [p ? `${p} en premier ingrédient` : null, r.protein !== null ? `${pct(r.protein)} de protéines` : null].filter(Boolean)
  return parts.length ? `${parts.join(', ')}.` : ''
}

/** « Quelles croquettes choisir selon ton chien ? » : le mieux noté de chaque profil, sans rien inventer. */
export function casParProfil(list: RankedRecipe[], shown: RankedRecipe[]): Cas[] {
  const best = (fn: (r: RankedRecipe) => boolean) => capByBrand(list.filter(fn), 1)[0]
  const out: Cas[] = []
  const chiot = best((r) => !!segmentBySlug('chiot')?.match(r))
  if (chiot) out.push({ titre: 'Chiot', sous: 'jusqu’à 12 mois', recette: chiot, texte: decrit(chiot) })
  const senior = best((r) => !!segmentBySlug('senior')?.match(r))
  if (senior) out.push({ titre: 'Senior', sous: '7 ans et plus', recette: senior, texte: decrit(senior) })
  const avecPrix = shown.filter((r) => prixKgOf(r) !== null).sort((a, b) => (prixKgOf(a) ?? 0) - (prixKgOf(b) ?? 0))
  const eco = avecPrix[0]
  if (eco) out.push({ titre: 'Petit budget', sous: 'le kilo le moins cher de la liste', recette: eco, texte: decrit(eco) })
  const sensible = best((r) => SENSIBLE.test(fold(r.name)))
  if (sensible) out.push({ titre: 'Chien sensible', sous: 'digestion ou réactions alimentaires', recette: sensible, texte: `${decrit(sensible)} Une allergie se confirme chez le vétérinaire avant de changer.` })
  return out
}
