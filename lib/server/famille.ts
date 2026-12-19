import { randomBytes } from 'node:crypto'
import { and, asc, eq, gte, inArray, isNull, lte } from 'drizzle-orm'
import { dog, dogMember, dogStay, type DogMember } from '@/db/schema'
import { addDays, type InviteRole } from '@/lib/compte/famille'
import { getDb } from './drizzle'

// @cdc V3 lot 3 — écritures de la page Famille et maîtres. L'appelant vérifie les droits avec
// lib/server/dog-access.ts (canManage) avant d'appeler ces fonctions.

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

/** Ligne du propriétaire principal, créée la première fois (adresse, jours de garde). */
export async function ensureOwnerRow(dogId: string, ownerId: string, name: string): Promise<DogMember> {
  const [found] = await db()
    .select()
    .from(dogMember)
    .where(and(eq(dogMember.dogId, dogId), eq(dogMember.role, 'proprietaire'), isNull(dogMember.revokedAt)))
    .limit(1)
  if (found) return found
  const [row] = await db().insert(dogMember).values({ dogId, name: name.slice(0, 40), role: 'proprietaire', userId: ownerId, createdBy: ownerId }).returning()
  return row
}

export interface InviteInput {
  name: string
  role: InviteRole
  startsOn: string | null
  endsOn: string | null
}

export async function createInvite(dogId: string, createdBy: string, input: InviteInput): Promise<DogMember> {
  const token = randomBytes(18).toString('base64url')
  const [row] = await db().insert(dogMember).values({ ...input, dogId, token, createdBy }).returning()
  if (input.role === 'dogsitter' && input.startsOn && input.endsOn) await setStays(dogId, row.id, input.startsOn, input.endsOn)
  return row
}

export async function revokeMember(dogId: string, memberId: string): Promise<void> {
  await db()
    .update(dogMember)
    .set({ revokedAt: new Date() })
    .where(and(eq(dogMember.id, memberId), eq(dogMember.dogId, dogId)))
  await db().delete(dogStay).where(and(eq(dogStay.dogId, dogId), eq(dogStay.memberId, memberId)))
}

/** Rattache le lien au compte connecté (le chien apparaît dans « Mes chiens »). */
export async function linkMember(memberId: string, userId: string): Promise<void> {
  await db().update(dogMember).set({ userId }).where(and(eq(dogMember.id, memberId), isNull(dogMember.userId)))
}

export async function setPlace(memberId: string, place: string | null, note: string | null): Promise<void> {
  await db().update(dogMember).set({ place, placeNote: note }).where(eq(dogMember.id, memberId))
}

/** Le chien est chez `memberId` du `from` au `to` inclus (remplace ce qui était prévu). */
export async function setStays(dogId: string, memberId: string, from: string, to: string): Promise<void> {
  const days: { dogId: string; day: string; memberId: string }[] = []
  for (let d = from; d <= to && days.length < 62; d = addDays(d, 1)) days.push({ dogId, day: d, memberId })
  if (!days.length) return
  await db()
    .insert(dogStay)
    .values(days)
    .onConflictDoUpdate({ target: [dogStay.dogId, dogStay.day], set: { memberId } })
}

/** Jours prévus entre `from` et `to` : jour → id du membre. */
export async function staysBetween(dogId: string, from: string, to: string): Promise<Map<string, string>> {
  try {
    const rows = await db()
      .select({ day: dogStay.day, memberId: dogStay.memberId })
      .from(dogStay)
      .where(and(eq(dogStay.dogId, dogId), gte(dogStay.day, from), lte(dogStay.day, to)))
    return new Map(rows.map((r) => [r.day, r.memberId]))
  } catch {
    return new Map()
  }
}

/** Chiens du même propriétaire et leurs maîtres, pour le tableau « Qui a quel chien ». */
export async function ownerDogsMembers(ownerId: string): Promise<{ dogs: { id: string; name: string }[]; members: DogMember[] }> {
  const dogs = await db().select({ id: dog.id, name: dog.name }).from(dog).where(eq(dog.userId, ownerId)).orderBy(asc(dog.createdAt))
  if (!dogs.length) return { dogs, members: [] }
  try {
    const members = await db()
      .select()
      .from(dogMember)
      .where(and(inArray(dogMember.dogId, dogs.map((d) => d.id)), isNull(dogMember.revokedAt)))
    return { dogs, members }
  } catch {
    return { dogs, members: [] }
  }
}
