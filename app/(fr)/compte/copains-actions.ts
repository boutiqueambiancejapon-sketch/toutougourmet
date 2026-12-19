'use server'

import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/server/auth'
import { getDog } from '@/lib/server/dogs'
import { acceptFriendInvite, createFriendInvite, friendInviteByToken, removeFriendLink } from '@/lib/server/friends'
import type { FormState } from './actions'

// @cdc V3 lot 5 — actions des copains du chien. Seul le maître du chien invite et retire ;
// session et propriété du chien relues à chaque appel.

const page = (dogId: string) => `/compte/chien/${dogId}/copains`
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max)

async function ownDog(dogId: string) {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${page(dogId)}`)
  const d = await getDog(user.id, dogId)
  return d ? { user, dog: d } : null
}

export async function inviteFriendAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const own = await ownDog(dogId)
  if (!own) return { message: 'Ce chien ne fait pas partie de ton compte.' }
  const row = await createFriendInvite(dogId, clean(form.get('name'), 30) || null)
  if (!row) return { message: "10 invitations attendent déjà une réponse. Retire celles qui n'ont pas servi." }
  redirect(`${page(dogId)}?lien=${row.id}#inviter`)
}

export async function removeFriendAction(dogId: string, linkId: string): Promise<void> {
  const own = await ownDog(dogId)
  if (own) await removeFriendLink(dogId, linkId)
  redirect(`${page(dogId)}#copains`)
}

export async function joinFriendAction(token: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/copains/${token}`)
  const invite = await friendInviteByToken(token)
  if (!invite || invite.link.friendDogId) return { message: 'Ce lien a déjà servi. Demande-en un autre à ton copain.' }
  if (invite.ownerId === user.id) return { message: 'Ce lien vient de ton propre compte : envoie-le à un copain.' }
  const choice = String(form.get('dogId') ?? '')
  const name = clean(form.get('name'), 30)
  if ((!choice || choice === 'nouveau') && !name) return { errors: { name: 'Le prénom de ton chien.' } }
  const mine = await acceptFriendInvite(invite.link.id, invite.link.dogId, user.id, choice && choice !== 'nouveau' ? choice : null, name)
  redirect(`${page(mine)}?nouveau=1#copains`)
}
