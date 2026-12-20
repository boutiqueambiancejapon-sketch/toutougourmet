'use client'

import { useEffect, useState, useTransition } from 'react'
import { optinOui, optinPlusTard } from '@/app/(fr)/compte/optin-actions'
import { track } from '@/lib/analytics'

// @cdc lettre — carte d'une ligne « Recevoir le guide du mois… ? » : Oui (plein) inscrit en un clic, Plus tard (discret) la cache 7 jours.

export function OptinCard({ place }: { place: string }) {
  const [etat, setEtat] = useState<'question' | 'oui' | 'cache' | 'erreur'>('question')
  const [pending, start] = useTransition()
  useEffect(() => track('Optin View', { place }), [place])
  if (etat === 'cache') return null
  if (etat === 'oui')
    return (
      <p role="status" className="m-0 rounded-card bg-green-bg px-4 py-3 text-[15px] font-semibold text-green-ink">
        C’est noté : le guide du mois arrive dans ta boîte mail.
      </p>
    )
  return (
    <section aria-label="Recevoir le guide du mois" className="flex flex-col gap-3 rounded-card bg-amber-bg px-4 py-3 sm:flex-row sm:items-center">
      <p className="m-0 min-w-0 flex-1 text-[15px] font-semibold leading-snug text-ink">
        Recevoir le guide du mois et les bons plans de nos partenaires ?
        {etat === 'erreur' ? <span className="block text-sm font-normal text-ink-2">Ça n’a pas marché, réessaie dans un instant.</span> : null}
      </p>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={() => start(async () => { const r = await optinOui(); if (r === 'ok') { track('Optin Yes', { place }); setEtat('oui') } else setEtat('erreur') })}
          className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-control bg-ink px-5 text-[15px] font-bold text-cream"
        >
          Oui
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => start(async () => { await optinPlusTard(); track('Optin Later', { place }); setEtat('cache') })}
          className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-control px-3 text-[15px] font-semibold text-ink-2 underline underline-offset-2"
        >
          Plus tard
        </button>
      </div>
    </section>
  )
}
