'use client'

import { useActionState, useId } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import { SANTA_BUDGETS, WISH_MAX } from '@/lib/compte/santa'
import { FieldError, FormNotice, SubmitButton, TextField } from '../fields'

// @cdc V3 lot 5 — formulaires du secret santa : créer un groupe, inviter un chien, liste d'envies,
// rejoindre un groupe depuis le lien reçu.

type Action = (p: FormState, f: FormData) => Promise<FormState>
const selectCls = 'h-12 w-full min-w-0 appearance-none rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'

function Select({ id, name, label, error, children, defaultValue }: { id: string; name: string; label: string; error?: string; children: React.ReactNode; defaultValue?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <select id={id} name={name} defaultValue={defaultValue} className={selectCls}>
        {children}
      </select>
      <FieldError id={`${id}-err`} message={error} />
    </div>
  )
}

export function CreateGroupForm({ action, dogs, today }: { action: Action; dogs: { id: string; name: string }[]; today: string }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const err = state.errors ?? {}
  return (
    <form action={formAction} aria-label="Créer un groupe" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <TextField id={`${id}-n`} name="name" label="Nom du groupe" placeholder="Les copains du parc" maxLength={60} required error={err.name} />
      <div className="grid grid-cols-2 gap-3">
        <Select id={`${id}-b`} name="budget" label="Budget par chien" defaultValue="20" error={err.budget}>
          {SANTA_BUDGETS.map((b) => (
            <option key={b} value={b}>{`${b} €`}</option>
          ))}
        </Select>
        <Select id={`${id}-d`} name="dogId" label="Ton chien" error={err.dogId}>
          {dogs.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </Select>
      </div>
      <TextField id={`${id}-e`} name="exchangeOn" label="Jour de la remise (facultatif)" type="date" min={today} error={err.exchangeOn} />
      <SubmitButton pendingLabel="Création…">Créer le groupe</SubmitButton>
    </form>
  )
}

export function InviteDogForm({ action }: { action: Action }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const err = state.errors ?? {}
  return (
    <form action={formAction} aria-label="Inviter un chien" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <div className="grid grid-cols-2 gap-3">
        <TextField id={`${id}-c`} name="dogName" label="Nom du chien" placeholder="Pistache" maxLength={30} required error={err.dogName} />
        <TextField id={`${id}-m`} name="ownerName" label="Son maître" placeholder="Hugo" maxLength={30} required error={err.ownerName} />
      </div>
      <SubmitButton pendingLabel="Création du lien…">Créer son lien</SubmitButton>
    </form>
  )
}

export function WishesForm({ action, wishes, dogName }: { action: Action; wishes: string[]; dogName: string }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  return (
    <form action={formAction} aria-label="Liste d'envies" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      <label htmlFor={`${id}-w`} className="text-sm font-semibold text-ink">
        {`Les envies de ${dogName}, une par ligne (${WISH_MAX} au plus)`}
      </label>
      <textarea
        id={`${id}-w`}
        name="wishes"
        rows={5}
        defaultValue={wishes.join('\n')}
        placeholder={'Tapis de léchage\nFriandises lyophilisées au poulet\nJouet à remplir taille M'}
        className="w-full min-w-0 rounded-control border-2 border-ink bg-paper p-3 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber"
      />
      <SubmitButton pendingLabel="Enregistrement…">Enregistrer sa liste</SubmitButton>
    </form>
  )
}

export function JoinForm({ action, dogs, dogName }: { action: Action; dogs: { id: string; name: string }[]; dogName: string }) {
  const id = useId()
  const [state, formAction] = useActionState(action, {})
  const same = dogs.find((d) => d.name.toLowerCase() === dogName.toLowerCase())
  return (
    <form action={formAction} aria-label="Rejoindre le groupe" className="flex flex-col gap-3">
      {state.message ? <FormNotice tone="error">{state.message}</FormNotice> : null}
      {dogs.length ? (
        <Select id={`${id}-d`} name="dogId" label="Quel chien participe ?" defaultValue={same?.id ?? 'nouveau'}>
          {dogs.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
          <option value="nouveau">{`Créer le profil de ${dogName}`}</option>
        </Select>
      ) : null}
      <SubmitButton pendingLabel="Inscription…">{`Inscrire ${dogName}`}</SubmitButton>
    </form>
  )
}
