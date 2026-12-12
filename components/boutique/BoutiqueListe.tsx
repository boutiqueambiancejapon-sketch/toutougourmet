'use client'

import { useMemo, useRef, useState } from 'react'
import type { RankedRecipe } from '@/lib/server/rankings'
import { displayBrand } from '@/lib/scanner/rankings'
import { BoutiqueCarte } from './BoutiqueCarte'
import { BoutiquePanneau, type Choix, type Etat, type GroupeChoix } from './BoutiquePanneau'

// @cdc boutique — liste filtrable au format des facettes du moteur produits : filtres à gauche sur ordinateur, tiroir sur
// téléphone, nombre et tri au-dessus de la grille. Filtres sur la page seulement : aucune adresse indexable en plus.
// Les 24 premières cartes sont rendues au serveur (HTML lisible sans JS) ; les suivantes au clic.

export interface OffreAffichee { prix: number; ancien: number | null; kg: number | null }
export interface BoutiqueItem { recipe: RankedRecipe; kg: number | null; promo: boolean; tags: string[]; remise: string | null; offre: OffreAffichee | null }
type Tri = 'note' | 'kilo' | 'promo'
const PAGE = 24
const VIDE: Etat = { tags: [], marques: [], budget: null, promo: false }

export function BoutiqueListe({ items, groupes, nom }: { items: BoutiqueItem[]; groupes: { titre: string; choix: { id: string; label: string }[] }[]; nom: string }) {
  const [etat, setEtat] = useState<Etat>(VIDE)
  const [tri, setTri] = useState<Tri>('note')
  const [n, setN] = useState(PAGE)
  const tiroir = useRef<HTMLDialogElement>(null)
  const avecPromo = items.some((i) => i.promo)
  const avecKg = items.some((i) => i.kg !== null)
  const marques: Choix[] = useMemo(() => {
    const m = new Map<string, number>()
    for (const i of items) m.set(i.recipe.brand, (m.get(i.recipe.brand) ?? 0) + 1)
    return [...m].sort((a, b) => b[1] - a[1]).map(([id, c]) => ({ id, label: displayBrand(id), n: c }))
  }, [items])
  const groupesN: GroupeChoix[] = groupes.map((g) => ({ titre: g.titre, choix: g.choix.map((c) => ({ ...c, n: items.filter((i) => i.tags.includes(c.id)).length })) }))
  const liste = useMemo(() => {
    const f = items.filter((i) =>
      groupes.every((g) => {
        const actifs = g.choix.map((c) => c.id).filter((id) => etat.tags.includes(id))
        return !actifs.length || actifs.some((id) => i.tags.includes(id))
      }) &&
      (!etat.marques.length || etat.marques.includes(i.recipe.brand)) &&
      (etat.budget === null || (i.kg !== null && i.kg < etat.budget)) &&
      (!etat.promo || i.promo))
    if (tri === 'kilo') return [...f].sort((a, b) => (a.kg ?? Infinity) - (b.kg ?? Infinity))
    if (tri === 'promo') return [...f].sort((a, b) => Number(b.promo) - Number(a.promo) || b.recipe.score - a.recipe.score)
    return f
  }, [items, groupes, etat, tri])
  const actifs = etat.tags.length + etat.marques.length + (etat.budget === null ? 0 : 1) + (etat.promo ? 1 : 0)
  const set = (e: Etat) => { setEtat(e); setN(PAGE) }
  const panneau = <BoutiquePanneau etat={etat} set={set} groupes={groupesN} marques={marques} avecKg={avecKg} avecPromo={avecPromo} />

  return (
    <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:items-start lg:gap-8">
      <aside aria-label="Filtres" className="sticky top-3 hidden max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-card border border-line bg-paper px-4 pb-3 lg:block">
        <div className="flex items-baseline justify-between py-3">
          <span className="font-display text-xl font-black text-ink">Filtrer</span>
          {actifs ? <button type="button" onClick={() => set(VIDE)} className="whitespace-nowrap text-sm font-semibold text-orange-ink underline">Tout effacer</button> : null}
        </div>
        {panneau}
      </aside>
      <div className="flex min-w-0 flex-col gap-3.5">
        <div className="sticky top-0 z-10 -mx-4 flex items-center gap-2.5 border-b border-line bg-cream px-4 py-2.5 lg:static lg:mx-0 lg:px-0">
          <button type="button" onClick={() => tiroir.current?.showModal()} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-control border-2 border-ink bg-paper px-3 font-semibold text-ink lg:hidden">
            Filtres{actifs ? <span className="rounded-pill bg-orange px-2 text-xs text-ink">{actifs}</span> : null}
          </button>
          <span aria-live="polite" className="min-w-0 grow truncate font-semibold text-ink">{`${liste.length} ${nom}`}</span>
          <label className="max-w-[46%]">
            <span className="sr-only">Trier</span>
            <select value={tri} onChange={(e) => setTri(e.target.value as Tri)} className="min-h-11 w-full rounded-control border border-line-2 bg-paper px-2 text-sm text-ink">
              <option value="note">Mieux notées</option>
              {avecKg ? <option value="kilo">Moins chères au kilo</option> : null}
              {avecPromo ? <option value="promo">En promo d&apos;abord</option> : null}
            </select>
          </label>
        </div>
        <ol role="list" className="m-0 grid list-none gap-3.5 p-0 sm:grid-cols-2 xl:grid-cols-3">
          {liste.slice(0, n).map((i) => <BoutiqueCarte key={i.recipe.key} recipe={i.recipe} remisePartenaire={i.remise} offre={i.offre} />)}
        </ol>
        {liste.length > n ? (
          <button type="button" onClick={() => setN(n + PAGE)} className="mt-2 min-h-11 self-center whitespace-nowrap rounded-control border-2 border-ink bg-paper px-5 font-semibold text-ink">
            {`Voir ${Math.min(PAGE, liste.length - n)} ${nom} de plus`}
          </button>
        ) : null}
      </div>
      <dialog ref={tiroir} aria-label="Filtres" className="m-0 ml-auto h-dvh max-h-dvh w-[min(24rem,100vw)] max-w-none bg-cream p-0 backdrop:bg-ink/40">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="font-display text-xl font-black text-ink">Filtres</span>
            <button type="button" onClick={() => tiroir.current?.close()} className="min-h-11 whitespace-nowrap px-2 font-semibold text-ink">Fermer</button>
          </div>
          <div className="grow overflow-y-auto px-4 py-2">{panneau}</div>
          <div className="flex gap-3 border-t border-line px-4 py-3">
            <button type="button" onClick={() => set(VIDE)} className="min-h-11 whitespace-nowrap rounded-control border border-line-2 bg-paper px-4 font-semibold text-ink">Effacer</button>
            <button type="button" onClick={() => tiroir.current?.close()} className="min-h-11 grow whitespace-nowrap rounded-control bg-orange px-4 font-semibold text-ink shadow-[3px_3px_0_var(--ink)]">{`Voir ${liste.length} ${nom}`}</button>
          </div>
        </div>
      </dialog>
    </div>
  )
}
