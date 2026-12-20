'use client'

import { useState } from 'react'
import { track } from '@/lib/analytics'

// @cdc compte — interrupteur « Alerte prix » d'un aliment gardé : un geste, sans ressaisir son e-mail.

const MESSAGES: Record<string, string> = {
  'sans-prix': 'Pas de prix relevé pour ce produit : alerte impossible pour le moment.',
  'non-verifie': 'Confirme d’abord ton adresse e-mail (lien reçu à l’inscription).',
}

export function AlerteSwitch({ slug, actif, nom }: { slug: string; actif: boolean; nom: string }) {
  const [on, setOn] = useState(actif)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  async function bascule() {
    const next = !on
    setBusy(true)
    setMsg(null)
    const r = await fetch('/api/compte/aliments/alerte', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, on: next }) }).catch(() => null)
    const j = (await r?.json().catch(() => null)) as { ok?: boolean; raison?: string } | null
    setBusy(false)
    if (j?.ok) {
      setOn(next)
      track('Price Alert Request', { place: 'compte-aliments', on: next })
      setMsg(next ? 'On te prévient par e-mail dès que son prix au kilo baisse.' : null)
    } else setMsg(MESSAGES[j?.raison ?? ''] ?? 'Ça n’a pas marché, réessaie dans un instant.')
  }
  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`Alerte prix pour ${nom}`}
        disabled={busy}
        onClick={bascule}
        className="inline-flex min-h-11 items-center gap-2 self-start whitespace-nowrap text-[14.5px] font-semibold text-ink"
      >
        <span aria-hidden className={`relative block h-6 w-10 shrink-0 rounded-pill transition-colors ${on ? 'bg-green-strong' : 'bg-line'}`}>
          <span className={`absolute left-0 top-0.5 size-5 rounded-full bg-paper shadow transition-transform ${on ? 'translate-x-[1.125rem]' : 'translate-x-0.5'}`} />
        </span>
        Alerte prix
      </button>
      {msg ? <p className="m-0 text-sm text-ink-2" role="status">{msg}</p> : null}
    </div>
  )
}
