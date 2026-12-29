// @cdc tableau de bord — usage des outils du compte : libellés et semaines. Module pur, lu par
// lib/server/dashboard-account-usage.ts et par la page /tableau-de-bord/conversions/usage-compte.

export const USAGE_METRICS = [
  'comptes',
  'chiens',
  'pesees',
  'rappel-vaccin',
  'rappel-antiparasitaire',
  'rappel-vermifuge',
  'rappel-autre',
  'anniversaires',
  'soins',
  'carnet',
  'photos',
] as const
export type UsageMetric = (typeof USAGE_METRICS)[number]

export const USAGE_LABEL: Record<UsageMetric, string> = {
  comptes: 'Comptes créés',
  chiens: 'Chiens ajoutés',
  pesees: 'Pesées',
  'rappel-vaccin': 'Rappels vaccin',
  'rappel-antiparasitaire': 'Rappels antiparasitaire',
  'rappel-vermifuge': 'Rappels vermifuge',
  'rappel-autre': 'Autres rappels',
  anniversaires: 'Anniversaires',
  soins: 'Soins notés au carnet',
  carnet: 'Notes du carnet (toutes)',
  photos: 'Photos',
}

/** En-tête court des colonnes du tableau par semaine (iPhone). */
export const USAGE_SHORT: Record<UsageMetric, string> = {
  comptes: 'Comptes',
  chiens: 'Chiens',
  pesees: 'Pesées',
  'rappel-vaccin': 'Vaccin',
  'rappel-antiparasitaire': 'Antipar.',
  'rappel-vermifuge': 'Vermif.',
  'rappel-autre': 'Autre',
  anniversaires: 'Anniv.',
  soins: 'Soins',
  carnet: 'Carnet',
  photos: 'Photos',
}

export const USAGE_TOOLS = ['rappels', 'vaccin', 'antiparasitaire', 'pesee', 'anniversaire', 'carnet', 'soin', 'photo'] as const
export type UsageTool = (typeof USAGE_TOOLS)[number]

export const TOOL_LABEL: Record<UsageTool, string> = {
  rappels: 'Au moins un rappel santé',
  vaccin: 'Rappel vaccin',
  antiparasitaire: 'Rappel antiparasitaire',
  pesee: 'Pesée après la création du chien',
  anniversaire: 'Page anniversaire ouverte',
  carnet: 'Carnet (une note au moins)',
  soin: 'Soin noté au carnet',
  photo: 'Photo du chien',
}

/** Adresses de test exclues des chiffres (expression régulière PostgreSQL, insensible à la casse). */
export const TEST_EMAIL_PATTERN = 'cetani|toutou-gourmet|test|example'

export type WeekCounts = Record<UsageMetric, number>

export interface AccountUsage {
  /** Lundi de chaque semaine (AAAA-MM-JJ, heure de Paris), de la plus ancienne à la plus récente */
  weeks: { start: string; counts: WeekCounts }[]
  totals: WeekCounts
  /** Comptes (hors test) qui ont au moins un chien */
  withDog: number
  tools: Record<UsageTool, number>
}

export const zeroCounts = (): WeekCounts => Object.fromEntries(USAGE_METRICS.map((m) => [m, 0])) as WeekCounts

export const isMetric = (v: string): v is UsageMetric => (USAGE_METRICS as readonly string[]).includes(v)

/** Lundis des `n` dernières semaines, la semaine en cours comprise (`today` : AAAA-MM-JJ). */
export function lastMondays(today: string, n = 12): string[] {
  const d = new Date(`${today}T12:00:00Z`)
  const monday = new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * 86_400_000)
  return Array.from({ length: n }, (_, i) => new Date(monday.getTime() - (n - 1 - i) * 7 * 86_400_000).toISOString().slice(0, 10))
}

/** Range les lignes (métrique, lundi, nombre) dans les 12 semaines ; une semaine sans ligne vaut 0. */
export function fillWeeks(mondays: string[], rows: { k: string; w: string; n: number }[]): AccountUsage['weeks'] {
  const byWeek = new Map(mondays.map((m) => [m, zeroCounts()]))
  for (const r of rows) {
    const week = byWeek.get(r.w)
    if (week && isMetric(r.k)) week[r.k] += r.n
  }
  return mondays.map((start) => ({ start, counts: byWeek.get(start) ?? zeroCounts() }))
}
