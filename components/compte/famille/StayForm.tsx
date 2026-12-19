'use client'

import { useActionState, useId } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { FieldError, FormNotice, SubmitButton, TextField } from '../fields'

// @cdc V3 lot 3 — dire chez qui sera le chien du … au … (remplace ce qui était prévu ces jours-là).

const selectCls =
  'h-12 w-full min-w-0 appearance-none rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'

interface Props {
  action: (p: FormState, f: FormData) => Promise<FormState>
  dogName: string
  people: { id: string; name: string }[]
  today: string
}

export function StayForm({ action, dogName, people, today }: Props) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const err = state.errors ?? {}
  return (
    <details className="group">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-[15px] font-semibold text-orange-ink underline underline-offset-2 [&::-webkit-details-marker]:hidden">
        Changer la semaine
      </summary>
      <form action={formAction} className="mt-2 flex flex-col gap-3">
        {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${id}-m`} className="text-sm font-semibold text-ink">
            {`${dogName} sera chez`}
          </label>
          <select id={`${id}-m`} name="memberId" className={selectCls}>
            {people.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <FieldError id={`${id}-m-err`} message={err.memberId} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <TextField id={`${id}-f`} name="from" label="Du" type="date" defaultValue={today} required error={err.from} />
          <TextField id={`${id}-t`} name="to" label="Au" type="date" defaultValue={today} required error={err.to} />
        </div>
        <SubmitButton pendingLabel="Enregistrement…">Enregistrer</SubmitButton>
      </form>
    </details>
  )
}
