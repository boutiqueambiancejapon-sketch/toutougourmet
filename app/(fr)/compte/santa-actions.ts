'use server'

import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/server/auth'
import { listDogs } from '@/lib/server/dogs'
import { ownerFirstName } from '@/lib/server/dog-access'
import { todayIso } from '@/lib/server/dog-form'
import { acceptInvite, addInvite, createGroup, groupFor, inviteByToken, markRevealed, removeMember, runDraw, setWishes } from '@/lib/server/santa'
import { parseWishes, SANTA_BUDGETS, SANTA_MAX, SANTA_MIN } from '@/lib/compte/santa'
import type { FormState } from './actions'

// @cdc V3 lot 5 — actions du secret santa. Session et appartenance au groupe relues à chaque appel ;
// seul l'organisateur invite, retire une place libre et lance le tirage.

const LIST = '/compte/secret-santa'
const page = (id: string) => `${LIST}/${id}`
const ISO = /^\d{4}-\d{2}-\d{2}$/
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max)

async function session(retour: string) {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${retour}`)
  return user
}

export async function createGroupAction(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await session(LIST)
  const name = clean(form.get('name'), 60)
  const budget = Number(form.get('budget'))
  const exchangeOn = String(form.get('exchangeOn') ?? '')
  const dogId = String(form.get('dogId') ?? '')
  const dogs = await listDogs(user.id)
  const mine = dogs.find((d) => d.id === dogId)
  const errors: Record<string, string> = {}
  if (!name) errors.name = 'Donne un nom au groupe.'
  if (!SANTA_BUDGETS.includes(budget as (typeof SANTA_BUDGETS)[number])) errors.budget = 'Choisis un budget.'
  if (exchangeOn && (!ISO.test(exchangeOn) || exchangeOn < todayIso())) errors.exchangeOn = "Une date à partir d'aujourd'hui."
  if (!mine) errors.dogId = 'Choisis ton chien.'
  if (Object.keys(errors).length || !mine) return { errors }
  const id = await createGroup(user.id, { name, budget, exchangeOn: exchangeOn || null, dogName: mine.name.slice(0, 30), ownerName: (await ownerFirstName(user.id)).slice(0, 30) || 'Moi', dogId: mine.id })
  redirect(`${page(id)}#inviter`)
}

export async function inviteAction(groupId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await session(page(groupId))
  const view = await groupFor(user.id, groupId)
  if (!view?.isOwner) return { message: "Seul l'organisateur invite des chiens." }
  if (view.group.drawnAt) return { message: 'Le tirage est fait : le groupe est fermé.' }
  if (view.members.length >= SANTA_MAX) return { message: `${SANTA_MAX} chiens au plus par groupe.` }
  const dogName = clean(form.get('dogName'), 30)
  const ownerName = clean(form.get('ownerName'), 30)
  const errors: Record<string, string> = {}
  if (!dogName) errors.dogName = 'Le nom du chien.'
  if (!ownerName) errors.ownerName = 'Le prénom de son maître.'
  if (Object.keys(errors).length) return { errors }
  const row = await addInvite(groupId, dogName, ownerName)
  redirect(`${page(groupId)}?lien=${row.id}#inviter`)
}

export async function removeAction(groupId: string, memberId: string): Promise<void> {
  const user = await session(page(groupId))
  const view = await groupFor(user.id, groupId)
  if (view?.isOwner && !view.group.drawnAt) await removeMember(groupId, memberId)
  redirect(`${page(groupId)}#chiens`)
}

export async function drawAction(groupId: string): Promise<void> {
  const user = await session(page(groupId))
  const view = await groupFor(user.id, groupId)
  if (view?.isOwner && view.members.length >= SANTA_MIN) await runDraw(groupId)
  redirect(`${page(groupId)}#tirage`)
}

export async function revealAction(groupId: string): Promise<void> {
  const user = await session(page(groupId))
  const view = await groupFor(user.id, groupId)
  if (view?.me?.targetId) await markRevealed(view.me.id)
}

export async function wishesAction(groupId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await session(page(groupId))
  const view = await groupFor(user.id, groupId)
  if (!view?.me) return { message: 'Inscris ton chien pour écrire sa liste.' }
  await setWishes(view.me.id, parseWishes(String(form.get('wishes') ?? '')))
  redirect(`${page(groupId)}?envies=1#envies`)
}

export async function joinAction(token: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await session(`/secret-santa/${token}`)
  const invite = await inviteByToken(token)
  if (!invite) return { message: "Ce lien d'invitation ne marche plus. Demande-en un autre à l'organisateur." }
  if (invite.member.userId && invite.member.userId !== user.id) return { message: "Cette place est déjà prise. Demande un autre lien à l'organisateur." }
  if (invite.group.drawnAt) return { message: "Le tirage est déjà fait : demande à l'organisateur de créer un nouveau groupe." }
  const choice = String(form.get('dogId') ?? '')
  if (!invite.member.userId) await acceptInvite(invite.member.id, user.id, choice && choice !== 'nouveau' ? choice : null, invite.member.dogName)
  redirect(`${page(invite.group.id)}#envies`)
}
