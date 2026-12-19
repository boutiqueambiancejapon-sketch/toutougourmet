'use client'

import Link from 'next/link'
import type { Etat } from '@/lib/boutique/filtre'

// @cdc boutique — tuiles « Pour quel chien ? » de la page rayon (maquette scanner-boutique.html#boutique) : un clic filtre
// la liste sans changer de page. Le lien vers la page fille reste dans le HTML (maillage, ouverture dans un onglet).

export interface Tuile { slug: string; label: string; n: number; href: string; tag?: string; budget?: number }

const FONDS = ['bg-amber-bg', 'bg-green-bg', 'bg-blue-bg', 'bg-rose-bg']

export const tuileActive = (t: Tuile, e: Etat): boolean => (t.tag ? e.tags.includes(t.tag) : t.budget !== undefined && e.budget === t.budget)

export function basculeTuile(t: Tuile, e: Etat): Etat {
  if (t.tag) return { ...e, tags: e.tags.includes(t.tag) ? e.tags.filter((x) => x !== t.tag) : [...e.tags, t.tag] }
  return { ...e, budget: e.budget === t.budget ? null : (t.budget ?? null) }
}

export function BoutiqueTuiles({ tuiles, etat, onPick }: { tuiles: Tuile[]; etat: Etat; onPick: (t: Tuile) => void }) {
  if (!tuiles.length) return null
  return (
    <section aria-labelledby="profils">
      <h2 id="profils" className="m-0 mb-3 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight tracking-tight text-ink">Pour quel chien ?</h2>
      <ul role="list" className="-mx-4 m-0 flex list-none gap-2.5 overflow-x-auto p-0 px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:px-0 xl:grid-cols-7">
        {tuiles.map((t, i) => {
          const on = tuileActive(t, etat)
          return (
            <li key={t.slug} className="shrink-0">
              <Link
                href={t.href}
                aria-pressed={on}
                onClick={(ev) => {
                  if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return
                  ev.preventDefault()
                  onPick(t)
                }}
                className={`flex h-full min-w-[8.25rem] flex-col gap-0.5 rounded-card border px-3.5 py-3 !text-ink !no-underline transition-colors hover:border-ink ${on ? 'border-ink' : 'border-transparent'} ${FONDS[i % 4]}`}
              >
                <span className="whitespace-nowrap text-[15.5px] font-semibold">{t.label}</span>
                <span className="text-[13px] text-ink-3">{`${t.n} recettes`}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
