// @cdc V3 lot 3 — calculs du carnet partagé, sans base : créneaux des repas selon la ration,
// reste du jour friandises comprises, repas déjà donné. Testé par scripts/test-carnet.ts.

export type LogKind = 'repas' | 'friandise' | 'promenade' | 'soin'
export type MealSlot = 'matin' | 'midi' | 'gouter' | 'soir'

export interface LogEntry {
  id: string
  userId: string | null
  authorName: string
  kind: LogKind
  slot: MealSlot | null
  grams: number | null
  minutes: number | null
  label: string | null
  /** Heure à Paris, « 7 h 40 » */
  time: string
}

export const SLOT_LABEL: Record<MealSlot, string> = { matin: 'du matin', midi: 'du midi', gouter: 'du goûter', soir: 'du soir' }
/** Heure indicative d'un repas pas encore donné */
export const SLOT_HOUR: Record<MealSlot, string> = { matin: '8 h', midi: '12 h', gouter: '16 h', soir: '19 h' }

export const KIND_CHOICES: { value: LogKind; label: string }[] = [
  { value: 'repas', label: 'Repas' },
  { value: 'friandise', label: 'Friandise' },
  { value: 'promenade', label: 'Promenade' },
  { value: 'soin', label: 'Soin' },
]

export function isLogKind(v: unknown): v is LogKind {
  return v === 'repas' || v === 'friandise' || v === 'promenade' || v === 'soin'
}

/** Créneaux des repas du jour : 2 repas par défaut (matin, soir), 3 ou 4 pour un chiot. */
export function mealSlots(meals: number | null | undefined): MealSlot[] {
  if (meals && meals >= 4) return ['matin', 'midi', 'gouter', 'soir']
  if (meals === 3) return ['matin', 'midi', 'soir']
  return ['matin', 'soir']
}

export function isSlot(v: unknown, slots: MealSlot[]): v is MealSlot {
  return typeof v === 'string' && (slots as string[]).includes(v)
}

/** Repas déjà noté aujourd'hui sur ce créneau (le premier), sinon null. */
export function alreadyGiven(entries: LogEntry[], slot: MealSlot): LogEntry | null {
  return entries.find((e) => e.kind === 'repas' && e.slot === slot) ?? null
}

export interface RationLeft {
  /** Ration du jour en grammes, null sans poids */
  total: number | null
  meals: number
  treats: number
  left: number | null
  /** Créneaux pas encore donnés, dans l'ordre de la journée */
  todo: MealSlot[]
  /** Grammes proposés pour chaque repas restant (reste réparti à parts égales) */
  perMeal: number | null
}

export function rationLeft(total: number | null, slots: MealSlot[], entries: LogEntry[]): RationLeft {
  const meals = entries.filter((e) => e.kind === 'repas').reduce((s, e) => s + (e.grams ?? 0), 0)
  const treats = entries.filter((e) => e.kind === 'friandise').reduce((s, e) => s + (e.grams ?? 0), 0)
  const todo = slots.filter((s) => !alreadyGiven(entries, s))
  const left = total == null ? null : Math.max(0, Math.round(total - meals - treats))
  const perMeal = left == null || !todo.length ? null : Math.round(left / todo.length)
  return { total: total == null ? null : Math.round(total), meals, treats, left, todo, perMeal }
}

/** Phrase du fil : « Léa a donné le repas du matin » */
export function entryTitle(e: Pick<LogEntry, 'authorName' | 'kind' | 'slot' | 'label'>): string {
  const who = e.authorName
  if (e.kind === 'repas') return `${who} a donné le repas ${e.slot ? SLOT_LABEL[e.slot] : ''}`.trim()
  if (e.kind === 'friandise') return `${who} a donné une friandise`
  if (e.kind === 'promenade') return `${who} a fait la promenade`
  return `${who} a noté un soin`
}

export function entryDetail(e: Pick<LogEntry, 'kind' | 'grams' | 'minutes' | 'label'>): string {
  const parts: string[] = []
  if (e.kind === 'soin') return e.label ?? ''
  if (e.kind === 'promenade') {
    if (e.minutes) parts.push(`${e.minutes} min`)
    if (e.label) parts.push(e.label)
    return parts.join(' · ')
  }
  if (e.label) parts.push(e.label)
  if (e.grams) parts.push(`${e.grams} g`)
  if (e.kind === 'friandise' && e.grams) parts.push('retirés des repas suivants')
  return parts.join(' · ')
}

/** Heure à Paris d'un horodatage, au format « 7 h 40 » ou « 16 h ». */
export function parisTime(d: Date): string {
  const [h, m] = d.toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }).split(':')
  return m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`
}

export interface LogInput {
  kind: LogKind
  slot: MealSlot | null
  grams: number | null
  minutes: number | null
  label: string | null
}

export function firstName(name: string | null | undefined): string {
  return (name ?? '').trim().split(/\s+/)[0]?.slice(0, 40) || 'Un maître'
}

/** Lit et valide un geste du formulaire ; null + erreurs si invalide. */
export function parseLog(form: FormData, meals: number | null): { input: LogInput | null; errors: Record<string, string> } {
  const kind = form.get('kind')
  const slots = mealSlots(meals)
  const slot = form.get('slot')
  const grams = Math.round(Number(form.get('grams') || 0))
  const minutes = Math.round(Number(form.get('minutes') || 0))
  const label = String(form.get('label') ?? '').trim().slice(0, 60)
  const errors: Record<string, string> = {}
  if (!isLogKind(kind)) return { input: null, errors: { kind: 'Choisis ce que tu notes.' } }
  if (kind === 'repas' && !isSlot(slot, slots)) errors.slot = 'Choisis le repas.'
  if (grams < 0 || grams > 3000) errors.grams = 'Entre 1 et 3 000 g.'
  if (kind === 'promenade' && (minutes < 1 || minutes > 600)) errors.minutes = 'Indique la durée en minutes.'
  if (kind === 'soin' && !label) errors.label = 'Indique le soin fait.'
  if (Object.keys(errors).length) return { input: null, errors }
  return {
    input: {
      kind,
      slot: kind === 'repas' && isSlot(slot, slots) ? slot : null,
      grams: (kind === 'repas' || kind === 'friandise') && grams > 0 ? grams : null,
      minutes: kind === 'promenade' ? minutes : null,
      label: label || null,
    },
    errors,
  }
}

