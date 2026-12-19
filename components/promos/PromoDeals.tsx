'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { euros } from '@/lib/scanner/prix'
import { bandFor } from '@/lib/scanner/score'
import { toGo } from '@/lib/go'
import { BAND_CLASSES } from '@/components/scanner/ScoreBadge'
import type { Deal, DealTag } from '@/lib/server/deals'

// @cdc V3 lot 4 — cartes des baisses du jour (maquette public.html#promo) : pastilles de filtre, prix barré, prix au kilo
// avant et après, marchand, note. Les 24 premières cartes sont rendues au serveur ; les suivantes au clic.

const CHIPS: { id: DealTag | 'tous'; label: string }[] = [
  { id: 'tous', label: 'Tout' },
  { id: 'croquettes', label: 'Croquettes' },
  { id: 'patee', label: 'Pâtées' },
  { id: 'friandise', label: 'Friandises' },
  { id: 'petit', label: 'Petits chiens' },
  { id: 'chiot', label: 'Chiots' },
]
const PAGE = 24
const court = (s: string) => s.replace(/ Pet Food$| Direct$/, '')

export function PromoDeals({ deals }: { deals: Deal[] }) {
  const [f, setF] = useState<DealTag | 'tous'>('tous')
  const [n, setN] = useState(PAGE)
  const chips = CHIPS.filter((c) => c.id === 'tous' || deals.some((d) => d.tags.includes(c.id as DealTag)))
  const liste = f === 'tous' ? deals : deals.filter((d) => d.tags.includes(f))
  return (
    <div className="flex flex-col gap-3">
      <div role="group" aria-label="Filtrer les promos" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {chips.map((c) => (
          <button key={c.id} type="button" aria-pressed={f === c.id} onClick={() => { setF(c.id); setN(PAGE) }} className={`inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-pill border px-3.5 text-sm font-semibold ${f === c.id ? 'border-ink bg-ink text-paper' : 'border-line bg-paper text-ink hover:border-ink'}`}>{c.label}</button>
        ))}
      </div>
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
        {liste.slice(0, n).map((d) => (
          <li key={d.key} className="flex flex-col gap-2.5 rounded-card border border-line bg-paper p-3.5">
            <Link href={d.href} className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-3 !text-ink !no-underline hover:!underline">
              {d.image ? <Image src={d.image.src} alt="" width={64} height={64} unoptimized={!d.image.optimise} className="size-16 rounded-box border border-line bg-paper object-contain" /> : <span className="size-16 rounded-box bg-cream-2" />}
              <b className="line-clamp-3 text-[15px] leading-snug">{d.titre}</b>
            </Link>
            <div className="flex items-center gap-2">
              <span className="whitespace-nowrap rounded-pill bg-rose px-2 py-0.5 text-xs font-bold text-rose-ink">{`−${d.pct} %`}</span>
              <span className="truncate whitespace-nowrap rounded-pill bg-cream-2 px-2 py-0.5 text-xs font-semibold text-ink">{court(d.store)}</span>
              <span className={`ml-auto grid size-9 shrink-0 place-items-center rounded-full font-display text-sm font-black ${BAND_CLASSES[bandFor(d.score)]}`} aria-label={`Note : ${d.score} sur 100`}>{d.score}</span>
            </div>
            <p className="m-0 flex flex-wrap items-baseline gap-x-2">
              <b className="font-display text-[22px] font-black text-ink">{euros(d.prix)}</b>
              <s className="text-sm text-ink-3">{euros(d.ancien)}</s>
            </p>
            {d.kg ? <p className="m-0 text-[13.5px] text-ink-2">{`${euros(d.kg)}/kg${d.kgAncien ? ` au lieu de ${euros(d.kgAncien)}` : ''}`}</p> : null}
            <a href={toGo(d.buy)} target="_blank" rel="sponsored nofollow noopener" data-cta="promo-deal" className="mt-auto truncate whitespace-nowrap rounded-control bg-orange px-3 py-2.5 text-center text-[15px] font-bold !text-ink !no-underline shadow-[2px_2px_0_var(--ink)] hover:!underline">{`Voir chez ${court(d.store)}`}</a>
          </li>
        ))}
      </ul>
      {liste.length > n ? (
        <button type="button" onClick={() => setN(n + PAGE)} className="min-h-11 self-center whitespace-nowrap rounded-control border-2 border-ink bg-paper px-5 font-semibold text-ink">{`Voir ${Math.min(PAGE, liste.length - n)} promos de plus`}</button>
      ) : null}
    </div>
  )
}
