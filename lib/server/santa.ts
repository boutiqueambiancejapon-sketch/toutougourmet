import { randomBytes } from 'node:crypto'
import { and, asc, desc, eq, inArray, isNull, or } from 'drizzle-orm'
import { dog, santaGroup, santaMember, type SantaGroup, type SantaMember } from '@/db/schema'
import { drawCircle } from '@/lib/compte/santa'
import { getDb } from './drizzle'

// @cdc V3 lot 5 — lectures et écritures du secret santa. L'appelant vérifie la session ; ici on
// vérifie l'appartenance au groupe (organisateur ou maître d'un chien inscrit).

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

const newToken = () => randomBytes(18).toString('base64url')

export async function listMyGroups(userId: string): Promise<(SantaGroup & { count: number })[]> {
  const mine = await db().select({ id: santaMember.groupId }).from(santaMember).where(eq(santaMember.userId, userId))
  const ids = mine.map((m) => m.id)
  const groups = await db()
    .select()
    .from(santaGroup)
    .where(ids.length ? or(eq(santaGroup.ownerId, userId), inArray(santaGroup.id, ids)) : eq(santaGroup.ownerId, userId))
    .orderBy(desc(santaGroup.createdAt))
  if (!groups.length) return []
  const members = await db().select({ g: santaMember.groupId }).from(santaMember).where(inArray(santaMember.groupId, groups.map((g) => g.id)))
  return groups.map((g) => ({ ...g, count: members.filter((m) => m.g === g.id).length }))
}

export interface GroupView {
  group: SantaGroup
  members: SantaMember[]
  me: SantaMember | null
  isOwner: boolean
}

export async function groupFor(userId: string, groupId: string): Promise<GroupView | null> {
  if (!/^[0-9a-f-]{36}$/.test(groupId)) return null
  const [group] = await db().select().from(santaGroup).where(eq(santaGroup.id, groupId)).limit(1)
  if (!group) return null
  const members = await db().select().from(santaMember).where(eq(santaMember.groupId, groupId)).orderBy(asc(santaMember.createdAt))
  const me = members.find((m) => m.userId === userId) ?? null
  const isOwner = group.ownerId === userId
  return isOwner || me ? { group, members, me, isOwner } : null
}

export async function createGroup(ownerId: string, input: { name: string; budget: number; exchangeOn: string | null; dogName: string; ownerName: string; dogId: string | null }): Promise<string> {
  return db().transaction(async (tx) => {
    const [g] = await tx.insert(santaGroup).values({ ownerId, name: input.name, budget: input.budget, exchangeOn: input.exchangeOn }).returning({ id: santaGroup.id })
    await tx.insert(santaMember).values({ groupId: g.id, dogName: input.dogName, ownerName: input.ownerName, token: newToken(), userId: ownerId, dogId: input.dogId })
    return g.id
  })
}

/** Place réservée pour un copain : le lien d'invitation porte son jeton. */
export async function addInvite(groupId: string, dogName: string, ownerName: string): Promise<SantaMember> {
  const [row] = await db().insert(santaMember).values({ groupId, dogName, ownerName, token: newToken() }).returning()
  return row
}

export async function removeMember(groupId: string, memberId: string): Promise<void> {
  await db().delete(santaMember).where(and(eq(santaMember.groupId, groupId), eq(santaMember.id, memberId), isNull(santaMember.userId)))
}

export async function setWishes(memberId: string, wishes: string[]): Promise<void> {
  await db().update(santaMember).set({ wishes }).where(eq(santaMember.id, memberId))
}

export async function runDraw(groupId: string): Promise<boolean> {
  return db().transaction(async (tx) => {
    const [g] = await tx.select().from(santaGroup).where(eq(santaGroup.id, groupId)).for('update').limit(1)
    if (!g || g.drawnAt) return false
    const members = await tx.select({ id: santaMember.id }).from(santaMember).where(eq(santaMember.groupId, groupId))
    for (const [giver, target] of drawCircle(members)) await tx.update(santaMember).set({ targetId: target.id }).where(eq(santaMember.id, giver.id))
    await tx.update(santaGroup).set({ drawnAt: new Date() }).where(eq(santaGroup.id, groupId))
    return true
  })
}

export async function markRevealed(memberId: string): Promise<void> {
  await db().update(santaMember).set({ revealedAt: new Date() }).where(and(eq(santaMember.id, memberId), isNull(santaMember.revealedAt)))
}

export async function inviteByToken(token: string): Promise<{ group: SantaGroup; member: SantaMember; members: SantaMember[] } | null> {
  if (!/^[A-Za-z0-9_-]{22,40}$/.test(token)) return null
  const [member] = await db().select().from(santaMember).where(eq(santaMember.token, token)).limit(1)
  if (!member) return null
  const [group] = await db().select().from(santaGroup).where(eq(santaGroup.id, member.groupId)).limit(1)
  const members = await db().select().from(santaMember).where(eq(santaMember.groupId, member.groupId)).orderBy(asc(santaMember.createdAt))
  return group ? { group, member, members } : null
}

/**
 * Le copain accepte : la place est rattachée à son compte et à son chien. S'il n'a pas de chien
 * à ce nom, le profil est créé avec le prénom seulement (il le complète ensuite).
 */
export async function acceptInvite(memberId: string, userId: string, dogId: string | null, dogName: string): Promise<string> {
  return db().transaction(async (tx) => {
    let id = dogId
    if (id) {
      const [own] = await tx.select({ id: dog.id }).from(dog).where(and(eq(dog.id, id), eq(dog.userId, userId))).limit(1)
      id = own?.id ?? null
    }
    if (!id) [{ id }] = await tx.insert(dog).values({ userId, name: dogName }).returning({ id: dog.id })
    const [d] = await tx.select({ name: dog.name }).from(dog).where(eq(dog.id, id!)).limit(1)
    await tx.update(santaMember).set({ userId, dogId: id, dogName: d.name.slice(0, 30) }).where(and(eq(santaMember.id, memberId), isNull(santaMember.userId)))
    return id!
  })
}
