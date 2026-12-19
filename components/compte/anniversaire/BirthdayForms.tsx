'use client'

import { useActionState, useId } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { FieldError, FormNotice, SubmitButton, TextField } from '../fields'

// @cdc V3 lot 5 — formulaires de l'anniversaire : lieu et heure de la fête (maître), mot du livre
// d'or (copain, sans compte, avec un champ piège caché aux humains).

type Action = (p: FormState, f: FormData) => Promise<FormState>

export function PartyForm({ action, party }: { action: Action; party: string | null }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  return (
    <form action={formAction} aria-label="La fête" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <TextField id={`${id}-p`} name="party" label="Où et à quelle heure ? (facultatif)" defaultValue={party ?? ''} placeholder="goûter au parc, 16 h" maxLength={80} />
      <SubmitButton pendingLabel="Enregistrement…">Enregistrer</SubmitButton>
    </form>
  )
}

export function GuestbookForm({ action, dogName }: { action: Action; dogName: string }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const err = state.errors ?? {}
  return (
    <form action={formAction} aria-label="Écrire un mot" className="flex flex-col gap-3 rounded-card border border-line bg-paper p-4">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <div className="grid grid-cols-2 gap-3">
        <TextField id={`${id}-d`} name="fromDog" label="Ton chien" placeholder="Oslo" maxLength={30} required error={err.fromDog} />
        <TextField id={`${id}-o`} name="fromOwner" label="Ton prénom" placeholder="Inès" maxLength={30} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-b`} className="text-sm font-semibold text-ink">
          {`Ton mot pour ${dogName}`}
        </label>
        <textarea
          id={`${id}-b`}
          name="body"
          rows={3}
          maxLength={280}
          required
          aria-describedby={err.body ? `${id}-b-err` : undefined}
          className="w-full min-w-0 rounded-control border-2 border-ink bg-paper p-3 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber"
        />
        <FieldError id={`${id}-b-err`} message={err.body} />
      </div>
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${id}-s`}>Ne pas remplir</label>
        <input id={`${id}-s`} name="site" tabIndex={-1} autoComplete="off" />
      </div>
      <SubmitButton pendingLabel="Envoi…">Signer son livre d&apos;or</SubmitButton>
    </form>
  )
}
