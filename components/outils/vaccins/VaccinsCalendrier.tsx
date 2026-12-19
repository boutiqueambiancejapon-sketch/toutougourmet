'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CARNET_PATH } from '@/components/rail/rail-links'
import { calendrier } from '@/lib/outils/vaccins'

// @cdc V3 lot 4 — outil « calendrier des vaccins » : marche sans compte. Sans date, la liste montre les repères en
// semaines (texte lisible sans JS) ; avec la date de naissance, les dates du chien et le prochain rendez-vous.

const JOUR = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', timeZone: 'UTC' })
const MOIS = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: '2-digit', timeZone: 'UTC' })

function lireDate(v: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v)
  if (!m) return null
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))
  return Number.isNaN(d.getTime()) ? null : d
}

export function VaccinsCalendrier() {
  const [valeur, setValeur] = useState('')
  const naissance = lireDate(valeur)
  const now = new Date()
  const aujourdhui = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
  const rdv = calendrier(naissance, aujourdhui)
  const prochain = naissance ? rdv.find((r) => r.date && r.date >= aujourdhui)?.id : undefined
  return (
    <div className="flex flex-col gap-4 rounded-card border border-line bg-paper p-4 md:p-5">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold text-ink">Date de naissance</span>
        <input type="date" value={valeur} onChange={(e) => setValeur(e.target.value)} className="min-h-12 w-full max-w-[16rem] rounded-control border-2 border-ink bg-paper px-3 text-base text-ink" />
      </label>
      <ol role="list" className="m-0 flex list-none flex-col divide-y divide-line border-y border-line p-0">
        {rdv.map((r) => {
          const passe = Boolean(r.date && r.date < aujourdhui)
          const on = r.id === prochain
          return (
            <li key={r.id} className={`flex items-center gap-3.5 py-3 ${passe ? 'opacity-55' : ''}`}>
              <span className={`grid w-16 shrink-0 place-items-center rounded-box px-1 py-1.5 text-center ${on ? 'bg-orange text-ink' : 'bg-cream-2 text-ink'}`}>
                {r.date ? (
                  <>
                    <b className="font-display text-xl font-black leading-none">{JOUR.format(r.date)}</b>
                    <span className="whitespace-nowrap text-xs font-semibold">{MOIS.format(r.date)}</span>
                  </>
                ) : <span className="text-xs font-bold leading-tight">{r.repere}</span>}
              </span>
              <span className="min-w-0 flex-1">
                <b className="block text-ink">{r.titre}</b>
                <span className="text-sm text-ink-2">{r.detail}</span>
              </span>
              {on ? <span className="shrink-0 whitespace-nowrap rounded-pill bg-amber px-2.5 py-0.5 text-xs font-bold text-amber-ink">Prochain</span> : null}
              {passe ? <span className="shrink-0 whitespace-nowrap text-xs text-ink-3">Passé</span> : null}
            </li>
          )
        })}
      </ol>
      <p className="m-0 text-sm text-ink-2">Dates indicatives, à confirmer avec ton vétérinaire : le protocole dépend du vaccin et de ton chien.</p>
      <div className="flex flex-col gap-3 rounded-box bg-green-bg p-4 md:flex-row md:items-center">
        <p className="m-0 flex-1 text-[15px] text-ink"><b className="block">Recevoir les rappels par e-mail</b><span className="text-ink-2">Les rappels arrivent bientôt dans le carnet de santé gratuit de ton chien. Crée son profil pour les recevoir dès l&apos;ouverture.</span></p>
        <Link href={CARNET_PATH} data-cta="vaccins-rappels" className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control bg-green-ink px-5 font-semibold !text-paper !no-underline hover:!underline">Recevoir les rappels</Link>
      </div>
    </div>
  )
}
