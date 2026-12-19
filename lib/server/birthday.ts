import { and, desc, eq, inArray, sql } from 'drizzle-orm'
import { birthdayMessage, dog, dogBirthday, user, type BirthdayMessage, type DogBirthday } from '@/db/schema'
import { birthdaySlug } from '@/lib/compte/anniversaire'
import { firstName } from '@/lib/compte/carnet'
import { getBreedBySlug } from '@/data/breeds'
import { getDb } from './drizzle'

// @cdc V3 lot 5 — anniversaire du chien : page, liste d'envies, livre d'or. L'appelant vérifie que
// le chien est à lui pour toute écriture du maître. La page publique ne montre que le prénom, la race,
// l'âge fêté, le jour, le prénom du maître et ce qu'il a écrit lui-même.

export const MESSAGES_MAX = 60

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

/** Page d'anniversaire du chien, créée à la première visite (ou par l'e-mail J-7). Null si la table manque. */
export async function ensureBirthday(dogId: string, dogName: string): Promise<DogBirthday | null> {
  try {
    const [found] = await db().select().from(dogBirthday).where(eq(dogBirthday.dogId, dogId)).limit(1)
    if (found) return found
    for (let i = 0; i < 4; i++) {
      const [row] = await db().insert(dogBirthday).values({ dogId, slug: birthdaySlug(dogName) }).onConflictDoNothing().returning()
      if (row) return row
      const [again] = await db().select().from(dogBirthday).where(eq(dogBirthday.dogId, dogId)).limit(1)
      if (again) return again
    }
    return null
  } catch {
    return null
  }
}

export async function updateBirthday(dogId: string, patch: Partial<Pick<DogBirthday, 'party' | 'wishes' | 'email'>>): Promise<void> {
  await db().update(dogBirthday).set(patch).where(eq(dogBirthday.dogId, dogId))
}

export interface PublicBirthday {
  page: DogBirthday
  dogId: string
  name: string
  breed: string | null
  owner: string
  birthDate: string
}

export async function birthdayBySlug(slug: string): Promise<PublicBirthday | null> {
  try {
    const [row] = await db()
      .select({ page: dogBirthday, dogId: dog.id, name: dog.name, breedSlug: dog.breedSlug, birthDate: dog.birthDate, estimated: dog.birthDateEstimated, owner: user.name })
      .from(dogBirthday)
      .innerJoin(dog, eq(dog.id, dogBirthday.dogId))
      .innerJoin(user, eq(user.id, dog.userId))
      .where(eq(dogBirthday.slug, slug))
      .limit(1)
    if (!row || !row.birthDate || row.estimated) return null
    return { page: row.page, dogId: row.dogId, name: row.name, breed: row.breedSlug ? (getBreedBySlug(row.breedSlug)?.name ?? null) : null, owner: firstName(row.owner), birthDate: row.birthDate }
  } catch {
    return null
  }
}

/** Adresse de la page des chiens qui en ont une (pour les copains). */
export async function birthdaySlugs(dogIds: string[]): Promise<Map<string, string>> {
  if (!dogIds.length) return new Map()
  try {
    const rows = await db().select({ dogId: dogBirthday.dogId, slug: dogBirthday.slug }).from(dogBirthday).where(inArray(dogBirthday.dogId, dogIds))
    return new Map(rows.map((r) => [r.dogId, r.slug]))
  } catch {
    return new Map()
  }
}

export async function listMessages(dogId: string): Promise<BirthdayMessage[]> {
  try {
    return await db().select().from(birthdayMessage).where(eq(birthdayMessage.dogId, dogId)).orderBy(desc(birthdayMessage.createdAt)).limit(MESSAGES_MAX)
  } catch {
    return []
  }
}

/** Un mot de plus au livre d'or ; false si le livre est plein. */
export async function addMessage(dogId: string, fromDog: string, fromOwner: string | null, body: string): Promise<boolean> {
  const [{ n }] = await db().select({ n: sql<number>`count(*)::int` }).from(birthdayMessage).where(eq(birthdayMessage.dogId, dogId))
  if (n >= MESSAGES_MAX) return false
  await db().insert(birthdayMessage).values({ dogId, fromDog, fromOwner, body })
  return true
}

export async function deleteMessage(dogId: string, id: string): Promise<void> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return
  await db().delete(birthdayMessage).where(and(eq(birthdayMessage.id, id), eq(birthdayMessage.dogId, dogId)))
}
