import { subscribe } from './brevo'
import { sendGuideOnce } from './guide-email'
import { clientIp } from './rate-window'

// @cdc lettre — (propriétaire, 20/12/2026) une NOUVELLE inscription au compte vaut accord pour la lettre, annoncé en
// « bonus » sous le bouton : l'adresse rejoint la liste avec la source « compte-inscription <date> » (trace) et reçoit
// le guide (jour 0 de la suite). Les comptes plus anciens n'ont pas vu la mention : pour eux, la carte Oui / Plus tard
// du compte (components/compte/optin) ; elle ne s'affiche pas si l'adresse est déjà sur la liste.

export const OPTIN_LATER_COOKIE = 'tg_optin_plus_tard'
export const OPTIN_DONE_COOKIE = 'tg_optin_oui'
export const OPTIN_LATER_DAYS = 7

/** L'adresse est-elle déjà sur la liste de la lettre (BREVO_LIST_ID) ? En cas de doute (Brevo absent ou en panne) : oui, on ne montre rien. */
export async function isOnLetterList(email: string): Promise<boolean> {
  const key = process.env.BREVO_API_KEY
  const listId = Number(process.env.BREVO_LIST_ID)
  if (!key || !listId) return true
  try {
    const res = await fetch(`https://api.brevo.com/v3/contacts/${encodeURIComponent(email)}`, {
      headers: { 'api-key': key, accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    })
    if (res.status === 404) return false
    if (!res.ok) return true
    const c = (await res.json()) as { listIds?: number[]; emailBlacklisted?: boolean }
    return Boolean(c.emailBlacklisted) || (c.listIds ?? []).includes(listId)
  } catch {
    return true
  }
}

/** Création d'un compte : inscription à la lettre et guide du jour 0. Ne bloque jamais l'inscription. */
export async function inscrireNouveauCompte(email: string | null | undefined, headers: Headers | null): Promise<void> {
  if (!email) return
  try {
    const date = new Date().toISOString().slice(0, 10)
    if ((await subscribe(email, `compte-inscription ${date}`)) !== 'ok') return
    await sendGuideOnce(email, headers ? clientIp(headers) : '0.0.0.0')
  } catch (err) {
    console.error('[lettre] inscription du compte', err instanceof Error ? err.message : err)
  }
}
