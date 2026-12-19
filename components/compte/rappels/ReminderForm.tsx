'use client'

import { useActionState, useId, useState } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { FieldError, FormNotice, SubmitButton, TextField } from '../fields'
import { KIND_LABEL, REMINDER_KINDS, REPEAT_CHOICES } from '@/lib/compte/rappels'

// @cdc V3 lot 3 — saisie d'un rappel par le maître : type, date, fréquence choisie par lui.
// Aucune fréquence n'est proposée par défaut selon le soin : la date et le rythme viennent du
// carnet de santé ou du vétérinaire.

const selectCls =
  'h-12 w-full min-w-0 appearance-none rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'

export function ReminderForm({ action, today }: { action: (prev: FormState, form: FormData) => Promise<FormState>; today: string }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const [kind, setKind] = useState('antiparasitaire')
  const err = state.errors ?? {}
  return (
    <form action={formAction} aria-label="Ajouter un rappel" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor={`${id}-k`} className="text-sm font-semibold text-ink">
          Soin
        </label>
        <select id={`${id}-k`} name="kind" value={kind} onChange={(e) => setKind(e.target.value)} className={selectCls}>
          {REMINDER_KINDS.map((k) => (
            <option key={k} value={k}>
              {KIND_LABEL[k]}
            </option>
          ))}
        </select>
        <FieldError id={`${id}-k-err`} message={err.kind} />
      </div>
      <TextField
        id={`${id}-l`}
        name="label"
        label={kind === 'autre' ? 'Nom du rappel' : 'Précision (facultatif)'}
        placeholder={kind === 'vaccin' ? 'Rage, CHPL…' : kind === 'antiparasitaire' ? 'Pipette, collier, comprimé…' : ''}
        maxLength={60}
        required={kind === 'autre'}
        error={err.label}
      />
      <div className="grid grid-cols-2 gap-3">
        <TextField id={`${id}-d`} name="dueOn" label="Date" type="date" defaultValue={today} min="2000-01-01" required error={err.dueOn} />
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${id}-r`} className="text-sm font-semibold text-ink">
            Revient
          </label>
          <select id={`${id}-r`} name="everyMonths" defaultValue="" className={selectCls}>
            {REPEAT_CHOICES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <TextField id={`${id}-n`} name="note" label="Note (facultatif)" placeholder="Nom du produit, clinique…" maxLength={120} />
      <label className="flex min-h-11 items-center gap-3 text-base text-ink">
        <input type="checkbox" name="email" defaultChecked className="size-5 accent-[var(--color-ink)]" />
        Me prévenir par e-mail la veille
      </label>
      <SubmitButton pendingLabel="Enregistrement…">Ajouter le rappel</SubmitButton>
    </form>
  )
}
