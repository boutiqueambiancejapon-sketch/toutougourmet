'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { parseWishes } from '@/lib/compte/santa'
import { getSessionUser } from '@/lib/server/auth'
import { addMessage, birthdayBySlug, deleteMessage, ensureBirthday, updateBirthday } from '@/lib/server/birthday'
import { getDog } from '@/lib/server/dogs'
import { clientIp, overLimit } from '@/lib/server/rate-window'
import type { FormState } from './actions'

// @cdc V3 lot 5 — actions de l'anniversaire. Le maître modifie la fête, la liste et le livre d'or de
// son chien (session et propriété relues à chaque appel). Le livre d'or se signe sans compte :
// champ piège, 5 mots par adresse et par heure, 60 mots par page.

const page = (dogId: string) => `/compte/chien/${dogId}/anniversaire`
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
const SIGN_LIMITS = [{ windowMs: 60 * 60_000, max: 5 }] as const

async function ownDog(dogId: string) {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${page(dogId)}`)
  return getDog(user.id, dogId)
}

export async function saveWishesAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const d = await ownDog(dogId)
  if (!d || !(await ensureBirthday(d.id, d.name))) return { message: 'Ce chien ne fait pas partie de ton compte.' }
  await updateBirthday(d.id, { wishes: parseWishes(String(form.get('wishes') ?? '')) })
  redirect(`${page(dogId)}?ok=liste#liste`)
}

export async function savePartyAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const d = await ownDog(dogId)
  if (!d || !(await ensureBirthday(d.id, d.name))) return { message: 'Ce chien ne fait pas partie de ton compte.' }
  await updateBirthday(d.id, { party: clean(form.get('party'), 80) || null })
  redirect(`${page(dogId)}?ok=fete#fete`)
}

export async function toggleBirthdayEmailAction(dogId: string, on: boolean): Promise<void> {
  const d = await ownDog(dogId)
  if (d && (await ensureBirthday(d.id, d.name))) await updateBirthday(d.id, { email: on })
  redirect(`${page(dogId)}#fete`)
}

export async function deleteMessageAction(dogId: string, id: string): Promise<void> {
  const d = await ownDog(dogId)
  if (d) await deleteMessage(d.id, id)
  redirect(`${page(dogId)}#livre`)
}

export async function signGuestbookAction(slug: string, _prev: FormState, form: FormData): Promise<FormState> {
  if (clean(form.get('site'), 10)) redirect(`/k/${slug}?merci=1#livre`)
  const fromDog = clean(form.get('fromDog'), 30)
  const body = String(form.get('body') ?? '').trim().slice(0, 280)
  if (!fromDog) return { errors: { fromDog: 'Le prénom de ton chien.' } }
  if (!body) return { errors: { body: 'Un petit mot, même court.' } }
  if (overLimit(`livre:${clientIp(await headers())}`, SIGN_LIMITS)) return { message: 'Beaucoup de mots en une heure : réessaie un peu plus tard.' }
  const b = await birthdayBySlug(slug)
  if (!b) return { message: "Cette page d'anniversaire n'existe plus." }
  const ok = await addMessage(b.dogId, fromDog, clean(form.get('fromOwner'), 30) || null, body)
  if (!ok) return { message: "Le livre d'or est plein." }
  redirect(`/k/${slug}?merci=1#livre`)
}
