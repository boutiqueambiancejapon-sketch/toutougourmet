'use client'

import { useMemo, useRef, useState } from 'react'
import type { RankedRecipe } from '@/lib/server/rankings'
import { displayBrand } from '@/lib/scanner/rankings'
import { RayonCarte } from './RayonCarte'

// @cdc cluster scanner — filtres et tri du rayon (format des facettes du moteur produits) : bouton « Filtres » qui ouvre
// un tiroir, nombre de produits, tri. Sur la page seulement : aucune adresse créée, rien d'indexable en plus.

export interface RayonItem { recipe: RankedRecipe; tags: string[]; kg: number | null; promo: boolean }
type Tri = 'note' | 'kilo' | 'promo'
interface Choix { id: string; label: string; n: number }
const PAGE = 24
const BUDGETS = [
  { id: 'kg5', label: 'Moins de 5 €/kg', max: 5 },
  { id: 'kg10', label: 'Moins de 10 €/kg', max: 10 },
  { id: 'kg15', label: 'Moins de 15 €/kg', max: 15 },
]

export function RayonFiltres({ items, filtres, nom }: { items: RayonItem[]; filtres: { slug: string; label: string }[]; nom: string }) {
  const [pour, setPour] = useState<string[]>([])
  const [marques, setMarques] = useState<string[]>([])
  const [budget, setBudget] = useState<number | null>(null)
  const [promo, setPromo] = useState(false)
  const [tri, setTri] = useState<Tri>('note')
  const [n, setN] = useState(PAGE)
  const tiroir = useRef<HTMLDialogElement>(null)
  const promos = items.some((i) => i.promo)
  const avecKg = nom !== 'friandises' && items.some((i) => i.kg !== null)
  const choixMarques: Choix[] = useMemo(() => {
    const m = new Map<string, number>()
    for (const i of items) m.set(i.recipe.brand, (m.get(i.recipe.brand) ?? 0) + 1)
    return [...m].sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ id, label: displayBrand(id), n }))
  }, [items])
  const choixPour: Choix[] = filtres.map((f) => ({ id: f.slug, label: f.label, n: items.filter((i) => i.tags.includes(f.slug)).length }))
  const liste = useMemo(() => {
    const f = items.filter((i) =>
      (!pour.length || pour.some((p) => i.tags.includes(p))) &&
      (!marques.length || marques.includes(i.recipe.brand)) &&
      (budget === null || (i.kg !== null && i.kg < budget)) &&
      (!promo || i.promo))
    if (tri === 'kilo') return [...f].sort((a, b) => (a.kg ?? Infinity) - (b.kg ?? Infinity))
    if (tri === 'promo') return [...f].sort((a, b) => Number(b.promo) - Number(a.promo))
    return f
  }, [items, pour, marques, budget, promo, tri])
  const actifs = pour.length + marques.length + (budget === null ? 0 : 1) + (promo ? 1 : 0)
  const bascule = (liste: string[], set: (v: string[]) => void, id: string) => { set(liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id]); setN(PAGE) }
  const effacer = () => { setPour([]); setMarques([]); setBudget(null); setPromo(false); setN(PAGE) }
  const groupe = (titre: string, choix: Choix[], actifsG: string[], set: (v: string[]) => void) =>
    choix.length ? (
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 font-semibold text-ink">{titre}</legend>
        {choix.map((c) => (
          <label key={c.id} className="flex min-h-10 items-center gap-3 text-ink">
            <input type="checkbox" checked={actifsG.includes(c.id)} onChange={() => bascule(actifsG, set, c.id)} className="size-5 accent-[var(--orange)]" />
            <span className="grow">{c.label}</span>
            <span className="text-sm text-ink-3">{c.n}</span>
          </label>
        ))}
      </fieldset>
    ) : null

  return (
    <>
      <div className="sticky top-0 z-10 -mx-4 flex items-center gap-3 border-b border-line bg-cream px-4 py-2">
        <button type="button" onClick={() => tiroir.current?.showModal()} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-control border border-ink bg-paper px-4 font-semibold text-ink">
          Filtres{actifs ? <span className="rounded-pill bg-orange px-2 text-xs text-paper">{actifs}</span> : null}
        </button>
        <span aria-live="polite" className="grow text-sm font-semibold text-ink">{`${liste.length} ${nom}`}</span>
        <label>
          <span className="sr-only">Trier</span>
          <select value={tri} onChange={(e) => setTri(e.target.value as Tri)} className="min-h-11 rounded-control border border-line bg-paper px-2 text-sm text-ink">
            <option value="note">Mieux notées</option>
            {avecKg ? <option value="kilo">Moins chères au kilo</option> : null}
            {promos ? <option value="promo">En promo d&apos;abord</option> : null}
          </select>
        </label>
      </div>
      <dialog ref={tiroir} aria-label="Filtres" className="m-0 ml-auto h-dvh max-h-dvh w-[min(24rem,100vw)] max-w-none bg-cream p-0 backdrop:bg-ink/40">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="font-display text-xl font-black text-ink">Filtres</span>
            <button type="button" onClick={() => tiroir.current?.close()} className="min-h-11 whitespace-nowrap px-2 font-semibold text-ink">Fermer</button>
          </div>
          <div className="flex grow flex-col gap-6 overflow-y-auto px-4 py-4">
            {promos ? (
              <label className="flex min-h-10 items-center gap-3 font-semibold text-ink">
                <input type="checkbox" checked={promo} onChange={() => { setPromo(!promo); setN(PAGE) }} className="size-5 accent-[var(--orange)]" />
                En promo aujourd&apos;hui
              </label>
            ) : null}
            {groupe('Pour qui', choixPour.filter((c) => c.n), pour, setPour)}
            {avecKg ? (
              <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
                <legend className="mb-2 font-semibold text-ink">Budget au kilo</legend>
                {BUDGETS.map((b) => (
                  <label key={b.id} className="flex min-h-10 items-center gap-3 text-ink">
                    <input type="radio" name="budget" checked={budget === b.max} onChange={() => { setBudget(b.max); setN(PAGE) }} className="size-5 accent-[var(--orange)]" />
                    {b.label}
                  </label>
                ))}
              </fieldset>
            ) : null}
            {groupe('Marque', choixMarques, marques, setMarques)}
          </div>
          <div className="flex gap-3 border-t border-line px-4 py-3">
            <button type="button" onClick={effacer} className="min-h-11 whitespace-nowrap rounded-control border border-line-2 bg-paper px-4 font-semibold text-ink">Effacer</button>
            <button type="button" onClick={() => tiroir.current?.close()} className="min-h-11 grow whitespace-nowrap rounded-control bg-orange px-4 font-semibold text-paper">{`Voir ${liste.length} ${nom}`}</button>
          </div>
        </div>
      </dialog>
      <ol role="list" className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        {liste.slice(0, n).map((i) => <RayonCarte key={i.recipe.key} recipe={i.recipe} />)}
      </ol>
      {liste.length > n ? (
        <button type="button" onClick={() => setN(n + PAGE)} className="min-h-11 self-center whitespace-nowrap rounded-control border-2 border-ink bg-paper px-5 font-semibold text-ink">
          {`Voir ${Math.min(PAGE, liste.length - n)} ${nom} de plus`}
        </button>
      ) : null}
    </>
  )
}
