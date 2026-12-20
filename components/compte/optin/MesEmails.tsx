'use client'

import { useState, useTransition } from 'react'
import { couperLettre, optinOui } from '@/app/(fr)/compte/optin-actions'

// @cdc lettre — réglage « Mes e-mails » : recevoir ou couper la lettre, sans toucher au compte ni aux rappels de soins.

export function MesEmails({ inscrit }: { inscrit: boolean }) {
  const [on, setOn] = useState(inscrit)
  const [msg, setMsg] = useState<string | null>(null)
  const [pending, start] = useTransition()
  const bascule = () =>
    start(async () => {
      const r = on ? await couperLettre() : await optinOui()
      if (r === 'ok') {
        setOn(!on)
        setMsg(on ? 'C’est fait : tu ne reçois plus la lettre. Les rappels de soins de ton chien continuent.' : 'C’est noté : le guide du mois arrive dans ta boîte mail.')
      } else setMsg('Ça n’a pas marché, réessaie dans un instant.')
    })
  return (
    <div className="flex flex-col gap-3">
      <p className="m-0 text-base leading-relaxed text-ink-2">
        {on ? 'Tu reçois la lettre : le guide du mois, nos conseils et les bons plans de nos partenaires.' : 'Tu ne reçois pas la lettre. Les e-mails liés à ton compte (rappels de soins) continuent.'}
      </p>
      <button type="button" onClick={bascule} disabled={pending} className="inline-flex min-h-11 self-start items-center justify-center whitespace-nowrap rounded-control border-2 border-ink px-4 text-[15px] font-semibold text-ink">
        {on ? 'Ne plus recevoir la lettre' : 'Recevoir la lettre'}
      </button>
      {msg ? <p role="status" className="m-0 text-sm text-ink-2">{msg}</p> : null}
    </div>
  )
}
