import { createHmac, timingSafeEqual } from 'node:crypto'
import { SITE_URL } from '@/lib/i18n/config'

// @cdc e-mails — lien d'accord signé de l'e-mail de service (stratégie du 20/12/2026) :
// /newsletter/oui?e=<adresse>&t=<HMAC>. Clé NEWSLETTER_SECRET, préfixe « optin: » pour qu'un jeton
// de désinscription ne puisse pas servir d'accord. Fonctions pures, testées par scripts/test-emails.ts.

export const OPTIN_PATH = '/newsletter/oui'

const normalize = (email: string): string => email.trim().toLowerCase()

export function optInToken(email: string, secret: string): string {
  return createHmac('sha256', secret).update(`optin:${normalize(email)}`).digest('base64url')
}

export function verifyOptInToken(email: string, token: string, secret: string): boolean {
  if (!secret || !email || !token) return false
  const expected = Buffer.from(optInToken(email, secret))
  const given = Buffer.from(token)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

export function buildOptInUrl(email: string, secret: string): string {
  const params = new URLSearchParams({ e: normalize(email), t: optInToken(email, secret) })
  return `${SITE_URL}${OPTIN_PATH}?${params.toString()}`
}
