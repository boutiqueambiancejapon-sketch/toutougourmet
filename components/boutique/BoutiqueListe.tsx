'use client'

import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { displayBrand } from '@/lib/scanner/rankings'
import { MARCHANDS, VIDE, filtrer, nbActifs, pastilles, type BoutiqueItem, type Etat, type GroupeDef, type Tri } from '@/lib/boutique/filtre'
import { BoutiqueCarte } from './BoutiqueCarte'
import { BoutiquePanneau, type Choix, type GroupeChoix } from './BoutiquePanneau'
import { BoutiqueFeuille } from './BoutiqueFeuille'
import { BoutiqueTuiles, basculeTuile, type Tuile } from './BoutiqueTuiles'

// @cdc boutique — liste filtrable (maquette scanner-boutique.html#boutique) : tuiles qui filtrent, bons plans, filtres
// à gauche qui suivent le défilement sur ordinateur, tiroir du bas sur téléphone, tri, grille, bandeau partenaire après
// la 6e fiche. Les 24 premières fiches sont rendues au serveur (HTML lisible sans JS) ; les suivantes au clic.

export type { BoutiqueItem, OffreAffichee } from '@/lib/boutique/filtre'
export const FILTRER_EVENT = 'tg:filtrer'
const PAGE = 24
const BANDEAU_APRES = 6

interface Props {
  items: BoutiqueItem[]
  groupes: GroupeDef[]
  nom: string
  tuiles?: Tuile[]
  /** Entre les tuiles et la liste (bons plans du jour) */
  avant?: ReactNode
  /** Bandeau pleine largeur placé après la 6e fiche */
  bandeau?: ReactNode
  /** Sous la grille, dans la colonne de droite (tableau, critères, FAQ) */
  apres?: ReactNode
  /** Carte partenaire glissée dans la grille : 4e place puis toutes les 12 fiches */
  carte?: ReactNode
}
const avecCarte = (k: number) => k === 2 || (k > 2 && (k - 2) % 12 === 0)

export function BoutiqueListe({ items, groupes, nom, tuiles = [], avant, bandeau, apres, carte }: Props) {
  const [etat, setEtat] = useState<Etat>(VIDE)
  const [tri, setTri] = useState<Tri>('note')
  const [n, setN] = useState(PAGE)
  const tiroir = useRef<HTMLDialogElement>(null)
  const haut = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ouvrir = () => tiroir.current?.showModal()
    window.addEventListener(FILTRER_EVENT, ouvrir)
    return () => window.removeEventListener(FILTRER_EVENT, ouvrir)
  }, [])
  const marques: Choix[] = useMemo(() => {
    const m = new Map<string, number>()
    for (const i of items) m.set(i.recipe.brand, (m.get(i.recipe.brand) ?? 0) + 1)
    return [...m].sort((a, b) => b[1] - a[1]).map(([id, c]) => ({ id, label: displayBrand(id), n: c }))
  }, [items])
  const marchands: Choix[] = MARCHANDS.map((m) => ({ id: m, label: m, n: items.filter((i) => i.marchands?.includes(m)).length })).filter((c) => c.n)
  const groupesN: GroupeChoix[] = groupes.map((g) => ({ titre: g.titre, choix: g.choix.map((c) => ({ ...c, n: items.filter((i) => i.tags.includes(c.id)).length })) }))
  const liste = useMemo(() => filtrer(items, groupes, etat, tri), [items, groupes, etat, tri])
  const actifs = nbActifs(etat)
  const avecKg = items.some((i) => i.kg !== null)
  const avecPromo = items.some((i) => i.promo)
  const set = (e: Etat) => { setEtat(e); setN(PAGE) }
  const panneau = (id: string) => (
    <BoutiquePanneau id={id} etat={etat} set={set} groupes={groupesN} marques={marques} marchands={marchands} avecKg={avecKg} avecPromo={avecPromo} nNote={(s) => items.filter((i) => i.recipe.score >= s).length} />
  )
  const vus = liste.slice(0, n)
  const avecBandeau = (i: number) => bandeau && (i === Math.min(BANDEAU_APRES, vus.length) - 1)
  const carteOk = carte && !(etat.tags.includes('type-croquettes') && !etat.tags.includes('type-repas-frais'))

  return (
    <div className="flex flex-col gap-8">
      <BoutiqueTuiles tuiles={tuiles} etat={etat} onPick={(t) => { set(basculeTuile(t, etat)); haut.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} />
      {avant}
      <div ref={haut} className="scroll-mt-3 lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:items-start lg:gap-7">
        <aside aria-label="Filtres" className="sticky top-3 hidden max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-card border border-line bg-paper px-4 pb-4 [scrollbar-width:none] lg:block">
          <div className="flex items-baseline justify-between pt-4 pb-3">
            <span className="font-display text-xl font-black text-ink">Filtrer</span>
            {actifs ? <button type="button" onClick={() => set(VIDE)} className="whitespace-nowrap text-sm font-semibold text-orange-ink underline">Tout effacer</button> : null}
          </div>
          {panneau('col')}
        </aside>
        <div className="flex min-w-0 flex-col gap-3.5">
          <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-2.5 border-b border-line bg-cream px-4 py-2.5 lg:static lg:mx-0 lg:px-0 lg:pt-0">
            <span aria-live="polite" className="font-bold text-ink">{`${liste.length} ${nom}`}</span>
            <button type="button" onClick={() => tiroir.current?.showModal()} className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-control border border-ink bg-paper px-3 text-sm font-semibold text-ink lg:hidden">
              Filtrer{actifs ? <span className="rounded-pill bg-orange px-2 text-xs text-ink">{actifs}</span> : null}
            </button>
            <div className="hidden min-w-0 flex-1 flex-wrap gap-1.5 lg:flex">
              {pastilles(etat, groupes, displayBrand).map((p) => (
                <button key={p.label} type="button" onClick={() => set(p.sans)} className="whitespace-nowrap rounded-pill border border-line bg-cream-2 px-2.5 py-1 text-[13px] font-semibold text-ink">{`${p.label} ×`}</button>
              ))}
            </div>
            <label className="ml-auto">
              <span className="sr-only">Trier</span>
              <select value={tri} onChange={(e) => setTri(e.target.value as Tri)} className="min-h-10 rounded-control border border-line bg-paper px-2.5 text-sm text-ink">
                <option value="note">Mieux notées</option>
                {avecKg ? <option value="kilo">Moins chères au kilo</option> : null}
                {avecPromo ? <option value="promo">En promo d&apos;abord</option> : null}
              </select>
            </label>
          </div>
          <ol role="list" className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:gap-3.5 xl:grid-cols-3">
            {vus.map((i, k) => (
              <Fragment key={i.recipe.key}>
                <BoutiqueCarte recipe={i.recipe} remisePartenaire={i.remise} offre={i.offre} jour={i.jour} />
                {carteOk && avecCarte(k) ? carte : null}
                {avecBandeau(k) ? <li className="col-span-full">{bandeau}</li> : null}
              </Fragment>
            ))}
            {vus.length === 0 ? (
              <li className="col-span-full rounded-card border border-dashed border-line-2 bg-paper p-5 text-center text-ink-2">Aucune recette avec ces filtres. Retire un filtre pour en voir plus.</li>
            ) : null}
            {vus.length === 0 && bandeau ? <li className="col-span-full">{bandeau}</li> : null}
          </ol>
          {liste.length > n ? (
            <div className="mt-2 flex flex-col items-center gap-1.5">
              <button type="button" onClick={() => setN(n + PAGE)} className="min-h-11 whitespace-nowrap rounded-control border-2 border-ink bg-paper px-5 font-semibold text-ink">
                {`Voir ${Math.min(PAGE, liste.length - n)} ${nom} de plus`}
              </button>
              <small className="text-[13px] text-ink-3">{`${n} sur ${liste.length}`}</small>
            </div>
          ) : null}
          {apres ? <div className="mt-6 flex flex-col gap-10">{apres}</div> : null}
        </div>
      </div>
      <BoutiqueFeuille ref={tiroir} n={liste.length} nom={nom} onClear={() => set(VIDE)}>{panneau('tiroir')}</BoutiqueFeuille>
    </div>
  )
}
