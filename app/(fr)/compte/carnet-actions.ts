'use server'

import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/server/auth'
import { addLog, deleteLog } from '@/lib/server/carnet'
import { dogAccess } from '@/lib/server/dog-access'
import { todayIso } from '@/lib/server/dog-form'
import { dailyRation, getGamelle } from '@/lib/server/gamelle'
import { firstName, parseLog } from '@/lib/compte/carnet'
import type { FormState } from './actions'

// @cdc V3 lot 3 — actions du carnet partagé. Session et droits relus à chaque appel ; un repas
// déjà donné sur le même créneau n'est pas noté une deuxième fois (?deja=<créneau>).

const page = (dogId: string) => `/compte/chien/${dogId}/carnet`

async function mealsOf(dog: Parameters<typeof dailyRation>[0] & { foodSlug: string | null }): Promise<number | null> {
  return dailyRation(dog, await getGamelle(dog.foodSlug))?.meals ?? null
}

export async function addLogAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${page(dogId)}`)
  const access = await dogAccess(user.id, dogId)
  if (!access) return { message: "Ce chien n'est pas rattaché à ton compte." }
  const { input, errors } = parseLog(form, await mealsOf(access.dog))
  if (!input) return { errors }
  const res = await addLog(dogId, todayIso(), { userId: user.id, name: firstName(user.name) }, input)
  if (!res.ok) redirect(`${page(dogId)}?deja=${input.slot}`)
  redirect(`${page(dogId)}?note=${input.kind}`)
}

export async function deleteLogAction(dogId: string, id: string): Promise<void> {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${page(dogId)}`)
  const access = await dogAccess(user.id, dogId)
  if (access) await deleteLog(dogId, todayIso(), id)
  redirect(page(dogId))
}

/** « Je le donne maintenant » : note le repas du créneau avec la part proposée. */
export async function giveMealAction(dogId: string, slot: string, grams: number | null): Promise<void> {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${page(dogId)}`)
  const access = await dogAccess(user.id, dogId)
  if (!access) redirect(page(dogId))
  const form = new FormData()
  form.set('kind', 'repas')
  form.set('slot', slot)
  if (grams) form.set('grams', String(grams))
  const { input } = parseLog(form, await mealsOf(access.dog))
  if (!input) redirect(page(dogId))
  const res = await addLog(dogId, todayIso(), { userId: user.id, name: firstName(user.name) }, input)
  redirect(res.ok ? `${page(dogId)}?note=repas` : `${page(dogId)}?deja=${slot}`)
}
