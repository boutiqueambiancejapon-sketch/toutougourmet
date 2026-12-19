import { and, asc, eq, gte, lt } from 'drizzle-orm'
import { dogLog } from '@/db/schema'
import { alreadyGiven, parisTime, type LogEntry, type LogInput } from '@/lib/compte/carnet'
import { getDb } from './drizzle'

// @cdc V3 lot 3 — carnet partagé d'un chien. Ces fonctions ne vérifient pas l'accès : l'appelant
// passe par lib/server/dog-access.ts (maître, membre de la famille ou lien d'invitation valide).

function db() {
  const d = getDb()
  if (!d) throw new Error('DATABASE_URL manquant')
  return d
}

function toEntry(r: typeof dogLog.$inferSelect): LogEntry {
  return {
    id: r.id,
    userId: r.userId,
    authorName: r.authorName,
    kind: r.kind,
    slot: r.slot,
    grams: r.grams,
    minutes: r.minutes,
    label: r.label,
    time: parisTime(r.createdAt),
  }
}

/** Gestes notés ce jour-là, du plus ancien au plus récent. Liste vide si la table manque encore. */
export async function listDay(dogId: string, day: string): Promise<LogEntry[]> {
  try {
    const rows = await db().select().from(dogLog).where(and(eq(dogLog.dogId, dogId), eq(dogLog.day, day))).orderBy(asc(dogLog.createdAt))
    return rows.map(toEntry)
  } catch {
    return []
  }
}

export type { LogInput }

export type AddResult = { ok: true } | { ok: false; already: LogEntry }

/** Ajoute un geste ; refuse un repas déjà donné sur le même créneau ce jour-là. */
export async function addLog(dogId: string, day: string, author: { userId: string | null; name: string }, input: LogInput): Promise<AddResult> {
  if (input.kind === 'repas' && input.slot) {
    const already = alreadyGiven(await listDay(dogId, day), input.slot)
    if (already) return { ok: false, already }
  }
  await db().insert(dogLog).values({ ...input, dogId, day, userId: author.userId, authorName: author.name.slice(0, 40) })
  return { ok: true }
}

/** Retire un geste noté ce jour-là (erreur de saisie). */
export async function deleteLog(dogId: string, day: string, id: string): Promise<void> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return
  await db().delete(dogLog).where(and(eq(dogLog.id, id), eq(dogLog.dogId, dogId), eq(dogLog.day, day)))
}

export interface WalkStat {
  name: string
  walks: number
  minutes: number
  longest: number
}

/** Promenades du mois par personne, de la plus active à la moins active. */
export async function walksOfMonth(dogId: string, monthStart: string, nextMonth: string): Promise<WalkStat[]> {
  try {
    const rows = await db()
      .select({ name: dogLog.authorName, minutes: dogLog.minutes })
      .from(dogLog)
      .where(and(eq(dogLog.dogId, dogId), eq(dogLog.kind, 'promenade'), gte(dogLog.day, monthStart), lt(dogLog.day, nextMonth)))
    const by = new Map<string, WalkStat>()
    for (const r of rows) {
      const s = by.get(r.name) ?? { name: r.name, walks: 0, minutes: 0, longest: 0 }
      s.walks += 1
      s.minutes += r.minutes ?? 0
      s.longest = Math.max(s.longest, r.minutes ?? 0)
      by.set(r.name, s)
    }
    return [...by.values()].sort((a, b) => b.walks - a.walks || b.minutes - a.minutes)
  } catch {
    return []
  }
}
