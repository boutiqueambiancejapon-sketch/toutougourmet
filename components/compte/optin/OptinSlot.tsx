import { cookies } from 'next/headers'
import { OptinCard } from './OptinCard'
import { OPTIN_DONE_COOKIE, OPTIN_LATER_COOKIE, isOnLetterList } from '@/lib/server/optin-compte'

// @cdc lettre — rendu serveur : rien si « Plus tard » date de moins de 7 jours, si « Oui » est déjà donné, ou si
// l'adresse est déjà sur la liste de la lettre. Une seule mécanique pour tout le compte (accueil du compte et du chien).

export async function OptinSlot({ email, place }: { email: string | null | undefined; place: string }) {
  if (!email) return null
  const jar = await cookies()
  if (jar.get(OPTIN_LATER_COOKIE) || jar.get(OPTIN_DONE_COOKIE)) return null
  if (await isOnLetterList(email)) return null
  return <OptinCard place={place} />
}
