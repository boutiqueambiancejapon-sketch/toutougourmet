import { SITE_URL } from '@/lib/i18n/config'
import { canManage, seesAddresses, weekOf, type DogRole } from '@/lib/compte/famille'
import { walksOfMonth } from './carnet'
import { listMembers, ownerFirstName, type DogAccess } from './dog-access'
import { ensureOwnerRow, ownerDogsMembers, staysBetween } from './famille'

// @cdc V3 lot 3 — données de la page Famille et maîtres, déjà filtrées selon le rôle de la
// personne qui regarde (adresses jamais montrées au dog sitter, liens et tableau aux gérants).

export const inviteUrl = (token: string) => `${SITE_URL}/carnet/${token}`

export async function famillePageData(access: DogAccess, viewerId: string, today: string) {
  const manager = canManage(access.role)
  const ownerName = await ownerFirstName(access.ownerId)
  if (manager) await ensureOwnerRow(access.dog.id, access.ownerId, ownerName)
  const members = await listMembers(access.dog.id)
  const owner = members.find((m) => m.role === 'proprietaire')
  const days = weekOf(today)
  const stays = await staysBetween(access.dog.id, days[0], days[6])
  const nameOf = new Map(members.map((m) => [m.id, m.name]))
  const week = days.map((day) => {
    const id = stays.get(day)
    return { day, name: (id && nameOf.get(id)) || owner?.name || ownerName, planned: Boolean(id) }
  })
  const showPlaces = seesAddresses(access.role)
  const places = showPlaces ? members.filter((m) => m.place).map((m) => ({ id: m.id, name: m.name, place: m.place as string, note: m.placeNote })) : []
  const mine = members.find((m) => (access.role === 'proprietaire' ? m.role === 'proprietaire' : m.userId === viewerId))

  let matrix: { dogs: { id: string; name: string }[]; rows: { name: string; roles: Record<string, DogRole> }[] } | null = null
  if (manager) {
    const all = await ownerDogsMembers(access.ownerId)
    const rows = new Map<string, Record<string, DogRole>>()
    for (const m of all.members) rows.set(m.name, { ...(rows.get(m.name) ?? {}), [m.dogId]: m.role })
    if (!all.members.some((m) => m.role === 'proprietaire' && m.dogId === access.dog.id)) rows.set(ownerName, { ...(rows.get(ownerName) ?? {}), [access.dog.id]: 'proprietaire' })
    matrix = { dogs: all.dogs, rows: [...rows].map(([name, roles]) => ({ name, roles })) }
  }

  const [y, m] = today.split('-').map(Number)
  const next = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`
  const walks = await walksOfMonth(access.dog.id, `${today.slice(0, 7)}-01`, next)
  const drawNames = [...new Set((members.length ? members : [{ name: ownerName, role: 'proprietaire' as const }]).filter((x) => x.role !== 'dogsitter').map((x) => x.name))]
  const people = members.map((x) => ({ id: x.id, name: x.name }))
  const sitters = members.filter((x) => x.role === 'dogsitter' && x.startsOn && x.endsOn)
  const places3 = new Set(members.map((x) => x.place).filter(Boolean)).size

  return { manager, members, week, showPlaces, places, mine, matrix, walks, drawNames, people, sitters, places3, ownerName: owner?.name ?? ownerName }
}
