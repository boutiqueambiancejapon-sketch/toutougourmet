'use server'

import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/server/auth'
import { addLog, deleteLog } from '@/lib/server/carnet'
import { dogAccess, tokenAccess } from '@/lib/server/dog-access'
import { linkMember } from '@/lib/server/famille'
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

// Lien d'invitation (/carnet/<jeton>) : sans compte ni mot de passe, l'auteur est le prénom
// donné par la personne qui a invité. Le jeton est relu à chaque appel (retrait, dates du dog sitter).

const tokenPage = (token: string) => `/carnet/${token}`

export async function addLogByTokenAction(token: string, _prev: FormState, form: FormData): Promise<FormState> {
  const t = await tokenAccess(token)
  if (!t?.access) return { message: "Ce lien n'ouvre plus le carnet." }
  const { input, errors } = parseLog(form, await mealsOf(t.access.dog))
  if (!input) return { errors }
  const res = await addLog(t.access.dog.id, todayIso(), { userId: t.member.userId, name: t.member.name }, input)
  if (!res.ok) redirect(`${tokenPage(token)}?deja=${input.slot}`)
  redirect(`${tokenPage(token)}?note=${input.kind}`)
}

export async function giveMealByTokenAction(token: string, slot: string, grams: number | null): Promise<void> {
  const t = await tokenAccess(token)
  if (!t?.access) redirect(tokenPage(token))
  const form = new FormData()
  form.set('kind', 'repas')
  form.set('slot', slot)
  if (grams) form.set('grams', String(grams))
  const { input } = parseLog(form, await mealsOf(t.access.dog))
  if (!input) redirect(tokenPage(token))
  const res = await addLog(t.access.dog.id, todayIso(), { userId: t.member.userId, name: t.member.name }, input)
  redirect(res.ok ? `${tokenPage(token)}?note=repas` : `${tokenPage(token)}?deja=${slot}`)
}

/** Rattache le chien du lien au compte connecté. */
export async function linkTokenAction(token: string): Promise<void> {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${tokenPage(token)}`)
  const t = await tokenAccess(token)
  if (!t) redirect('/compte')
  if (t.member.userId && t.member.userId !== user.id) redirect(`${tokenPage(token)}?deja-lie=1`)
  if (t.access?.ownerId === user.id) redirect(`/compte/chien/${t.member.dogId}/carnet`)
  await linkMember(t.member.id, user.id)
  redirect(`/compte/chien/${t.member.dogId}/carnet`)
}
