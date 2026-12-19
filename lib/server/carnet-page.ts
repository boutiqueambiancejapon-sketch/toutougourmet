import { alreadyGiven, isSlot, mealSlots, rationLeft } from '@/lib/compte/carnet'
import { addMonths, occurrences } from '@/lib/compte/rappels'
import { listDay } from './carnet'
import { carnetMembers, type DogAccess } from './dog-access'
import { listWeights } from './dogs'
import { dailyRation, getGamelle } from './gamelle'
import { listReminders } from './rappels'

// @cdc V3 lot 3 — données du carnet partagé du jour, communes à la page du compte et à la page du
// lien d'invitation : gestes notés, reste de la ration, prochains soins, membres.
export async function carnetData(access: DogAccess, today: string, deja: unknown) {
  const { dog, ownerId } = access
  const [entries, weights, gamelle, reminders, members] = await Promise.all([
    listDay(dog.id, today),
    listWeights(dog.id),
    getGamelle(dog.foodSlug),
    listReminders(ownerId, dog.id),
    carnetMembers(access),
  ])
  const ration = dailyRation({ ...dog, weightKg: weights[0]?.weightKg ?? dog.weightKg }, gamelle)
  const slots = mealSlots(ration?.meals)
  const left = rationLeft(ration?.grams ?? null, slots, entries)
  const already = typeof deja === 'string' && isSlot(deja, slots) ? alreadyGiven(entries, deja) : null
  const next = occurrences(reminders, today, addMonths(today, 3)).filter((o) => o.date >= today).slice(0, 2)
  return { entries, slots, left, already, next, members }
}

export type CarnetData = Awaited<ReturnType<typeof carnetData>>

export const NOTED: Record<string, string> = {
  repas: 'Repas noté.',
  friandise: 'Friandise notée, retirée des repas suivants.',
  promenade: 'Promenade notée.',
  soin: 'Soin noté.',
}

export function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const s = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
  return s.charAt(0).toUpperCase() + s.slice(1)
}
