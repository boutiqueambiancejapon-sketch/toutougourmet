'use client'

import Link from 'next/link'
import { useActionState, useId } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { FormNotice, SubmitButton, TextField } from '../fields'
import { REPEAT_CHOICES } from '@/lib/compte/rappels'

// @cdc V3 lot 3 — bloc « Son prochain vaccin ? » (puis antiparasitaire) juste après la création du
// chien. Jamais de calendrier de soin : la date est celle du maître, le champ reste vide au départ.

const selectCls =
  'h-12 w-full min-w-0 appearance-none rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'

const COPY = {
  vaccin: {
    title: 'Son prochain vaccin ?',
    text: 'Note la date, on t’envoie un e-mail la veille. Le rappel revient chaque année, tu pourras le changer dans Rappels.',
    field: 'Date du prochain vaccin',
  },
  antiparasitaire: {
    title: 'Son prochain antiparasitaire ?',
    text: 'Pipette, collier ou comprimé : note la date du prochain, on t’envoie un e-mail la veille.',
    field: 'Date du prochain antiparasitaire',
  },
} as const

interface Props {
  kind: 'vaccin' | 'antiparasitaire'
  action: (prev: FormState, form: FormData) => Promise<FormState>
  /** Lien « Plus tard » : la même page sans le bloc */
  laterHref: string
  min: string
}

export function CarePrompt({ kind, action, laterHref, min }: Props) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const copy = COPY[kind]
  return (
    <section id="soins" aria-labelledby={`${id}-t`} className="flex min-w-0 scroll-mt-24 flex-col gap-3 rounded-card border-2 border-ink bg-paper p-[18px]">
      <h2 id={`${id}-t`} className="m-0 font-display text-lg font-bold leading-tight text-ink">
        {copy.title}
      </h2>
      <p className="m-0 text-base text-ink-2">{copy.text}</p>
      <form action={formAction} aria-label={copy.title} className="flex flex-col gap-3">
        {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
        <div className={kind === 'antiparasitaire' ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-3 sm:max-w-xs'}>
          <TextField id={`${id}-d`} name="dueOn" label={copy.field} type="date" min={min} max="2100-01-01" required error={state.errors?.dueOn} />
          {kind === 'antiparasitaire' ? (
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
          ) : null}
        </div>
        <p className="m-0 text-sm text-ink-2">La date est celle de ton carnet de santé ou de ton vétérinaire.</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <SubmitButton pendingLabel="Enregistrement…">Me le rappeler</SubmitButton>
          <Link href={laterHref} className="inline-flex min-h-11 items-center whitespace-nowrap text-base font-semibold text-orange-ink underline underline-offset-2">
            Plus tard
          </Link>
        </div>
      </form>
    </section>
  )
}
