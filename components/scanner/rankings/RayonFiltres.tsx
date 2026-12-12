'use client'

import { useMemo, useState } from 'react'
import type { RankedRecipe } from '@/lib/server/rankings'
import { RankRow } from './RankRow'

// @cdc cluster scanner — filtres et tri du rayon, sur la page seulement (aucune adresse créée, rien d'indexable en plus).

export interface RayonItem { recipe: RankedRecipe; tags: string[]; kg: number | null; promo: boolean }
type Tri = 'note' | 'kilo' | 'promo'
const PAGE = 24
const BUDGETS: { id: string; label: string; ok: (kg: number | null) => boolean }[] = [
  { id: 'kg5', label: 'Moins de 5 €/kg', ok: (kg) => kg !== null && kg < 5 },
  { id: 'kg10', label: 'Moins de 10 €/kg', ok: (kg) => kg !== null && kg < 10 },
]

export function RayonFiltres({ items, filtres, nom }: { items: RayonItem[]; filtres: { slug: string; label: string }[]; nom: string }) {
  const [actif, setActif] = useState<string | null>(null)
  const [tri, setTri] = useState<Tri>('note')
  const [n, setN] = useState(PAGE)
  const promos = items.some((i) => i.promo)
  const liste = useMemo(() => {
    const budget = BUDGETS.find((b) => b.id === actif)
    const f = items.filter((i) => !actif || (actif === 'promo' ? i.promo : budget ? budget.ok(i.kg) : i.tags.includes(actif)))
    if (tri === 'kilo') return [...f].sort((a, b) => (a.kg ?? Infinity) - (b.kg ?? Infinity))
    if (tri === 'promo') return [...f].sort((a, b) => Number(b.promo) - Number(a.promo))
    return f
  }, [items, actif, tri])
  const puce = (id: string | null, label: string) => (
    <button key={id ?? 'tous'} type="button" aria-pressed={actif === id} onClick={() => { setActif(id); setN(PAGE) }} className={`whitespace-nowrap rounded-pill border px-3 py-1.5 text-sm ${actif === id ? 'border-orange bg-orange font-semibold text-paper' : 'border-line-2 bg-paper text-ink'}`}>
      {label}
    </button>
  )
  return (
    <>
      <div className="sticky top-0 z-10 -mx-4 flex gap-2 overflow-x-auto border-b border-line bg-cream px-4 py-2 [scrollbar-width:none]">
        {puce(null, 'Toutes')}
        {promos ? puce('promo', 'En promo') : null}
        {filtres.map((f) => puce(f.slug, f.label))}
        {nom === 'friandises' ? null : BUDGETS.map((b) => puce(b.id, b.label))}
      </div>
      <div className="flex items-center justify-between gap-3 text-sm text-ink-2">
        <span aria-live="polite">{`${liste.length} ${nom}`}</span>
        <label className="flex items-center gap-2">
          <span className="sr-only">Trier</span>
          <select value={tri} onChange={(e) => setTri(e.target.value as Tri)} className="rounded-control border border-line bg-paper px-2 py-1.5 text-sm text-ink">
            <option value="note">Mieux notées</option>
            <option value="kilo">Moins chères au kilo</option>
            {promos ? <option value="promo">En promo d&apos;abord</option> : null}
          </select>
        </label>
      </div>
      <ol role="list" className="m-0 flex list-none flex-col gap-3 p-0">
        {liste.slice(0, n).map((i, k) => <RankRow key={i.recipe.key} recipe={i.recipe} rank={k + 1} />)}
      </ol>
      {liste.length > n ? (
        <button type="button" onClick={() => setN(n + PAGE)} className="min-h-11 self-center whitespace-nowrap rounded-control border-2 border-ink bg-paper px-5 font-semibold text-ink">
          {`Voir ${Math.min(PAGE, liste.length - n)} ${nom} de plus`}
        </button>
      ) : null}
    </>
  )
}
