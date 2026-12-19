'use client'

import { useRef, useState } from 'react'
import { track } from '@/lib/analytics'

// @cdc V3 lot 2 — alerte prix par e-mail (règle de l'usine du 11/12/2026) : petite fenêtre par-dessus la page (feuille qui
// monte du bas sur iPhone), produit et prix du jour en tête, e-mail, seuil prérempli (prix du jour moins 5 % au kilo,
// maquette validée), réassurance. Rien n'est actif avant le clic dans l'e-mail de confirmation.

export interface AlertePrixProps {
  cible: 'fiche' | 'promos'
  source: string
  foodAnalysisId?: string
  produit?: string
  /** Prix au kilo le plus bas du jour */
  prixKg?: number | null
  magasin?: string | null
  label?: string
  className?: string
}

const eur = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const BTN = 'inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control px-5 font-semibold'

export function AlertePrix({ cible, source, foodAnalysisId, produit, prixKg = null, magasin = null, label = "M'alerter", className = '' }: AlertePrixProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const [etat, setEtat] = useState<'saisie' | 'envoi' | 'envoye'>('saisie')
  const [erreur, setErreur] = useState<string | null>(null)
  const defaut = prixKg ? eur(Math.floor(prixKg * 95) / 100) : ''

  function ouvrir() {
    ref.current?.showModal()
    track('Price Alert Open', { source, cible })
  }

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const seuil = Number(String(f.get('seuil') ?? '').replace(',', '.'))
    setEtat('envoi')
    setErreur(null)
    const r = await fetch('/api/alertes-prix', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: f.get('email'), cible, foodAnalysisId, seuilKg: cible === 'fiche' ? seuil : undefined, source }),
    })
      .then((x) => x.json() as Promise<{ ok: boolean; message?: string }>)
      .catch(() => ({ ok: false, message: 'Connexion impossible, réessaie dans un instant.' }))
    if (r.ok) {
      setEtat('envoye')
      track('Price Alert Request', { source, cible })
    } else {
      setEtat('saisie')
      setErreur(r.message ?? 'Une erreur est survenue.')
    }
  }

  return (
    <>
      <button type="button" onClick={ouvrir} data-cta={`alerte-prix-${source}`} className={`${BTN} border border-line-2 bg-paper text-ink ${className}`}>
        {label}
      </button>
      <dialog ref={ref} aria-labelledby={`alerte-${source}`} className="feuille" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div className="flex flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 id={`alerte-${source}`} className="m-0 font-display text-xl font-black text-ink">
              {cible === 'promos' ? 'Être prévenu des promos' : 'Alerte prix'}
            </h2>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Fermer" className="min-h-11 min-w-11 rounded-control text-2xl leading-none text-ink-2">
              ×
            </button>
          </div>
          {cible === 'fiche' && produit ? (
            <p className="m-0 text-[15px] leading-relaxed text-ink-2">
              <span className="font-semibold text-ink">{produit}</span>
              {prixKg ? ` : ${eur(prixKg)} € le kilo aujourd'hui${magasin ? ` chez ${magasin}` : ''}.` : '.'}
            </p>
          ) : (
            <p className="m-0 text-[15px] leading-relaxed text-ink-2">Un e-mail quand une croquette bien notée passe en promotion chez Maxi Zoo, une fois par semaine au plus.</p>
          )}
          {etat === 'envoye' ? (
            <p role="status" className="m-0 rounded-box bg-green-bg p-3 text-[15px] leading-relaxed text-green-ink">
              C&apos;est noté. Ouvre l&apos;e-mail qu&apos;on vient d&apos;envoyer et confirme l&apos;alerte : sans ce clic, rien ne part.
            </p>
          ) : (
            <form onSubmit={envoyer} className="flex flex-col gap-3">
              <label className="flex flex-col gap-1 text-sm font-semibold text-ink">
                Ton e-mail
                <input name="email" type="email" required autoComplete="email" inputMode="email" className="min-h-12 rounded-control border border-line-2 bg-paper px-3 text-base font-normal" />
              </label>
              {cible === 'fiche' ? (
                <label className="flex flex-col gap-1 text-sm font-semibold text-ink">
                  Prévenez-moi sous (€ le kilo)
                  <input name="seuil" required inputMode="decimal" defaultValue={defaut} pattern="[0-9]+([,.][0-9]{1,2})?" className="min-h-12 rounded-control border border-line-2 bg-paper px-3 text-base font-normal" />
                </label>
              ) : null}
              {erreur ? <p role="alert" className="m-0 text-sm text-rose-ink">{erreur}</p> : null}
              <button type="submit" disabled={etat === 'envoi'} className={`${BTN} bg-orange text-ink disabled:opacity-60`}>
                {etat === 'envoi' ? 'Envoi…' : 'Me prévenir'}
              </button>
              <p className="m-0 text-xs leading-relaxed text-ink-2">Double confirmation, arrêt en un clic, adresse utilisée pour rien d&apos;autre.</p>
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}
