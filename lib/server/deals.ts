import { displayBrand, displayName, SEGMENTS } from '@/lib/scanner/rankings'
import { remise } from '@/lib/scanner/prix'
import { photoProduit } from '@/lib/image-produit'
import { rankedRecipes } from './rankings'
import { offresPartenaires } from './partner-offer'
import { NOTE_MIN_PROMO } from './promos'

// @cdc V3 lot 4 — baisses de prix du jour (maquette public.html#promo) : prix barré du relevé Maxi Zoo de la nuit et
// promotions des flux partenaires (Franklin, Ultra Premium Direct). Amazon ne donne pas d'ancien prix : pas de baisse
// Amazon inventée. Seulement les aliments notés 70/100 ou plus (décision du 12/11/2026), plus forte baisse d'abord.

export type DealTag = 'croquettes' | 'patee' | 'friandise' | 'petit' | 'chiot'
export interface Deal {
  key: string
  titre: string
  href: string
  image: { src: string; optimise: boolean } | null
  pct: number
  prix: number
  ancien: number
  kg: number | null
  kgAncien: number | null
  store: string
  buy: string
  score: number
  tags: DealTag[]
}

const PETIT = SEGMENTS.find((s) => s.slug === 'petit-chien')
const CHIOT = SEGMENTS.find((s) => s.slug === 'chiot')

export async function dealsDuJour(): Promise<{ deals: Deal[]; releve: string | null }> {
  const [all, offres] = await Promise.all([rankedRecipes().catch(() => []), offresPartenaires()])
  const deals: Deal[] = []
  let releve: string | null = null
  for (const r of all) {
    if (r.score < NOTE_MIN_PROMO || !r.buy) continue
    const p = r.buy.prix
    const o = offres.get(r.id)
    const base = p && remise(p) && p.prixAncien ? { prix: p.prix, ancien: p.prixAncien, kg: p.prixKg ?? null }
      : o?.prix && o.ancien && o.ancien > o.prix ? { prix: o.prix, ancien: o.ancien, kg: o.kg } : null
    if (!base) continue
    const pct = Math.round((1 - base.prix / base.ancien) * 100)
    if (pct < 1) continue
    if (p?.releve && (!releve || p.releve > releve)) releve = p.releve
    const tags: DealTag[] = [r.noun === 'patee' ? 'patee' : r.noun === 'friandise' ? 'friandise' : 'croquettes']
    if (PETIT?.match(r)) tags.push('petit')
    if (CHIOT?.match(r)) tags.push('chiot')
    deals.push({
      key: r.key, titre: `${displayBrand(r.brand)} ${displayName(r.name)}`, href: r.href,
      image: r.image ? photoProduit(r.image) : null, pct, prix: base.prix, ancien: base.ancien, kg: base.kg,
      kgAncien: base.kg ? Math.round(base.kg * (base.ancien / base.prix) * 100) / 100 : null,
      store: r.buy.store, buy: r.buy.href, score: r.score, tags,
    })
  }
  return { deals: deals.sort((a, b) => b.pct - a.pct || b.score - a.score), releve }
}
