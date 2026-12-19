'use client'

import { useActionState, useId, useState } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { INVITE_ROLES, ROLE, type InviteRole } from '@/lib/compte/famille'
import { FieldError, FormNotice, SubmitButton, TextField } from '../fields'

// @cdc V3 lot 3 — invitation d'un maître : prénom, rôle, dates de garde pour un dog sitter. Le lien
// créé s'envoie ensuite par WhatsApp ou par e-mail ; il ouvre le carnet sans mot de passe.

const selectCls =
  'h-12 w-full min-w-0 appearance-none rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'

export function InviteForm({ action, today }: { action: (p: FormState, f: FormData) => Promise<FormState>; today: string }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const [role, setRole] = useState<InviteRole>('famille')
  const err = state.errors ?? {}
  return (
    <form action={formAction} aria-label="Inviter quelqu'un" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <div className="grid grid-cols-2 gap-3">
        <TextField id={`${id}-n`} name="name" label="Prénom" placeholder="Josette" maxLength={40} required error={err.name} />
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${id}-r`} className="text-sm font-semibold text-ink">
            Rôle
          </label>
          <select id={`${id}-r`} name="role" value={role} onChange={(e) => setRole(e.target.value as InviteRole)} className={selectCls}>
            {INVITE_ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE[r].label}
              </option>
            ))}
          </select>
          <FieldError id={`${id}-r-err`} message={err.role} />
        </div>
      </div>
      {role === 'dogsitter' ? (
        <div className="grid grid-cols-2 gap-3">
          <TextField id={`${id}-s`} name="startsOn" label="Début de la garde" type="date" min={today} defaultValue={today} required error={err.startsOn} />
          <TextField id={`${id}-e`} name="endsOn" label="Fin de la garde" type="date" min={today} required error={err.endsOn} />
        </div>
      ) : null}
      <p className="m-0 text-sm text-ink-2">{`Droits : ${ROLE[role].rights.join(', ').toLowerCase()}.`}</p>
      <SubmitButton pendingLabel="Création du lien…">Créer le lien</SubmitButton>
    </form>
  )
}
