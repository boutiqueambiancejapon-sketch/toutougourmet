// @cdc V3 lot 3 — rappels et soins : logique pure (types, dates, occurrences sur douze mois).
// Les dates viennent du maître. Aucun calendrier de soin suggéré : la fréquence est la sienne.

export const REMINDER_KINDS = ['antiparasitaire', 'vermifuge', 'vaccin', 'toilettage', 'autre'] as const
export type ReminderKind = (typeof REMINDER_KINDS)[number]

export const KIND_LABEL: Record<ReminderKind, string> = {
  antiparasitaire: 'Antiparasitaire',
  vermifuge: 'Vermifuge',
  vaccin: 'Vaccin',
  toilettage: 'Toilettage',
  autre: 'Autre soin',
}

/** Pastille de couleur (jetons de la charte) */
export const KIND_DOT: Record<ReminderKind, string> = {
  antiparasitaire: 'bg-orange',
  vermifuge: 'bg-amber-ink',
  vaccin: 'bg-green-strong',
  toilettage: 'bg-ink-3',
  autre: 'bg-blue-ink',
}

export const REPEAT_CHOICES = [
  { value: '', label: 'Une seule fois' },
  { value: '1', label: 'Tous les mois' },
  { value: '3', label: 'Tous les 3 mois' },
  { value: '6', label: 'Tous les 6 mois' },
  { value: '12', label: 'Tous les ans' },
] as const

export interface ReminderRow {
  id: string
  kind: ReminderKind
  label: string
  note: string | null
  dueOn: string
  everyMonths: number | null
  email: boolean
}

export interface Occurrence {
  reminder: ReminderRow
  date: string
}

export function isKind(v: unknown): v is ReminderKind {
  return typeof v === 'string' && (REMINDER_KINDS as readonly string[]).includes(v)
}

/** Ajoute n mois à une date AAAA-MM-JJ, en restant sur le dernier jour du mois si besoin. */
export function addMonths(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  const total = y * 12 + (m - 1) + n
  const ny = Math.floor(total / 12)
  const nm = total % 12
  const last = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate()
  const day = Math.min(d, last)
  return `${ny}-${String(nm + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function addDays(iso: string, n: number): string {
  const t = Date.parse(`${iso}T12:00:00Z`) + n * 86_400_000
  return new Date(t).toISOString().slice(0, 10)
}

/** Prochaine échéance à partir de « from » : une date passée d'un rappel répété avance d'un cycle. */
export function nextDue(r: Pick<ReminderRow, 'dueOn' | 'everyMonths'>, from: string): string {
  let d = r.dueOn
  if (!r.everyMonths) return d
  let guard = 0
  while (d < from && guard++ < 600) d = addMonths(d, r.everyMonths)
  return d
}

/** Échéances entre from (inclus) et to (exclu), triées par date. Un rappel unique passé reste visible jusqu'à 30 jours. */
export function occurrences(rows: ReminderRow[], from: string, to: string): Occurrence[] {
  const out: Occurrence[] = []
  for (const r of rows) {
    if (!r.everyMonths) {
      if (r.dueOn >= addDays(from, -30) && r.dueOn < to) out.push({ reminder: r, date: r.dueOn })
      continue
    }
    let d = nextDue(r, from)
    while (d < to) {
      out.push({ reminder: r, date: d })
      d = addMonths(d, r.everyMonths)
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date) || a.reminder.label.localeCompare(b.reminder.label))
}

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
const MONTHS_LONG = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']

export function dayMonth(iso: string): { day: string; month: string } {
  const [, m, d] = iso.split('-')
  return { day: d, month: MONTHS[Number(m) - 1] }
}

export function monthLabel(iso: string): string {
  return MONTHS_LONG[Number(iso.slice(5, 7)) - 1]
}

export function monthShort(index: number): string {
  return MONTHS[index]
}

export function repeatLabel(everyMonths: number | null): string {
  return REPEAT_CHOICES.find((c) => c.value === String(everyMonths ?? ''))?.label ?? `Tous les ${everyMonths} mois`
}

/** Jours entre deux dates AAAA-MM-JJ */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86_400_000)
}

/**
 * Soin à proposer sur l'accueil du chien juste après sa création : le vaccin d'abord, puis
 * l'antiparasitaire, seulement s'il n'a encore aucun rappel de ce type. `skipped` : soins passés
 * par « Plus tard » pendant cette visite.
 */
export function careToPrompt(rows: Pick<ReminderRow, 'kind'>[], skipped: readonly string[] = []): 'vaccin' | 'antiparasitaire' | null {
  for (const kind of ['vaccin', 'antiparasitaire'] as const) if (!skipped.includes(kind) && !rows.some((r) => r.kind === kind)) return kind
  return null
}

/** Le bloc des soins reste proposé 7 jours après la création du chien. */
export const CARE_PROMPT_DAYS = 7
