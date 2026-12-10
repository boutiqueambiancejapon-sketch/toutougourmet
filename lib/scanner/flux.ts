// @cdc affiliation — flux produits Affilae de Franklin et d'Ultra Premium Direct (10/12/2026). Lecture du CSV, article
// normalisé, rattachement aux fiches (code-barres, puis adresse du produit, puis marque et nom). Fonctions pures, sans secret.
// Le rattachement ne touche jamais la fiche : composition et note restent celles lues sur l'étiquette ou la page de la marque.

export type Partenaire = 'franklin' | 'ultra-premium-direct'

export interface ArticleFlux {
  partner: Partenaire
  offerId: string
  titre: string
  typeProduit: string | null
  taille: string | null
  gtin: string | null
  chemin: string
  lien: string
  image: string | null
  prix: number | null
  prixPromo: number | null
  dispo: boolean
}

/** CSV (RFC 4180) : guillemets doublés, séparateur et retours à la ligne dans un champ entre guillemets. */
export function lireCsv(texte: string, sep: string): Record<string, string>[] {
  const lignes: string[][] = []
  let champ = '', ligne: string[] = [], quote = false
  const t = texte.replace(/^﻿/, '')
  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    if (quote) {
      if (c === '"' && t[i + 1] === '"') { champ += '"'; i++ }
      else if (c === '"') quote = false
      else champ += c
    } else if (c === '"' && champ === '') quote = true
    else if (c === sep) { ligne.push(champ); champ = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i++
      ligne.push(champ); champ = ''
      if (ligne.some((x) => x !== '')) lignes.push(ligne)
      ligne = []
    } else champ += c
  }
  ligne.push(champ)
  if (ligne.some((x) => x !== '')) lignes.push(ligne)
  const [tete, ...corps] = lignes
  if (!tete) return []
  const cles = tete.map((h) => h.trim())
  return corps.map((l) => Object.fromEntries(cles.map((k, j) => [k, (l[j] ?? '').trim()])))
}

/** « 46.9000 EUR », « 22.50 » → 46.9 ; vide ou illisible → null. */
export function prixFlux(s: string | undefined): number | null {
  const m = /^(\d+(?:[.,]\d+)?)/.exec((s ?? '').trim())
  if (!m) return null
  const n = Math.round(Number(m[1].replace(',', '.')) * 100) / 100
  return n > 0 ? n : null
}

/** Code-barres sur 13 chiffres (« 03760026304069 » → « 3760026304069 ») ; autre longueur → tel quel ; vide → null. */
export function gtinNormal(s: string | null | undefined): string | null {
  const d = (s ?? '').replace(/\D/g, '')
  if (!d) return null
  return d.length === 14 && d.startsWith('0') ? d.slice(1) : d
}

/** Chemin du produit, sans paramètres, sans identifiant de taille (UPD : /produits/<nom>/<id>/), sans barre finale. */
export function cheminProduit(url: string): string | null {
  try {
    const u = new URL(url)
    // Franklin : le lien de suivi Affilae porte l'adresse du produit dans le paramètre lp.
    const cible = u.hostname === 'lb.affilae.com' ? new URL(u.searchParams.get('lp') ?? '') : u
    const parts = cible.pathname.split('/').filter(Boolean)
    if ((parts[0] === 'produits' || parts[0] === 'products') && parts[1]) return `/${parts[0]}/${parts[1].toLowerCase()}`
    return null
  } catch {
    return null
  }
}

/** Article Ultra Premium Direct (flux Google Shopping, séparateur |). Le lien porte déjà ae=1346, on le garde. */
export function articleUpd(r: Record<string, string>): ArticleFlux | null {
  const chemin = cheminProduit(r['link'] ?? '')
  if (!r['id'] || !chemin || !r['title']) return null
  const lien = new URL(r['link'])
  if (lien.searchParams.get('ae') !== '1346') lien.searchParams.set('ae', '1346')
  return {
    partner: 'ultra-premium-direct',
    offerId: r['id'],
    titre: r['title'],
    typeProduit: r['google product category'] || null,
    taille: r['size'] || null,
    gtin: gtinNormal(r['gtin']),
    chemin,
    lien: lien.toString(),
    image: r['image link'] || null,
    prix: prixFlux(r['price']),
    prixPromo: prixFlux(r['sale price']),
    dispo: r['availability'] === 'in_stock',
  }
}

/** Article Franklin (CSV, séparateur ,). La colonne link est le lien de suivi Affilae : gardé tel quel. */
export function articleFranklin(r: Record<string, string>): ArticleFlux | null {
  const chemin = cheminProduit(r['link'] ?? '')
  if (!r['id'] || !chemin || !r['title'] || !/^https:\/\/lb\.affilae\.com\//.test(r['link'])) return null
  return {
    partner: 'franklin',
    offerId: r['id'],
    titre: r['title'].replace(/\s*-\s*$/, ''),
    typeProduit: r['product_type'] || null,
    taille: r['size'] || null,
    gtin: gtinNormal(r['gtin']),
    chemin,
    lien: r['link'],
    image: r['image_link'] || null,
    prix: prixFlux(r['price']),
    prixPromo: prixFlux(r['sale_price']),
    dispo: r['availability'] === 'in_stock',
  }
}

/** Nom comparable : minuscules, sans accents ni ponctuation. */
export const nomNormal = (s: string): string =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' et ').replace(/[^a-z0-9]+/g, ' ').trim()

export interface FicheCandidate {
  id: string
  partner: Partenaire
  product: string | null
  ean: string | null
  /** Chemin de la page produit d'où viennent les données de la fiche (data/partner-fiches.json), s'il existe. */
  chemin: string | null
}

export interface Rattachement {
  partner: Partenaire
  chemin: string
  rattachement: 'gtin' | 'adresse' | 'nom'
}

/**
 * Produit du flux de chaque fiche reconnue (clé : id de la fiche). Code-barres d'abord (seulement s'il ne désigne qu'un
 * produit dans le flux : UPD répète parfois un code sur deux recettes), puis adresse de la page d'où viennent les données,
 * puis nom identique (un seul produit du flux). Un produit peut servir plusieurs fiches (photo et page de la marque).
 */
export function rattacher(articles: ArticleFlux[], fiches: FicheCandidate[]): Map<string, Rattachement> {
  const out = new Map<string, Rattachement>()
  for (const f of fiches) {
    const siens = articles.filter((a) => a.partner === f.partner)
    const ean = gtinNormal(f.ean)
    const parGtin = new Set(siens.filter((a) => ean && a.gtin === ean).map((a) => a.chemin))
    const nom = f.product ? nomNormal(f.product) : null
    const parNom = new Set(siens.filter((a) => nom && nomNormal(a.titre) === nom).map((a) => a.chemin))
    if (parGtin.size === 1) out.set(f.id, { partner: f.partner, chemin: [...parGtin][0], rattachement: 'gtin' })
    else if (f.chemin && siens.some((a) => a.chemin === f.chemin)) out.set(f.id, { partner: f.partner, chemin: f.chemin, rattachement: 'adresse' })
    else if (parNom.size === 1) out.set(f.id, { partner: f.partner, chemin: [...parNom][0], rattachement: 'nom' })
  }
  return out
}

export interface OffreLien {
  lien: string
  prix: number | null
  prixPromo: number | null
  dispo: boolean
}

/** Lien du bouton : un article disponible d'abord, le plus cher (le plus grand sac, souvent le meilleur prix au kilo). */
export function meilleureOffre<T extends OffreLien>(offres: T[]): T | null {
  return [...offres].sort((a, b) => Number(b.dispo) - Number(a.dispo) || (b.prix ?? 0) - (a.prix ?? 0))[0] ?? null
}
