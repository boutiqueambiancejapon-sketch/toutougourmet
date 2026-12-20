import type { GroupeDef } from './filtre'

// @cdc boutique — filtres « Type » et « Protéine principale » de la boutique (propriétaire, 20/12/2026 : « ajoute repas
// frais ou autre et la protéine poulet, dinde… pour mieux filtrer »). Fonctions pures, données réelles seulement :
// le type vient de la marque (data/brands.ts) et du nom de la recette, la protéine du premier ingrédient de
// l'étiquette. Un premier ingrédient flou (« viandes et sous-produits ») ne donne aucune protéine.

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-_]/g, ' ')

/** Marques qui ne vendent que du frais, et marques qui vendent du frais à côté de croquettes (le nom tranche). */
const FRAIS_SEUL = new Set(['elmut', 'dogfy diet'])
const FRAIS_SI_NOM = new Set(['dog chef'])
const BOCAUX = new Set(['fidelis'])

export function typeDe(brand: string, name: string): 'croquettes' | 'repas-frais' | 'bocaux' {
  const b = fold(brand)
  if (BOCAUX.has(b)) return 'bocaux'
  if (FRAIS_SEUL.has(b) || (FRAIS_SI_NOM.has(b) && /\bfrais\b/.test(fold(name)))) return 'repas-frais'
  return 'croquettes'
}

const PROTEINES: [string, string, RegExp][] = [
  ['poulet', 'Poulet', /\bpoulets?\b/],
  ['dinde', 'Dinde', /\bdindes?\b/],
  ['canard', 'Canard', /\bcanards?\b/],
  ['volaille', 'Volaille', /\bvolailles?\b/],
  ['poisson', 'Poisson', /\b(saumons?|truites?|harengs?|poissons?|thon|sardines?|maquereaux?|cabillaud|merlan|colin|anchois)\b/],
  ['agneau', 'Agneau', /\bagneaux?\b|\bmouton\b/],
  ['boeuf', 'Bœuf', /\bboeuf\b|\bbovins?\b|\bveau\b/],
  ['gibier', 'Gibier', /\b(gibier|cerf|chevreuil|sanglier|bison|lapin de garenne)\b/],
  ['porc', 'Porc', /\bporc\b/],
  ['lapin', 'Lapin', /\blapins?\b/],
  ['cheval', 'Cheval', /\bcheval\b/],
  ['insectes', 'Insectes', /\binsectes?\b|\blarves?\b/],
]

/** Protéine du premier ingrédient, seulement si une seule famille y est nommée. */
export function proteineDe(premier: string | undefined): string | null {
  if (!premier) return null
  const f = fold(premier)
  const trouvees = PROTEINES.filter(([id, , re]) => re.test(f) && !(id === 'lapin' && /garenne/.test(f)))
  return trouvees.length === 1 ? trouvees[0][0] : null
}

export const tagsTypeProteine = (brand: string, name: string, premier: string | undefined): string[] => {
  const p = proteineDe(premier)
  return [`type-${typeDe(brand, name)}`, ...(p ? [`proteine-${p}`] : [])]
}

export const GROUPES_TYPE_PROTEINE: GroupeDef[] = [
  { titre: 'Type', choix: [{ id: 'type-croquettes', label: 'Croquettes' }, { id: 'type-repas-frais', label: 'Repas frais' }, { id: 'type-bocaux', label: 'Menus en bocaux' }] },
  { titre: 'Protéine principale', choix: PROTEINES.map(([id, label]) => ({ id: `proteine-${id}`, label })) },
]
