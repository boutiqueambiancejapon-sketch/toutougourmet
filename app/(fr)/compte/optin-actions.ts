'use server'

import { cookies, headers } from 'next/headers'
import { getSessionUser } from '@/lib/server/auth'
import { subscribe } from '@/lib/server/brevo'
import { removeFromList } from '@/lib/server/brevo-newsletter'
import { sendGuideOnce } from '@/lib/server/guide-email'
import { OPTIN_DONE_COOKIE, OPTIN_LATER_COOKIE, OPTIN_LATER_DAYS } from '@/lib/server/optin-compte'
import { clientIp } from '@/lib/server/rate-window'

// @cdc lettre — « Oui » : l'adresse du compte rejoint la liste de la lettre avec la source « compte-optin »
// (Brevo garde la date d'ajout : c'est la trace de l'accord), puis le guide PDF part (jour 0 de la suite).

export async function optinOui(): Promise<'ok' | 'erreur'> {
  const user = await getSessionUser()
  if (!user?.email) return 'erreur'
  const result = await subscribe(user.email, 'compte-optin')
  if (result !== 'ok') return 'erreur'
  await sendGuideOnce(user.email, clientIp(await headers()))
  ;(await cookies()).set(OPTIN_DONE_COOKIE, '1', { maxAge: 60 * 60 * 24 * 365, path: '/compte', httpOnly: true, sameSite: 'lax', secure: true })
  return 'ok'
}

export async function optinPlusTard(): Promise<void> {
  ;(await cookies()).set(OPTIN_LATER_COOKIE, '1', { maxAge: 60 * 60 * 24 * OPTIN_LATER_DAYS, path: '/compte', httpOnly: true, sameSite: 'lax', secure: true })
}

/** Réglages « Mes e-mails » : couper la lettre sans supprimer le compte (les rappels de soins continuent). */
export async function couperLettre(): Promise<'ok' | 'erreur'> {
  const user = await getSessionUser()
  if (!user?.email) return 'erreur'
  try {
    await removeFromList(user.email)
  } catch {
    return 'erreur'
  }
  ;(await cookies()).set(OPTIN_DONE_COOKIE, '1', { maxAge: 60 * 60 * 24 * 365, path: '/compte', httpOnly: true, sameSite: 'lax', secure: true })
  return 'ok'
}
