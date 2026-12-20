'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { OPTIN_PATH, verifyOptInToken } from '@/lib/emails/optin'
import { subscribe } from '@/lib/server/brevo'
import { sendGuideOnce } from '@/lib/server/guide-email'
import { clientIp } from '@/lib/server/rate-window'

// @cdc e-mails — accord donné depuis l'e-mail de service (stratégie du 20/12/2026) : jeton revérifié
// (une action serveur est un point d'entrée public), adresse ajoutée à la liste de la lettre avec la
// source « compte-oui », puis le guide PDF (jour 0 de la suite, une fois par adresse).

export async function optIn(form: FormData): Promise<void> {
  const email = String(form.get('e') ?? '')
  const token = String(form.get('t') ?? '')
  const params = new URLSearchParams({ e: email, t: token })
  if (!verifyOptInToken(email, token, process.env.NEWSLETTER_SECRET ?? '')) redirect(`${OPTIN_PATH}?${params.toString()}`)
  const result = await subscribe(email, 'compte-oui')
  if (result !== 'ok') {
    params.set('etat', 'erreur')
    redirect(`${OPTIN_PATH}?${params.toString()}`)
  }
  const guide = await sendGuideOnce(email, clientIp(await headers()))
  params.set('etat', guide === 'sent' ? 'fait' : 'fait-sans-guide')
  redirect(`${OPTIN_PATH}?${params.toString()}`)
}
