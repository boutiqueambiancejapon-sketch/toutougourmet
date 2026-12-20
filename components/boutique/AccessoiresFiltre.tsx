'use client'

import { useState, type ReactNode } from 'react'

// @cdc boutique — accueil des accessoires : tous les modèles sur une page, les tuiles de rayon filtrent sur place
// (propriétaire, 20/12/2026 : « quand on clique on ne voit pas tous les produits, on arrive sur une page filtre »).
// Les cartes portent data-rayon ; sans JavaScript, tout reste affiché.

export interface RayonTuile { slug: string; label: string; n: number }

const FONDS = ['bg-amber-bg', 'bg-green-bg', 'bg-blue-bg', 'bg-rose-bg']

export function AccessoiresFiltre({ rayons, total, children }: { rayons: RayonTuile[]; total: number; children: ReactNode }) {
  const [actif, setActif] = useState<string | null>(null)
  const tuiles = [{ slug: null, label: 'Tous les accessoires', n: total }, ...rayons]
  return (
    <div className="flex flex-col gap-5" data-acc-filtre={actif ?? 'tous'}>
      {actif ? <style>{`[data-acc-filtre="${actif}"] [data-rayon]:not([data-rayon="${actif}"]){display:none}`}</style> : null}
      <ul role="list" className="m-0 grid list-none grid-cols-2 items-stretch gap-2.5 p-0 md:grid-cols-3 lg:grid-cols-5">
        {tuiles.map((t, i) => {
          const on = actif === t.slug
          return (
            <li key={t.slug ?? 'tous'} className="flex">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActif(t.slug)}
                className={`flex w-full flex-col items-start justify-start gap-0.5 rounded-card border px-4 py-3.5 text-left text-ink ${on ? 'border-ink bg-paper' : `border-transparent ${t.slug ? FONDS[i % 4] : 'bg-cream-2'}`}`}
              >
                <span className="text-[16px] font-bold leading-tight">{t.label}</span>
                <span className="text-[14px] text-ink-3">{`${t.n} modèle${t.n > 1 ? 's' : ''}`}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {children}
    </div>
  )
}
