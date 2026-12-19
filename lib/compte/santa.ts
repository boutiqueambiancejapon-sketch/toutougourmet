// @cdc V3 lot 5 — règles du secret santa canin, sans base de données (partagées par le compte et
// l'outil public). 3 chiens au moins, 20 au plus ; aucun chien ne se tire lui-même.

export const SANTA_MIN = 3
export const SANTA_MAX = 20
export const SANTA_BUDGETS = [10, 15, 20, 30, 50] as const
export const WISH_MAX = 5

/**
 * Tirage en cercle : on mélange les chiens, chacun offre au suivant, le dernier au premier.
 * Personne ne se tire et le cercle passe par tout le groupe. `rand` sert aux tests.
 */
export function drawCircle<T>(items: T[], rand: () => number = Math.random): [T, T][] {
  if (items.length < 2) return []
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list.map((giver, i) => [giver, list[(i + 1) % list.length]])
}

/** Liste d'envies saisie dans une zone de texte : une envie par ligne, 5 au plus, 80 signes chacune. */
export function parseWishes(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((w) => w.trim().slice(0, 80))
    .filter(Boolean)
    .slice(0, WISH_MAX)
}

/** Recherche Amazon de l'envie, avec notre identifiant partenaire (passée ensuite par /go). */
export function wishSearchUrl(wish: string, tag: string): string {
  return `https://www.amazon.fr/s?k=${encodeURIComponent(`${wish} chien`)}&tag=${tag}`
}

export function santaInviteText(dogName: string, groupName: string, budget: number, url: string): string {
  return `${dogName} t'invite au secret santa des chiens « ${groupName} » (budget ${budget} €). Inscris ton chien et note sa liste d'envies : ${url}`
}

export function santaState(count: number, drawn: boolean): string {
  if (drawn) return 'Tirage fait : chaque maître découvre le chien à gâter en touchant la patte.'
  if (count < SANTA_MIN) return `${count} chien${count > 1 ? 's' : ''} sur ${SANTA_MIN} minimum : invite encore ${SANTA_MIN - count} copain${SANTA_MIN - count > 1 ? 's' : ''}.`
  return `${count} chiens sur ${SANTA_MIN} minimum : le tirage est possible.`
}
