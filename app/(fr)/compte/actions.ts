'use server'

import { isAPIError } from 'better-auth/api'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { SESSION_HINT_COOKIE } from '@/lib/account-hint'
import { recordDogAdded } from '@/lib/server/signup-source'
import { deleteAttemptsExceeded } from '@/lib/server/account-data'
import { getAuth, getSessionUser } from '@/lib/server/auth'
import { parseDogForm, parseWeightForm, todayIso, type FieldErrors } from '@/lib/server/dog-form'
import { addWeight, createDog, deleteDog, updateDog } from '@/lib/server/dogs'
import { getFoodLink } from '@/lib/server/food-suggest'
import { activatePremium } from '@/lib/server/membership'

// @cdc lot 4 — actions serveur des pages /compte. La session est relue à chaque appel ;
// Next vérifie l'origine des actions serveur (protection CSRF intégrée).

export interface FormState {
  errors?: FieldErrors
  message?: string
}

/** Fiche choisie dans les suggestions : gardée seulement si elle existe encore. */
async function withVerifiedFood<T extends { foodSlug?: string | null }>(data: T): Promise<T> {
  if (!data.foodSlug) return data
  const link = await getFoodLink(data.foodSlug)
  return { ...data, foodSlug: link ? link.slug : null }
}

async function requireUser() {
  const user = await getSessionUser()
  if (!user) redirect('/compte/connexion')
  return user
}

export async function createDogAction(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const parsed = parseDogForm(form)
  if (!parsed.ok) return { errors: parsed.errors }
  const id = await createDog(user.id, await withVerifiedFood(parsed.data), todayIso())
  await recordDogAdded(user.id)
  // ?nouveau=1 : l'accueil du chien propose tout de suite le rappel du vaccin (CareSlot).
  redirect(`/compte/chien/${id}?nouveau=1`)
}

export async function updateDogAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const parsed = parseDogForm(form)
  if (!parsed.ok) return { errors: parsed.errors }
  const ok = await updateDog(user.id, dogId, await withVerifiedFood(parsed.data))
  if (!ok) return { message: "Ce chien n'existe pas ou n'est pas rattaché à ton compte." }
  redirect(`/compte/chien/${dogId}`)
}

export async function deleteDogAction(dogId: string): Promise<void> {
  const user = await requireUser()
  await deleteDog(user.id, dogId)
  redirect('/compte')
}

export async function addWeightAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const parsed = parseWeightForm(form)
  if (!parsed.ok) return { errors: parsed.errors }
  const ok = await addWeight(user.id, dogId, parsed.date, parsed.weightKg)
  if (!ok) return { message: "Ce chien n'existe pas ou n'est pas rattaché à ton compte." }
  redirect(`/compte/chien/${dogId}?pesee=1`)
}

/** Premium gratuit pendant le lancement : conditions vérifiées côté serveur (adresse confirmée, un chien). */
export async function activatePremiumAction(): Promise<void> {
  const user = await requireUser()
  const result = await activatePremium(user.id)
  redirect(result.ok ? (result.already ? '/compte' : '/compte?premium=active') : '/compte?premium=incomplet#premium')
}

export async function signOutAction(): Promise<void> {
  const auth = getAuth()
  if (auth) await auth.api.signOut({ headers: await headers() })
  redirect('/compte/connexion?deconnecte=1')
}

/** Droit à l'effacement : mot de passe exigé, puis Better Auth supprime l'utilisateur (cascade). */
export async function deleteAccountAction(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const auth = getAuth()
  if (!auth) return { message: 'La suppression est indisponible pour le moment. Réessaie plus tard.' }
  const password = form.get('password')
  if (typeof password !== 'string' || password === '') return { errors: { password: 'Tape ton mot de passe pour confirmer.' } }
  if (deleteAttemptsExceeded(user.id)) return { message: "Trop d'essais. Attends cinq minutes avant de recommencer." }
  try {
    await auth.api.deleteUser({ body: { password }, headers: await headers() })
  } catch (err) {
    const code = isAPIError(err) ? (err.body as { code?: string } | undefined)?.code : undefined
    if (code === 'INVALID_PASSWORD') return { errors: { password: 'Mot de passe incorrect.' } }
    console.error('[compte] suppression impossible', err instanceof Error ? err.message : err)
    return { message: 'La suppression a échoué. Réessaie dans un instant.' }
  }
  const jar = await cookies()
  jar.set(SESSION_HINT_COOKIE, '', { path: '/', maxAge: 0 })
  redirect('/compte/au-revoir')
}
