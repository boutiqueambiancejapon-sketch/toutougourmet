// @cdc V3 lot 3 — famille et maîtres, sans base : rôles et droits, fenêtre d'accès du dog sitter,
// semaine « chez qui », messages d'invitation. Testé par scripts/test-carnet.ts.

export type DogRole = 'proprietaire' | 'coproprietaire' | 'famille' | 'dogsitter'
export type InviteRole = Exclude<DogRole, 'proprietaire'>

export const ROLE: Record<DogRole, { label: string; rights: string[] }> = {
  proprietaire: { label: 'Propriétaire principal', rights: ['Tout modifier', 'Rappels santé', 'Inviter'] },
  coproprietaire: { label: 'Co-propriétaire', rights: ['Noter au carnet', 'Inviter', 'Changer la semaine'] },
  famille: { label: 'Famille', rights: ['Noter au carnet', 'Voir la ration'] },
  dogsitter: { label: 'Dog sitter', rights: ['Noter au carnet', 'Voir la ration'] },
}

export const INVITE_ROLES: InviteRole[] = ['coproprietaire', 'famille', 'dogsitter']

export function isInviteRole(v: unknown): v is InviteRole {
  return v === 'coproprietaire' || v === 'famille' || v === 'dogsitter'
}

/** Inviter, retirer un maître, dire chez qui est le chien */
export const canManage = (r: DogRole) => r === 'proprietaire' || r === 'coproprietaire'
/** Adresses : visibles des maîtres, jamais du dog sitter */
export const seesAddresses = (r: DogRole) => r !== 'dogsitter'

/** Garde la plus longue acceptée pour un dog sitter, en jours */
export const MAX_SITTING_DAYS = 62

export type Window = 'ouvert' | 'pas-encore' | 'fini'

/** Fenêtre d'accès : toujours ouverte sauf pour un dog sitter hors de ses dates. */
export function accessWindow(m: { role: DogRole; startsOn: string | null; endsOn: string | null }, today: string): Window {
  if (m.role !== 'dogsitter') return 'ouvert'
  if (m.startsOn && today < m.startsOn) return 'pas-encore'
  if (m.endsOn && today > m.endsOn) return 'fini'
  return 'ouvert'
}

export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10)
}

export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000)
}

/** Lundi de la semaine de `iso`, puis les 7 jours. */
export function weekOf(iso: string): string[] {
  const [y, m, d] = iso.split('-').map(Number)
  const dow = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7
  const monday = addDays(iso, -dow)
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i))
}

/** « Lun 21 » */
export function dayShort(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const wd = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('fr-FR', { weekday: 'short', timeZone: 'UTC' }).replace('.', '')
  return `${wd.charAt(0).toUpperCase()}${wd.slice(1)} ${d}`
}

/** « 26/12 » */
export function dayNum(iso: string): string {
  return `${iso.slice(8, 10)}/${iso.slice(5, 7)}`
}

export function memberDetail(m: { role: DogRole; startsOn: string | null; endsOn: string | null; place: string | null }, showPlace: boolean): string {
  const parts = [ROLE[m.role].label]
  if (showPlace && m.place) parts.push(m.place)
  if (m.role === 'dogsitter' && m.startsOn && m.endsOn) parts.push(`accès du ${dayNum(m.startsOn)} au ${dayNum(m.endsOn)}`)
  return parts.join(' · ')
}

export function inviteText(dogName: string, role: InviteRole, url: string): string {
  const what = role === 'dogsitter' ? `le carnet de ${dogName} pendant la garde` : `le carnet de ${dogName}`
  return `Rejoins ${what} sur Toutou Gourmet : tu notes ses repas et tu vois sa ration du jour. ${url}`
}

export function waHref(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export function mailHref(subject: string, body: string): string {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
