'use client'

import { useState } from 'react'
import { BUDGETS, NOTES, type Etat } from '@/lib/boutique/filtre'

// @cdc boutique — contenu des filtres, partagé par la colonne de gauche (ordinateur) et le tiroir du bas (téléphone) :
// promo, âge, taille, besoin, note, budget au kilo, marque (6 d'abord), marchand. Un groupe vide ne s'affiche pas.

export interface Choix { id: string; label: string; n: number }
export interface GroupeChoix { titre: string; choix: Choix[] }
export type { Etat }

const CASE = 'size-[18px] shrink-0 accent-[var(--orange)]'
const LEGENDE = 'mb-1.5 text-[12.5px] font-bold uppercase tracking-[.05em] text-ink-3'
const LIGNE = 'flex min-h-9 cursor-pointer items-center gap-2.5 text-[15px] text-ink'
const MARQUES_VISIBLES = 6

function Groupe({ titre, choix, actifs, onToggle, max }: { titre: string; choix: Choix[]; actifs: string[]; onToggle: (id: string) => void; max?: number }) {
  const [tout, setTout] = useState(false)
  if (!choix.length) return null
  const vus = max && !tout ? choix.slice(0, max) : choix
  return (
    <fieldset className="m-0 flex flex-col border-0 p-0">
      <legend className={LEGENDE}>{titre}</legend>
      {vus.map((c) => (
        <label key={c.id} className={LIGNE}>
          <input type="checkbox" checked={actifs.includes(c.id)} onChange={() => onToggle(c.id)} className={CASE} />
          <span className="grow">{c.label}</span>
          <span className="text-[13px] text-ink-3">{c.n}</span>
        </label>
      ))}
      {vus.length < choix.length ? (
        <button type="button" onClick={() => setTout(true)} className="self-start whitespace-nowrap py-1 text-sm font-bold text-orange-ink">{`Voir les ${choix.length} marques`}</button>
      ) : null}
    </fieldset>
  )
}

interface RadiosProps { titre: string; nom: string; valeurs: (number | null)[]; actif: number | null; label: (v: number | null) => string; n?: (v: number) => number; onPick: (v: number | null) => void }

function Radios({ titre, nom, valeurs, actif, label, n, onPick }: RadiosProps) {
  return (
    <fieldset className="m-0 flex flex-col border-0 p-0">
      <legend className={LEGENDE}>{titre}</legend>
      {valeurs.map((v) => (
        <label key={v ?? 'tout'} className={LIGNE}>
          <input type="radio" name={nom} checked={actif === v} onChange={() => onPick(v)} className={CASE} />
          <span className="grow">{label(v)}</span>
          {v !== null && n ? <span className="text-[13px] text-ink-3">{n(v)}</span> : null}
        </label>
      ))}
    </fieldset>
  )
}

export interface PanneauProps {
  etat: Etat
  set: (e: Etat) => void
  groupes: GroupeChoix[]
  marques: Choix[]
  marchands: Choix[]
  avecKg: boolean
  avecPromo: boolean
  /** Nombre de produits notés au moins `note` */
  nNote: (note: number) => number
  /** Préfixe des noms de groupes radio (colonne et tiroir coexistent dans la page) */
  id: string
}

export function BoutiquePanneau({ etat, set, groupes, marques, marchands, avecKg, avecPromo, nNote, id }: PanneauProps) {
  const bascule = (liste: string[], x: string) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x])
  return (
    <div className="flex flex-col gap-4">
      {avecPromo ? (
        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-box bg-amber-bg px-3 text-[15px] font-bold whitespace-nowrap text-ink">
          En promo aujourd&apos;hui
          <input type="checkbox" checked={etat.promo} onChange={() => set({ ...etat, promo: !etat.promo })} className={CASE} />
        </label>
      ) : null}
      {groupes.map((g) => <Groupe key={g.titre} titre={g.titre} choix={g.choix.filter((c) => c.n)} actifs={etat.tags} onToggle={(x) => set({ ...etat, tags: bascule(etat.tags, x) })} />)}
      <Radios titre="Note" nom={`${id}-note`} valeurs={[null, ...NOTES]} actif={etat.note} label={(v) => (v === null ? 'Toutes les notes' : `${v} et plus`)} n={nNote} onPick={(v) => set({ ...etat, note: v })} />
      {avecKg ? <Radios titre="Budget au kilo" nom={`${id}-kg`} valeurs={[null, ...BUDGETS]} actif={etat.budget} label={(v) => (v === null ? 'Tous les prix' : `Moins de ${v} €/kg`)} onPick={(v) => set({ ...etat, budget: v })} /> : null}
      <Groupe titre="Marque" choix={marques} actifs={etat.marques} onToggle={(x) => set({ ...etat, marques: bascule(etat.marques, x) })} max={MARQUES_VISIBLES} />
      {marchands.length > 1 ? <Groupe titre="Marchand" choix={marchands} actifs={etat.marchands} onToggle={(x) => set({ ...etat, marchands: bascule(etat.marchands, x) })} /> : null}
    </div>
  )
}
