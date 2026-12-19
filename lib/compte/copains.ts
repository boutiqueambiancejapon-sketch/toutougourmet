// @cdc V3 lot 5 — calculs des copains du chien : prochain anniversaire, âge fêté, texte d'invitation.

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

export interface NextBirthday {
  /** Date du prochain anniversaire (aaaa-mm-jj), aujourd'hui compris */
  iso: string
  /** Âge fêté ce jour-là */
  age: number
  /** Jours restants (0 = aujourd'hui) */
  days: number
}

const utc = (iso: string) => Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)))

export function nextBirthday(birth: string, today: string): NextBirthday {
  const by = Number(birth.slice(0, 4))
  const ty = Number(today.slice(0, 4))
  const md = birth.slice(5)
  const onYear = (y: number) => {
    // 29 février : fêté le 28 les années non bissextiles
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
    return `${y}-${md === '02-29' && !leap ? '02-28' : md}`
  }
  let iso = onYear(ty)
  if (iso < today) iso = onYear(ty + 1)
  return { iso, age: Number(iso.slice(0, 4)) - by, days: Math.round((utc(iso) - utc(today)) / 86_400_000) }
}

/** « 4 janvier » */
export function dayMonth(iso: string): string {
  const d = Number(iso.slice(8, 10))
  return `${d === 1 ? '1er' : d} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`
}

export function friendInviteText(dogName: string, url: string): string {
  return `${dogName} t'ajoute à ses copains sur Toutou Gourmet. Tu crées le profil de ton chien en deux minutes, et vous voyez vos anniversaires et vos listes d'envies : ${url}`
}

/** Copains triés par prochain anniversaire ; ceux sans date à la fin. */
export function byNextBirthday<T extends { birthDate: string | null }>(list: T[], today: string): (T & { next: NextBirthday | null })[] {
  return list
    .map((f) => ({ ...f, next: f.birthDate ? nextBirthday(f.birthDate, today) : null }))
    .sort((a, b) => (a.next?.days ?? 9999) - (b.next?.days ?? 9999))
}
