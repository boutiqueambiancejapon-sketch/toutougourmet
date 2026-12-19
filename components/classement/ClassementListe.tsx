'use client'

import { useMemo, useState } from 'react'
import type { Ligne, Tag } from './classement-data'
import { ClassementLigne } from './ClassementLigne'

// @cdc V3 classement — filtres et tri sur place, sans adresse indexable (maquette validée le 19/12/2026).
// Sans filtre, le top 3 est déjà au-dessus : le tableau part du rang 4. Avec un filtre ou le tri au prix, tout le top 20.

type Age = '' | 'chiot' | 'adulte' | 'senior'
const AGES: [Age, string][] = [['', 'Tous âges'], ['chiot', 'Chiot'], ['adulte', 'Adulte'], ['senior', 'Senior']]
const AUTRES: [Tag, string][] = [['petit', 'Petit chien'], ['grand', 'Grand chien'], ['sanscer', 'Sans céréales']]
const PIL = 'cursor-pointer whitespace-nowrap rounded-pill border border-line-2 bg-paper px-3 py-1.5 text-sm text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-cream'

export function ClassementListe({ lignes, seuil }: { lignes: Ligne[]; seuil: number | null }) {
  const [age, setAge] = useState<Age>('')
  const [tags, setTags] = useState<Tag[]>([])
  const [budget, setBudget] = useState(false)
  const [tri, setTri] = useState<'note' | 'kg'>('note')

  const utile = (t: Tag) => {
    const n = lignes.filter((l) => l.tags.includes(t)).length
    return n > 0 && n < lignes.length
  }
  const ages = AGES.filter(([a]) => a === '' || utile(a))
  const autres = AUTRES.filter(([t]) => utile(t))
  const actif = age !== '' || tags.length > 0 || budget || tri === 'kg'

  const visibles = useMemo(() => {
    const ok = lignes.filter((l) => (!age || l.tags.includes(age)) && tags.every((t) => l.tags.includes(t)) && (!budget || (seuil !== null && l.prixKg !== null && l.prixKg < seuil)))
    const tries = tri === 'kg' ? [...ok].sort((a, b) => (a.prixKg ?? 999) - (b.prixKg ?? 999)) : ok
    return actif ? tries : tries.filter((l) => l.rang > 3)
  }, [lignes, age, tags, budget, seuil, tri, actif])

  return (
    <>
      <div role="group" aria-label="Filtrer le classement" className="mt-3.5 mb-1.5 flex flex-wrap items-center gap-2">
        {ages.length > 1 ? ages.map(([a, label]) => (
          <button key={label} type="button" aria-pressed={age === a} onClick={() => setAge(a)} className={PIL}>{label}</button>
        )) : null}
        {ages.length > 1 && (autres.length || seuil) ? <span aria-hidden="true" className="mx-1 h-[22px] w-px bg-line" /> : null}
        {autres.map(([t, label]) => (
          <button key={t} type="button" aria-pressed={tags.includes(t)} onClick={() => setTags((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t]))} className={PIL}>{label}</button>
        ))}
        {seuil ? <button type="button" aria-pressed={budget} onClick={() => setBudget((b) => !b)} className={PIL}>{`Moins de ${seuil} €/kg`}</button> : null}
        <div className="ml-auto flex items-center gap-1.5 text-[13px] text-ink-3 max-[860px]:ml-0 max-[860px]:w-full">
          Trier par
          <button type="button" aria-pressed={tri === 'note'} onClick={() => setTri('note')} className={PIL}>Note</button>
          <button type="button" aria-pressed={tri === 'kg'} onClick={() => setTri('kg')} className={PIL}>Prix au kg</button>
        </div>
      </div>
      <table className="mt-3.5 w-full border-separate border-spacing-0 overflow-hidden rounded-[14px] border border-line bg-paper text-sm max-[860px]:block max-[860px]:border-0 max-[860px]:bg-transparent">
        <thead className="max-[860px]:hidden">
          <tr>
            {['#', '', 'Recette', 'Premier ingrédient', 'Prix au kg', 'Note', ''].map((h, i) => (
              <th key={i} scope="col" className="border-b border-line bg-cream-2 px-3 py-2.5 text-left text-xs font-semibold tracking-[.04em] text-ink-3 uppercase">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="max-[860px]:block">
          {visibles.map((l) => <ClassementLigne key={l.key} ligne={l} />)}
        </tbody>
      </table>
      {visibles.length === 0 ? <p className="m-0 p-4 text-center text-ink-3">Aucune recette de la liste ne passe ces filtres. Retire un filtre ou ouvre le classement par profil.</p> : null}
    </>
  )
}
