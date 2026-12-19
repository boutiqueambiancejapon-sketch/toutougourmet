import { and, asc, eq } from 'drizzle-orm'
import { dog, dogReminder } from '@/db/schema'
import { isKind, type ReminderRow } from '@/lib/compte/rappels'
import { getDb } from './drizzle'

// @cdc V3 lot 3 — rappels et soins d'un chien. Chaque lecture et écriture vérifie que le chien
// appartient au compte (user_id) : un identifiant seul ne donne accès à rien.

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

const COLS = {
  id: dogReminder.id,
  kind: dogReminder.kind,
  label: dogReminder.label,
  note: dogReminder.note,
  dueOn: dogReminder.dueOn,
  everyMonths: dogReminder.everyMonths,
  email: dogReminder.email,
}

async function ownsDog(userId: string, dogId: string): Promise<boolean> {
  if (!/^[0-9a-f-]{36}$/i.test(dogId)) return false
  const [row] = await db().select({ id: dog.id }).from(dog).where(and(eq(dog.id, dogId), eq(dog.userId, userId))).limit(1)
  return Boolean(row)
}

export async function listReminders(userId: string, dogId: string): Promise<ReminderRow[]> {
  if (!(await ownsDog(userId, dogId))) return []
  try {
    const rows = await db().select(COLS).from(dogReminder).where(eq(dogReminder.dogId, dogId)).orderBy(asc(dogReminder.dueOn))
    return rows.map((r) => ({ ...r, kind: isKind(r.kind) ? r.kind : 'autre' }))
  } catch {
    // Table absente tant que la migration 0023 n'est pas passée : la page reste lisible.
    return []
  }
}

export interface ReminderInput {
  kind: ReminderRow['kind']
  label: string
  note: string | null
  dueOn: string
  everyMonths: number | null
  email: boolean
}

export async function addReminder(userId: string, dogId: string, input: ReminderInput): Promise<boolean> {
  if (!(await ownsDog(userId, dogId))) return false
  await db().insert(dogReminder).values({ ...input, dogId, userId })
  return true
}

export async function deleteReminder(userId: string, dogId: string, id: string): Promise<void> {
  if (!(await ownsDog(userId, dogId)) || !/^[0-9a-f-]{36}$/i.test(id)) return
  await db().delete(dogReminder).where(and(eq(dogReminder.id, id), eq(dogReminder.dogId, dogId)))
}

export async function setReminderEmail(userId: string, dogId: string, id: string, email: boolean): Promise<void> {
  if (!(await ownsDog(userId, dogId)) || !/^[0-9a-f-]{36}$/i.test(id)) return
  await db().update(dogReminder).set({ email }).where(and(eq(dogReminder.id, id), eq(dogReminder.dogId, dogId)))
}

