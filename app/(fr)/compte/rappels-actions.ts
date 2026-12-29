'use server'

import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/server/auth'
import { addReminder, deleteReminder, setReminderEmail } from '@/lib/server/rappels'
import { isKind, KIND_LABEL } from '@/lib/compte/rappels'
import type { FormState } from './actions'

// @cdc V3 lot 3 — actions des rappels et soins. Session relue à chaque appel.

async function requireUser() {
  const user = await getSessionUser()
  if (!user) redirect('/compte/connexion')
  return user
}

const page = (dogId: string) => `/compte/chien/${dogId}/rappels`

export async function addReminderAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const kind = form.get('kind')
  const dueOn = String(form.get('dueOn') ?? '')
  const label = String(form.get('label') ?? '').trim().slice(0, 60)
  const note = String(form.get('note') ?? '').trim().slice(0, 120)
  const every = Number(form.get('everyMonths') || 0)
  const errors: Record<string, string> = {}
  if (!isKind(kind)) errors.kind = 'Choisis le type de soin.'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dueOn) || dueOn < '2000-01-01' || dueOn > '2100-01-01') errors.dueOn = 'Indique une date.'
  if (kind === 'autre' && !label) errors.label = 'Donne un nom à ce rappel.'
  if (Object.keys(errors).length || !isKind(kind)) return { errors }
  const ok = await addReminder(user.id, dogId, {
    kind,
    label: label || KIND_LABEL[kind],
    note: note || null,
    dueOn,
    everyMonths: [1, 3, 6, 12].includes(every) ? every : null,
    email: form.get('email') === 'on',
  })
  if (!ok) return { message: "Ce chien n'existe pas ou n'est pas rattaché à ton compte." }
  redirect(`${page(dogId)}?ajoute=1`)
}

/**
 * Bloc « Son prochain vaccin ? » de l'accueil du chien, juste après sa création. La date vient du
 * maître ; le vaccin revient chaque année (demande du propriétaire, 29/12/2026), le rythme de
 * l'antiparasitaire est choisi par le maître. E-mail la veille coché d'office.
 */
export async function addCareReminderAction(dogId: string, kind: 'vaccin' | 'antiparasitaire', _prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const dueOn = String(form.get('dueOn') ?? '')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dueOn) || dueOn < '2000-01-01' || dueOn > '2100-01-01') return { errors: { dueOn: 'Indique une date.' } }
  const every = Number(form.get('everyMonths') || 0)
  const ok = await addReminder(user.id, dogId, {
    kind,
    label: KIND_LABEL[kind],
    note: null,
    dueOn,
    everyMonths: kind === 'vaccin' ? 12 : [1, 3, 6, 12].includes(every) ? every : null,
    email: true,
  })
  if (!ok) return { message: "Ce chien n'existe pas ou n'est pas rattaché à ton compte." }
  redirect(`/compte/chien/${dogId}?nouveau=1&rappel=${kind}#soins`)
}

export async function deleteReminderAction(dogId: string, id: string): Promise<void> {
  const user = await requireUser()
  await deleteReminder(user.id, dogId, id)
  redirect(page(dogId))
}

export async function toggleReminderEmailAction(dogId: string, id: string, email: boolean): Promise<void> {
  const user = await requireUser()
  await setReminderEmail(user.id, dogId, id, email)
  redirect(page(dogId))
}
