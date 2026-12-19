import { and, eq } from 'drizzle-orm'
import sharp from 'sharp'
import { dog, dogPhoto } from '@/db/schema'
import { getDb } from './drizzle'

// @cdc compte V3 — photo du chien : réduite à 640 px carrés en WebP, une par chien, lue et écrite
// seulement par son maître (user_id vérifié à chaque appel).

const ID = /^[0-9a-f-]{36}$/i
export const PHOTO_MAX_BYTES = 6_000_000

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

/** Date de la photo (sert de version dans l'adresse), null sans photo ou si la table manque. */
export async function photoStamp(userId: string, dogId: string): Promise<number | null> {
  if (!ID.test(dogId)) return null
  const [row] = await db()
    .select({ at: dogPhoto.updatedAt })
    .from(dogPhoto)
    .where(and(eq(dogPhoto.dogId, dogId), eq(dogPhoto.userId, userId)))
    .limit(1)
    .catch(() => [])
  return row ? row.at.getTime() : null
}

export async function readPhoto(userId: string, dogId: string): Promise<Buffer | null> {
  if (!ID.test(dogId)) return null
  const [row] = await db()
    .select({ image: dogPhoto.image })
    .from(dogPhoto)
    .where(and(eq(dogPhoto.dogId, dogId), eq(dogPhoto.userId, userId)))
    .limit(1)
  return row?.image ?? null
}

/** Enregistre la photo ; false si le chien n'est pas au compte ou si le fichier n'est pas une image. */
export async function savePhoto(userId: string, dogId: string, file: Buffer): Promise<boolean> {
  if (!ID.test(dogId) || file.length === 0 || file.length > PHOTO_MAX_BYTES) return false
  const [owner] = await db().select({ id: dog.id }).from(dog).where(and(eq(dog.id, dogId), eq(dog.userId, userId))).limit(1)
  if (!owner) return false
  const image = await sharp(file, { limitInputPixels: 50_000_000 })
    .rotate()
    .resize(640, 640, { fit: 'cover', position: 'attention' })
    .webp({ quality: 80 })
    .toBuffer()
    .catch(() => null)
  if (!image) return false
  const now = new Date()
  await db()
    .insert(dogPhoto)
    .values({ dogId, userId, image, updatedAt: now })
    .onConflictDoUpdate({ target: dogPhoto.dogId, set: { image, updatedAt: now } })
  return true
}
