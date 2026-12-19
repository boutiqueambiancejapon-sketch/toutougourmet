'use client'

import { useActionState, useId, useState } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { FormNotice, SubmitButton, TextField } from '../fields'

// @cdc V3 lot 5 — formulaires des copains : créer un lien d'invitation, accepter une invitation.

type Action = (p: FormState, f: FormData) => Promise<FormState>
const selectCls = 'h-12 w-full min-w-0 appearance-none rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'

export function InviteFriendForm({ action }: { action: Action }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  return (
    <form action={formAction} aria-label="Inviter un copain" className="flex flex-col gap-3 sm:flex-row sm:items-end">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <div className="min-w-0 flex-1">
        <TextField id={`${id}-n`} name="name" label="Prénom du copain (facultatif)" placeholder="Ricotta" maxLength={30} />
      </div>
      <SubmitButton pendingLabel="Création du lien…">Créer son lien</SubmitButton>
    </form>
  )
}

export function JoinFriendForm({ action, dogs }: { action: Action; dogs: { id: string; name: string }[] }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const [choice, setChoice] = useState(dogs[0]?.id ?? 'nouveau')
  return (
    <form action={formAction} aria-label="Accepter l'invitation" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      {dogs.length ? (
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${id}-d`} className="text-sm font-semibold text-ink">
            Quel est ton chien ?
          </label>
          <select id={`${id}-d`} name="dogId" value={choice} onChange={(e) => setChoice(e.target.value)} className={selectCls}>
            {dogs.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
            <option value="nouveau">Un autre chien</option>
          </select>
        </div>
      ) : null}
      {choice === 'nouveau' ? <TextField id={`${id}-n`} name="name" label="Prénom de ton chien" placeholder="Pistache" maxLength={30} required error={state.errors?.name} /> : null}
      <SubmitButton pendingLabel="Un instant…">Accepter l&apos;invitation</SubmitButton>
    </form>
  )
}
