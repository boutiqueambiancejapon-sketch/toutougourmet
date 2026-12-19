'use client'

import { useActionState, useId, useState } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { KIND_CHOICES, SLOT_LABEL, type LogKind, type MealSlot } from '@/lib/compte/carnet'
import { FieldError, FormNotice, SubmitButton, TextField } from '../fields'

// @cdc V3 lot 3 — saisie d'un geste du carnet : repas (créneau et grammes), friandise, promenade
// (durée), soin fait. Le créneau proposé est le premier repas pas encore donné.

const selectCls =
  'h-12 w-full min-w-0 appearance-none rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'

interface Props {
  action: (prev: FormState, form: FormData) => Promise<FormState>
  slots: MealSlot[]
  nextSlot: MealSlot | null
  perMeal: number | null
}

export function LogForm({ action, slots, nextSlot, perMeal }: Props) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const [kind, setKind] = useState<LogKind>('repas')
  const err = state.errors ?? {}
  return (
    <form action={formAction} aria-label="Noter dans le carnet" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
        <legend className="mb-1.5 text-sm font-semibold text-ink">Je note</legend>
        {KIND_CHOICES.map((k) => (
          <label
            key={k.value}
            className={`inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-pill border-2 px-4 text-[15px] font-semibold ${kind === k.value ? 'border-ink bg-ink text-cream' : 'border-line-2 bg-paper text-ink'}`}
          >
            <input type="radio" name="kind" value={k.value} checked={kind === k.value} onChange={() => setKind(k.value)} className="sr-only" />
            {k.label}
          </label>
        ))}
      </fieldset>
      <FieldError id={`${id}-k-err`} message={err.kind} />
      {kind === 'repas' ? (
        <div className="grid grid-cols-2 gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <label htmlFor={`${id}-s`} className="text-sm font-semibold text-ink">
              Repas
            </label>
            <select id={`${id}-s`} name="slot" defaultValue={nextSlot ?? slots[0]} className={selectCls}>
              {slots.map((s) => (
                <option key={s} value={s}>
                  {`Repas ${SLOT_LABEL[s]}`}
                </option>
              ))}
            </select>
            <FieldError id={`${id}-s-err`} message={err.slot} />
          </div>
          <TextField id={`${id}-g`} name="grams" label="Grammes" type="number" inputMode="numeric" min="1" max="3000" defaultValue={perMeal ? String(perMeal) : ''} error={err.grams} />
        </div>
      ) : null}
      {kind === 'friandise' ? (
        <div className="grid grid-cols-2 gap-3">
          <TextField id={`${id}-l`} name="label" label="Friandise" placeholder="Bâtonnet au poulet…" maxLength={60} />
          <TextField id={`${id}-g`} name="grams" label="Grammes" type="number" inputMode="numeric" min="1" max="3000" error={err.grams} />
        </div>
      ) : null}
      {kind === 'promenade' ? (
        <div className="grid grid-cols-2 gap-3">
          <TextField id={`${id}-m`} name="minutes" label="Durée (min)" type="number" inputMode="numeric" min="1" max="600" required error={err.minutes} />
          <TextField id={`${id}-l`} name="label" label="Où (facultatif)" placeholder="Au parc…" maxLength={60} />
        </div>
      ) : null}
      {kind === 'soin' ? (
        <TextField id={`${id}-l`} name="label" label="Soin fait" placeholder="Brossage des dents, pipette…" maxLength={60} required error={err.label} />
      ) : null}
      <SubmitButton pendingLabel="Enregistrement…">Noter</SubmitButton>
    </form>
  )
}
