'use server'

import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/server/auth'
import { dogAccess, listMembers, ownerFirstName } from '@/lib/server/dog-access'
import { todayIso } from '@/lib/server/dog-form'
import { createInvite, ensureOwnerRow, revokeMember, setPlace, setStays } from '@/lib/server/famille'
import { canManage, daysBetween, isInviteRole, MAX_SITTING_DAYS } from '@/lib/compte/famille'
import type { FormState } from './actions'

// @cdc V3 lot 3 — actions de la page Famille et maîtres. Session et droits relus à chaque appel :
// inviter, retirer et dire chez qui est le chien sont réservés au propriétaire et au co-propriétaire.

const page = (dogId: string) => `/compte/chien/${dogId}/famille`
const ISO = /^\d{4}-\d{2}-\d{2}$/

async function manager(dogId: string) {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${page(dogId)}`)
  const access = await dogAccess(user.id, dogId)
  return { user, access: access && canManage(access.role) ? access : null }
}

export async function inviteAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const { user, access } = await manager(dogId)
  if (!access) return { message: 'Seuls les propriétaires de ce chien peuvent inviter.' }
  const name = String(form.get('name') ?? '').trim().slice(0, 40)
  const role = form.get('role')
  const startsOn = String(form.get('startsOn') ?? '')
  const endsOn = String(form.get('endsOn') ?? '')
  const errors: Record<string, string> = {}
  if (!name) errors.name = 'Indique son prénom.'
  if (!isInviteRole(role)) errors.role = 'Choisis son rôle.'
  if (role === 'dogsitter') {
    if (!ISO.test(startsOn) || startsOn < todayIso()) errors.startsOn = "Début de la garde, à partir d'aujourd'hui."
    else if (!ISO.test(endsOn) || endsOn < startsOn) errors.endsOn = 'Fin de la garde, après le début.'
    else if (daysBetween(startsOn, endsOn) >= MAX_SITTING_DAYS) errors.endsOn = `${MAX_SITTING_DAYS} jours au plus.`
  }
  if (Object.keys(errors).length || !isInviteRole(role)) return { errors }
  await ensureOwnerRow(dogId, access.ownerId, await ownerFirstName(access.ownerId))
  const sitter = role === 'dogsitter'
  const row = await createInvite(dogId, user.id, { name, role, startsOn: sitter ? startsOn : null, endsOn: sitter ? endsOn : null })
  redirect(`${page(dogId)}?lien=${row.id}#inviter`)
}

export async function revokeAction(dogId: string, memberId: string): Promise<void> {
  const { access } = await manager(dogId)
  const target = access ? (await listMembers(dogId)).find((m) => m.id === memberId) : null
  if (access && target && target.role !== 'proprietaire') await revokeMember(dogId, memberId)
  redirect(`${page(dogId)}#maitres`)
}

export async function stayAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const { access } = await manager(dogId)
  if (!access) return { message: 'Seuls les propriétaires de ce chien peuvent changer la semaine.' }
  const memberId = String(form.get('memberId') ?? '')
  const from = String(form.get('from') ?? '')
  const to = String(form.get('to') ?? '')
  const owner = await ensureOwnerRow(dogId, access.ownerId, await ownerFirstName(access.ownerId))
  const members = await listMembers(dogId)
  const errors: Record<string, string> = {}
  if (!members.some((m) => m.id === memberId) && memberId !== owner.id) errors.memberId = 'Choisis une personne.'
  if (!ISO.test(from)) errors.from = 'Indique le premier jour.'
  else if (!ISO.test(to) || to < from) errors.to = 'Le dernier jour vient après le premier.'
  else if (daysBetween(from, to) >= 62) errors.to = '62 jours au plus.'
  if (Object.keys(errors).length) return { errors }
  await setStays(dogId, memberId, from, to)
  redirect(`${page(dogId)}?semaine=1#semaine`)
}

export async function placeAction(dogId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${page(dogId)}`)
  const access = await dogAccess(user.id, dogId)
  if (!access || access.role === 'dogsitter') return { message: 'Adresse réservée aux maîtres du chien.' }
  const memberId = access.role === 'proprietaire' ? (await ensureOwnerRow(dogId, access.ownerId, await ownerFirstName(access.ownerId))).id : access.memberId
  if (!memberId) return { message: 'Adresse impossible à enregistrer.' }
  const place = String(form.get('place') ?? '').trim().slice(0, 60)
  const note = String(form.get('placeNote') ?? '').trim().slice(0, 120)
  await setPlace(memberId, place || null, note || null)
  redirect(`${page(dogId)}?adresse=1#adresses`)
}
