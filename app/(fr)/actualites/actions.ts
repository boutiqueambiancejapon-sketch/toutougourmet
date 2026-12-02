'use server'

import { subscribe } from '@/lib/server/brevo'

// @cdc actualites — inscription au mail des actus (lundi, mercredi, vendredi à 8 h 30), liste Brevo à part
// de la lettre mensuelle : un consentement propre à ce rythme (RGPD).
export async function subscribeActus(_prev: string, form: FormData): Promise<string> {
  const email = String(form.get('email') ?? '').trim()
  if (form.get('site')) return 'ok' // pot de miel
  const r = await subscribe(email, 'actualites', 'actus')
  return r === 'ok' ? 'ok' : r === 'invalid' ? 'invalid' : 'error'
}
