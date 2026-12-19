import { and, asc, eq, inArray, isNull } from 'drizzle-orm'
import { dog, dogMember, user, type Dog, type DogMember } from '@/db/schema'
import { firstName } from '@/lib/compte/carnet'
import { accessWindow, memberDetail, seesAddresses, type DogRole } from '@/lib/compte/famille'
import { todayIso } from './dog-form'
import { getDb } from './drizzle'
import { getDog } from './dogs'

// @cdc V3 lot 3 — qui peut ouvrir quoi pour un chien. Le maître qui a créé le profil est le
// propriétaire principal. Les autres passent par app.dog_member : avec leur compte (user_id), ou
// par le lien d'invitation (jeton) sans mot de passe. Un dog sitter n'a accès qu'entre ses dates ;
// une ligne retirée (revoked_at) n'ouvre plus rien.

export type { DogRole }

export interface DogAccess {
  dog: Dog
  role: DogRole
  /** Compte du propriétaire principal : rappels, ration et photo restent rattachés à lui */
  ownerId: string
  /** Ligne app.dog_member de la personne (null pour le propriétaire sans ligne) */
  memberId: string | null
}

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

const UUID = /^[0-9a-f-]{36}$/i

async function dogById(dogId: string): Promise<Dog | null> {
  const [row] = await db().select({ userId: dog.userId }).from(dog).where(eq(dog.id, dogId)).limit(1)
  return row ? getDog(row.userId, dogId) : null
}

/** Lignes actives d'un chien (table absente avant la migration 0026 : liste vide). */
export async function listMembers(dogId: string): Promise<DogMember[]> {
  try {
    return await db().select().from(dogMember).where(and(eq(dogMember.dogId, dogId), isNull(dogMember.revokedAt))).orderBy(asc(dogMember.createdAt))
  } catch {
    return []
  }
}

export async function dogAccess(userId: string, dogId: string): Promise<DogAccess | null> {
  if (!UUID.test(dogId)) return null
  const owned = await getDog(userId, dogId)
  const members = await listMembers(dogId)
  if (owned) {
    const own = members.find((m) => m.role === 'proprietaire')
    return { dog: owned, role: 'proprietaire', ownerId: owned.userId, memberId: own?.id ?? null }
  }
  const m = members.find((x) => x.userId === userId && x.role !== 'proprietaire')
  if (!m || accessWindow(m, todayIso()) !== 'ouvert') return null
  const d = await dogById(dogId)
  return d ? { dog: d, role: m.role, ownerId: d.userId, memberId: m.id } : null
}

export interface TokenAccess {
  access: DogAccess | null
  member: DogMember
  window: ReturnType<typeof accessWindow>
  dogName: string
}

/** Lien d'invitation : la ligne et, si la fenêtre est ouverte, l'accès au carnet. */
export async function tokenAccess(token: string): Promise<TokenAccess | null> {
  if (!/^[A-Za-z0-9_-]{22,40}$/.test(token)) return null
  let m: DogMember | undefined
  try {
    ;[m] = await db().select().from(dogMember).where(and(eq(dogMember.token, token), isNull(dogMember.revokedAt))).limit(1)
  } catch {
    return null
  }
  if (!m) return null
  const d = await dogById(m.dogId)
  if (!d) return null
  const window = accessWindow(m, todayIso())
  const access = window === 'ouvert' ? { dog: d, role: m.role, ownerId: d.userId, memberId: m.id } : null
  return { access, member: m, window, dogName: d.name }
}

/** Chiens confiés à ce compte par d'autres maîtres (fenêtre ouverte), avec le rôle. */
export async function listSharedDogs(userId: string): Promise<{ dog: Dog; role: DogRole }[]> {
  let rows: DogMember[] = []
  try {
    rows = await db().select().from(dogMember).where(and(eq(dogMember.userId, userId), isNull(dogMember.revokedAt)))
  } catch {
    return []
  }
  const today = todayIso()
  const open = rows.filter((m) => m.role !== 'proprietaire' && accessWindow(m, today) === 'ouvert')
  if (!open.length) return []
  const dogs = await db().select({ id: dog.id, userId: dog.userId }).from(dog).where(inArray(dog.id, open.map((m) => m.dogId)))
  const out: { dog: Dog; role: DogRole }[] = []
  for (const m of open) {
    const owner = dogs.find((d) => d.id === m.dogId)
    if (!owner || owner.userId === userId) continue
    const full = await getDog(owner.userId, m.dogId)
    if (full) out.push({ dog: full, role: m.role })
  }
  return out
}

export async function ownerFirstName(userId: string): Promise<string> {
  const [row] = await db().select({ name: user.name }).from(user).where(eq(user.id, userId)).limit(1)
  return firstName(row?.name)
}

/** Personnes qui peuvent noter dans le carnet du chien, vues par `viewer`. */
export async function carnetMembers(access: DogAccess): Promise<{ key: string; name: string; detail: string }[]> {
  const members = await listMembers(access.dog.id)
  const showPlace = seesAddresses(access.role)
  const out = members.map((m) => ({ key: m.id, name: m.name, detail: memberDetail(m, showPlace) }))
  if (!members.some((m) => m.role === 'proprietaire')) {
    out.unshift({ key: access.ownerId, name: await ownerFirstName(access.ownerId), detail: memberDetail({ role: 'proprietaire', startsOn: null, endsOn: null, place: null }, false) })
  }
  return out
}
