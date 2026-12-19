import { eq } from 'drizzle-orm'
import { user } from '@/db/schema'
import { firstName } from '@/lib/compte/carnet'
import { getDb } from './drizzle'
import type { Dog } from '@/db/schema'
import { getDog } from './dogs'

// @cdc V3 lot 3 — qui peut ouvrir quoi pour un chien. Le maître qui a créé le profil est le
// propriétaire principal. Les autres rôles (co-propriétaire, famille, dog sitter) arrivent avec la
// page « Famille et maîtres ».

export type DogRole = 'proprietaire' | 'coproprietaire' | 'famille' | 'dogsitter'

export interface DogAccess {
  dog: Dog
  role: DogRole
  /** Compte du propriétaire principal : rappels, ration et photo restent rattachés à lui */
  ownerId: string
}

export async function dogAccess(userId: string, dogId: string): Promise<DogAccess | null> {
  const dog = await getDog(userId, dogId)
  return dog ? { dog, role: 'proprietaire', ownerId: dog.userId } : null
}

const ROLE_LINE: Record<DogRole, string> = {
  proprietaire: 'Propriétaire · peut tout noter',
  coproprietaire: 'Co-propriétaire · peut tout noter',
  famille: 'Famille · note repas et friandises',
  dogsitter: 'Dog sitter · note les repas pendant la garde',
}

/** Personnes qui peuvent noter dans le carnet du chien. */
export async function carnetMembers(access: DogAccess): Promise<{ key: string; name: string; detail: string }[]> {
  const owner = await ownerName(access.ownerId)
  return [{ key: access.ownerId, name: owner, detail: ROLE_LINE.proprietaire }]
}

async function ownerName(userId: string): Promise<string> {
  const d = getDb()
  if (!d) return 'Propriétaire'
  const [row] = await d.select({ name: user.name }).from(user).where(eq(user.id, userId)).limit(1)
  return firstName(row?.name)
}
