// @cdc compte V3 — points, niveau, badges et quêtes de la semaine du chien. Règles fixes, tirées
// seulement de ce que le maître a fait sur le site (profil, pesées, scans, aliment noté) : rien
// d'inventé, rien d'acheté. Une quête cochée l'est parce que l'action est enregistrée en base.

export interface ProgressInput {
  name: string
  /** Race, naissance, poids et aliment renseignés */
  profileComplete: boolean
  /** Dates ISO (AAAA-MM-JJ) des pesées */
  weighDates: string[]
  /** Dates des scans du compte */
  scanDates: Date[]
  /** Note de l'aliment lié au profil (null : pas de fiche liée) */
  foodScore: number | null
  today?: Date
}

export interface Badge {
  key: string
  mark: string
  label: string
  earned: boolean
}

export interface Quest {
  key: string
  label: string
  hint: string
  points: number
  done: boolean
  href: string
}

export const LEVEL_STEP = 100
const TITLES = ['Débutant', 'Curieux', 'Gourmand', 'Gourmet', 'Fin gourmet', 'Chef de meute']

export const POINTS = { profile: 20, complete: 30, weighWeek: 20, scan: 10, food: 20 } as const
const MAX_SCANS = 30

/** Lundi (UTC) de la semaine d'une date, au format AAAA-MM-JJ. */
export function weekStart(d: Date): string {
  const t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
  const day = (new Date(t).getUTCDay() + 6) % 7
  return new Date(t - day * 86_400_000).toISOString().slice(0, 10)
}

const weekOfIso = (iso: string) => weekStart(new Date(`${iso}T12:00:00Z`))

export function computeProgress(input: ProgressInput, dogId: string) {
  const today = input.today ?? new Date()
  const thisWeek = weekStart(today)
  const weighWeeks = new Set(input.weighDates.map(weekOfIso)).size
  const scans = input.scanDates.length
  const foodNoted = input.foodScore !== null

  const points =
    POINTS.profile +
    (input.profileComplete ? POINTS.complete : 0) +
    weighWeeks * POINTS.weighWeek +
    Math.min(scans, MAX_SCANS) * POINTS.scan +
    (foodNoted ? POINTS.food : 0)
  const level = Math.floor(points / LEVEL_STEP) + 1
  const title = TITLES[Math.min(level, TITLES.length) - 1]
  const toNext = level * LEVEL_STEP - points
  const pct = Math.round(((points % LEVEL_STEP) / LEVEL_STEP) * 100)

  const badges: Badge[] = [
    { key: 'scan', mark: '1', label: 'Premier scan', earned: scans > 0 },
    { key: 'pesees', mark: String(Math.max(weighWeeks, 4)), label: weighWeeks >= 4 ? `Pesé ${weighWeeks} semaines` : 'Pesé 4 semaines', earned: weighWeeks >= 4 },
    { key: 'aliment', mark: 'A', label: 'Aliment noté 80+', earned: (input.foodScore ?? 0) >= 80 },
    { key: 'profil', mark: '✓', label: 'Profil complet', earned: input.profileComplete },
  ]

  const base = `/compte/chien/${dogId}`
  const quests: Quest[] = [
    {
      key: 'peser',
      label: `Peser ${input.name}`,
      hint: 'Une pesée par semaine suffit pour voir la tendance',
      points: POINTS.weighWeek,
      done: input.weighDates.some((d) => weekOfIso(d) === thisWeek),
      href: `${base}#poids`,
    },
    {
      key: 'scanner',
      label: 'Scanner un aliment ou une friandise',
      hint: 'Code-barres ou photo de l’étiquette',
      points: POINTS.scan,
      done: input.scanDates.some((d) => weekStart(d) === thisWeek),
      href: '/scanner',
    },
  ]
  if (!input.profileComplete) {
    quests.push({ key: 'profil', label: 'Compléter son profil', hint: 'Race, naissance, poids et croquettes', points: POINTS.complete, done: false, href: `${base}/modifier` })
  } else if (!foodNoted) {
    quests.push({ key: 'gamelle', label: 'Choisir sa gamelle parmi nos fiches', hint: 'Pour voir la note de son aliment', points: POINTS.food, done: false, href: `${base}/modifier` })
  }
  const open = quests.filter((q) => !q.done).reduce((s, q) => s + q.points, 0)

  return { points, level, title, toNext, pct, badges, quests, openPoints: open }
}

export type DogProgress = ReturnType<typeof computeProgress>
