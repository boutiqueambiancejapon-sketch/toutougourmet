import { createHmac, randomBytes } from 'node:crypto'
import { SSO_TARGETS, type SsoTarget } from '@/lib/dashboard/sso-targets'

// @cdc tableau de bord — connexion unique (propriétaire, 05/12/2026). Une session complète ici ouvre les tableaux de
// bord des autres sites sans repasser Face ID : jeton HMAC-SHA256 signé avec la clé du site visé (DASHBOARD_SSO_<CLÉ>
// dans /srv/toutou/shared/.env, la même que DASHBOARD_SSO_SECRET du site), hôte visé, 60 s, numéro à usage unique.
// Le site vérifie (lib/server/login/sso.ts de son moteur) puis ouvre sa propre session.

export { SSO_TARGETS, type SsoTarget }

export const SSO_TTL_MS = 60_000

export function ssoTarget(key: unknown): SsoTarget | undefined {
  return typeof key === 'string' ? SSO_TARGETS.find((t) => t.key === key) : undefined
}

/** Adresse d'arrivée signée pour ce site, ou null si sa clé manque sur le serveur. */
export function ssoUrl(target: SsoTarget, now = Date.now()): string | null {
  const secret = process.env[target.env]?.trim()
  if (!secret || secret.length < 32) return null
  const body = Buffer.from(JSON.stringify({ aud: target.host, exp: now + SSO_TTL_MS, n: randomBytes(18).toString('base64url') })).toString('base64url')
  const sig = createHmac('sha256', secret).update(body).digest('base64url')
  return `https://${target.host}/dashboard/connexion/sso?t=${body}.${sig}`
}
