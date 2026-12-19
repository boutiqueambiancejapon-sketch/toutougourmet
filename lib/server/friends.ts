import { randomBytes } from 'node:crypto'
import { and, asc, eq, inArray, isNull, or } from 'drizzle-orm'
import { dog, dogFriend, user, type DogFriend } from '@/db/schema'
import { firstName } from '@/lib/compte/carnet'
import { getBreedBySlug } from '@/data/breeds'
import { getDb } from './drizzle'

// @cdc V3 lot 5 — copains du chien : lectures et écritures. L'appelant vérifie que le chien est à lui.
// Un copain voit le prénom, la race, le prénom du maître et le jour d'anniversaire, rien d'autre.

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

const newToken = () => randomBytes(18).toString('base64url')
export const FRIEND_PENDING_MAX = 10

export interface FriendCard {
  linkId: string
  dogId: string
  name: string
  breed: string | null
  owner: string
  /** Date de naissance donnée par le maître (null si inconnue ou estimée à partir d'un âge) */
  birthDate: string | null
}

export interface FriendsView {
  friends: FriendCard[]
  pending: DogFriend[]
}

export async function friendsOf(dogId: string): Promise<FriendsView> {
  let rows: DogFriend[]
  try {
    rows = await db().select().from(dogFriend).where(or(eq(dogFriend.dogId, dogId), eq(dogFriend.friendDogId, dogId))).orderBy(asc(dogFriend.createdAt))
  } catch {
    return { friends: [], pending: [] }
  }
  const pending = rows.filter((r) => !r.friendDogId && r.dogId === dogId)
  const links = rows.filter((r) => r.friendDogId)
  const otherId = (r: DogFriend) => (r.dogId === dogId ? r.friendDogId! : r.dogId)
  const ids = [...new Set(links.map(otherId))]
  if (!ids.length) return { friends: [], pending }
  const dogs = await db()
    .select({ id: dog.id, name: dog.name, breedSlug: dog.breedSlug, birthDate: dog.birthDate, estimated: dog.birthDateEstimated, owner: user.name })
    .from(dog)
    .innerJoin(user, eq(user.id, dog.userId))
    .where(inArray(dog.id, ids))
  const seen = new Set<string>()
  const friends: FriendCard[] = []
  for (const r of links) {
    const d = dogs.find((x) => x.id === otherId(r))
    if (!d || seen.has(d.id)) continue
    seen.add(d.id)
    friends.push({
      linkId: r.id,
      dogId: d.id,
      name: d.name,
      breed: d.breedSlug ? (getBreedBySlug(d.breedSlug)?.name ?? null) : null,
      owner: firstName(d.owner),
      birthDate: d.estimated ? null : d.birthDate,
    })
  }
  return { friends, pending }
}

export async function createFriendInvite(dogId: string, invitedName: string | null): Promise<DogFriend | null> {
  const open = await db().select({ id: dogFriend.id }).from(dogFriend).where(and(eq(dogFriend.dogId, dogId), isNull(dogFriend.friendDogId)))
  if (open.length >= FRIEND_PENDING_MAX) return null
  const [row] = await db().insert(dogFriend).values({ dogId, invitedName, token: newToken() }).returning()
  return row
}

/** Retire un copain ou une invitation : la ligne doit toucher le chien `dogId`. */
export async function removeFriendLink(dogId: string, linkId: string): Promise<void> {
  if (!/^[0-9a-f-]{36}$/i.test(linkId)) return
  await db().delete(dogFriend).where(and(eq(dogFriend.id, linkId), or(eq(dogFriend.dogId, dogId), eq(dogFriend.friendDogId, dogId))))
}

export interface FriendInvite {
  link: DogFriend
  dogName: string
  ownerId: string
  owner: string
}

export async function friendInviteByToken(token: string): Promise<FriendInvite | null> {
  if (!/^[A-Za-z0-9_-]{22,40}$/.test(token)) return null
  try {
    const [row] = await db()
      .select({ link: dogFriend, dogName: dog.name, ownerId: dog.userId, owner: user.name })
      .from(dogFriend)
      .innerJoin(dog, eq(dog.id, dogFriend.dogId))
      .innerJoin(user, eq(user.id, dog.userId))
      .where(eq(dogFriend.token, token))
      .limit(1)
    return row ? { link: row.link, dogName: row.dogName, ownerId: row.ownerId, owner: firstName(row.owner) } : null
  } catch {
    return null
  }
}

/**
 * L'invité accepte avec un de ses chiens, ou crée le profil de son chien avec son prénom.
 * Déjà copains dans l'autre sens : l'invitation est retirée, rien n'est doublé. Renvoie le chien de l'invité.
 */
export async function acceptFriendInvite(linkId: string, inviterDogId: string, userId: string, dogId: string | null, newName: string): Promise<string> {
  return db().transaction(async (tx) => {
    let id = dogId
    if (id) {
      const [own] = await tx.select({ id: dog.id }).from(dog).where(and(eq(dog.id, id), eq(dog.userId, userId))).limit(1)
      id = own?.id ?? null
    }
    if (!id) [{ id }] = await tx.insert(dog).values({ userId, name: newName }).returning({ id: dog.id })
    const known = await tx
      .select({ id: dogFriend.id })
      .from(dogFriend)
      .where(or(and(eq(dogFriend.dogId, inviterDogId), eq(dogFriend.friendDogId, id!)), and(eq(dogFriend.dogId, id!), eq(dogFriend.friendDogId, inviterDogId))))
      .limit(1)
    if (known.length) await tx.delete(dogFriend).where(eq(dogFriend.id, linkId))
    else await tx.update(dogFriend).set({ friendDogId: id, acceptedAt: new Date() }).where(and(eq(dogFriend.id, linkId), isNull(dogFriend.friendDogId)))
    return id!
  })
}
