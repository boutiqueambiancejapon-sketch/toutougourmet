import Image from 'next/image'
import Link from 'next/link'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import { euros, remise } from '@/lib/scanner/prix'
import { bandFor } from '@/lib/scanner/score'
import { BAND_CLASSES } from '@/components/scanner/ScoreBadge'
import { photoProduit } from '@/lib/image-produit'
import type { BoutiqueItem } from '@/lib/boutique/filtre'

// @cdc boutique — « Bons plans du jour » (maquette scanner-boutique.html#boutique) : les 3 plus fortes baisses de prix
// réelles du rayon (prix barré du relevé Maxi Zoo ou du site partenaire). Aucune baisse relevée : le bloc disparaît.

interface Plan { item: BoutiqueItem; pct: number; prix: number; ancien: number; kg: number | null; store: string }

function plan(item: BoutiqueItem): Plan | null {
  const p = item.recipe.buy?.prix
  if (p) {
    const pct = remise(p)
    return pct && p.prixAncien ? { item, pct, prix: p.prix, ancien: p.prixAncien, kg: p.prixKg ?? null, store: item.recipe.buy?.store ?? 'Maxi Zoo' } : null
  }
  const o = item.offre
  if (!o?.ancien || o.ancien <= o.prix) return null
  const pct = Math.round((1 - o.prix / o.ancien) * 100)
  return pct >= 1 ? { item, pct, prix: o.prix, ancien: o.ancien, kg: o.kg, store: item.recipe.buy?.store ?? '' } : null
}

export function bonsPlans(items: BoutiqueItem[]): Plan[] {
  return items.map(plan).filter((p): p is Plan => p !== null).sort((a, b) => b.pct - a.pct || b.item.recipe.score - a.item.recipe.score)
}

export function BonsPlans({ items }: { items: BoutiqueItem[] }) {
  const plans = bonsPlans(items)
  if (!plans.length) return null
  return (
    <section aria-labelledby="bons-plans">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="bons-plans" className="m-0 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight tracking-tight text-ink">Bons plans du jour</h2>
        <Link href="/promo-croquettes-chien" className="whitespace-nowrap text-[14.5px] font-bold text-orange-ink underline">Toutes les promos</Link>
      </div>
      <ul role="list" className="-mx-4 m-0 mt-3 flex list-none gap-3 overflow-x-auto p-0 px-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:px-0">
        {plans.slice(0, 3).map(({ item, pct, prix, ancien, kg, store }) => {
          const r = item.recipe
          const photo = r.image ? photoProduit(r.image) : null
          return (
            <li key={r.key} className="w-[300px] shrink-0 lg:w-auto">
              <Link href={r.href} className="grid h-full grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 rounded-card border border-line bg-paper p-3 !text-ink !no-underline transition-colors hover:border-ink">
                {photo ? <Image src={photo.src} alt="" width={64} height={64} unoptimized={!photo.optimise} className="size-16 object-contain" /> : <span className="size-16 rounded-box bg-cream-2" />}
                <span className="min-w-0">
                  <b className="line-clamp-2 block text-[14.5px] leading-snug">{`${displayBrand(r.brand)} ${displayName(r.name)}`}</b>
                  <span className="text-[13.5px] text-ink-2">
                    {euros(prix)} <s className="text-ink-3">{euros(ancien)}</s>{kg ? ` · ${euros(kg)}/kg` : ''}{store ? ` · ${store}` : ''}
                  </span>
                </span>
                <span className="flex flex-col items-end gap-1.5">
                  <span className="whitespace-nowrap rounded-pill bg-rose px-2 py-0.5 text-xs font-bold text-rose-ink">{`−${pct} %`}</span>
                  <span className={`grid size-9 place-items-center rounded-full font-display text-sm font-black ${BAND_CLASSES[bandFor(r.score)]}`} aria-label={`Note : ${r.score} sur 100`}>{r.score}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
