'use client'

import { useActionState, useId } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { FormNotice, SubmitButton, TextField } from '../fields'

// @cdc V3 lot 3 — mon adresse pour ce chien : ville ou quartier, et une note pratique.
export function PlaceForm({ action, place, note }: { action: (p: FormState, f: FormData) => Promise<FormState>; place: string | null; note: string | null }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  return (
    <details className="group">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-[15px] font-semibold text-orange-ink underline underline-offset-2 [&::-webkit-details-marker]:hidden">
        {place ? 'Modifier mon adresse' : 'Ajouter mon adresse'}
      </summary>
      <form action={formAction} className="mt-2 flex flex-col gap-3">
        {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
        <TextField id={`${id}-p`} name="place" label="Ville ou quartier" placeholder="Lyon 3e" maxLength={60} defaultValue={place ?? ''} />
        <TextField id={`${id}-n`} name="placeNote" label="Note pratique (facultatif)" placeholder="Croquettes de réserve dans le placard de l'entrée" maxLength={120} defaultValue={note ?? ''} />
        <SubmitButton pendingLabel="Enregistrement…">Enregistrer</SubmitButton>
      </form>
    </details>
  )
}
