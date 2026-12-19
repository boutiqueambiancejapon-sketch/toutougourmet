'use client'

import { LETTRES, RACES_NOMS, SEXES, STYLES, type Sexe, type Style } from '@/lib/outils/noms'

// @cdc V3 lot 4 — filtres du générateur de noms (maquette public.html#noms) : sexe, style, race, lettre du LOF au choix.

export interface Filtres { sexe: Sexe | 't'; style: Style | 'tous'; race: string; lof: boolean; lettre: string | null }

const LB = 'w-16 shrink-0 text-[12.5px] font-bold uppercase tracking-[.05em] text-ink-3'
const CHIP = 'inline-flex min-h-10 items-center whitespace-nowrap rounded-pill border px-3.5 text-sm font-semibold'
const chip = (on: boolean) => `${CHIP} ${on ? 'border-ink bg-ink text-paper' : 'border-line bg-paper text-ink hover:border-ink'}`

export function NomsFiltres({ f, set }: { f: Filtres; set: (f: Filtres) => void }) {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-line bg-paper p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <span className={LB}>Sexe</span>
        <div role="group" aria-label="Sexe" className="inline-flex rounded-control bg-cream-2 p-1">
          {SEXES.map((s) => (
            <button key={s.id} type="button" aria-pressed={f.sexe === s.id} onClick={() => set({ ...f, sexe: s.id })} className={`min-h-9 whitespace-nowrap rounded-[8px] px-3.5 text-sm font-semibold text-ink ${f.sexe === s.id ? 'bg-paper shadow-[0_1px_3px_rgb(0_0_0/0.12)]' : ''}`}>{s.label}</button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-start gap-3">
        <span className={`${LB} pt-2.5`}>Style</span>
        <div role="group" aria-label="Style" className="flex min-w-0 flex-1 flex-wrap gap-2">
          <button type="button" aria-pressed={f.style === 'tous'} onClick={() => set({ ...f, style: 'tous' })} className={chip(f.style === 'tous')}>Tous</button>
          {STYLES.map((s) => <button key={s.id} type="button" aria-pressed={f.style === s.id} onClick={() => set({ ...f, style: s.id, race: '' })} className={chip(f.style === s.id)}>{s.label}</button>)}
        </div>
      </div>
      <label className="flex flex-wrap items-center gap-3">
        <span className={LB}>Race</span>
        <select value={f.race} onChange={(e) => set({ ...f, race: e.target.value, style: 'tous' })} className="min-h-11 rounded-control border border-line-2 bg-paper px-3 text-[15px] text-ink">
          <option value="">Toutes les races</option>
          {RACES_NOMS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
      </label>
      <div className="flex flex-col gap-2">
        <label className="flex min-h-10 cursor-pointer items-center gap-2.5 whitespace-nowrap font-semibold text-ink">
          <input type="checkbox" checked={f.lof} onChange={() => set({ ...f, lof: !f.lof, lettre: f.lof ? null : f.lettre })} className="size-5 shrink-0 accent-[var(--orange)]" />
          Chien LOF : choisir sa lettre
        </label>
        {f.lof ? (
          <div className="flex flex-col gap-2">
            <p className="m-0 text-sm text-ink-2">Choisis la lettre donnée par ton éleveur ou notée sur le certificat de naissance.</p>
            <div role="group" aria-label="Lettre" className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5">
              {LETTRES.map((l) => (
                <button key={l} type="button" aria-pressed={f.lettre === l} onClick={() => set({ ...f, lettre: f.lettre === l ? null : l })} className={`grid h-10 place-items-center rounded-[8px] border font-display text-base font-black ${f.lettre === l ? 'border-ink bg-ink text-paper' : 'border-line bg-paper text-ink hover:border-ink'}`}>{l}</button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
