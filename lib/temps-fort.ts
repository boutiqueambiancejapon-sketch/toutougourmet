// @cdc accueil — temps fort de saison en tête de l'accueil, choisi par la date (règle du propriétaire, 13/12/2026).
// L'accueil est recalculé chaque heure (revalidate) : le bandeau change seul. Hors temps fort, null : l'accueil
// reprend son encart habituel (DidYouKnow). Chaque lien mène à une page existante : un slug d'article introuvable masque le bandeau (HomeTempsFort).

export interface TempsFort {
  id: string
  kicker: string
  titre: string
  lien: string
  /** Slug d'article (adresse calculée depuis son categorySlug) ou chemin direct commençant par « / ». */
  cible: string
}

/** Dimanche de Pâques (calendrier grégorien, algorithme de Meeus). */
export function paques(annee: number): Date {
  const a = annee % 19
  const b = Math.floor(annee / 100)
  const c = annee % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const mois = Math.floor((h + l - 7 * m + 114) / 31)
  const jour = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(annee, mois - 1, jour)
}

/** Lundi qui suit le quatrième jeudi de novembre (Cyber Monday). */
function cyberMonday(annee: number): Date {
  const premier = new Date(annee, 10, 1)
  const jeudi = 1 + ((4 - premier.getDay() + 7) % 7) + 21
  return new Date(annee, 10, jeudi + 4)
}

const jour = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
const decale = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

const NOEL: TempsFort = {
  id: 'noel',
  kicker: 'Noël · à table',
  titre: 'Chocolat, raisins secs, os de volaille cuits : les dangers du repas de fête.',
  lien: 'Voir la liste et les gestes en cas d’accident',
  cible: 'repas-noel-chien-aliments-autorises-dangereux',
}
const SOLDES: TempsFort = {
  id: 'soldes',
  kicker: 'Janvier · promos',
  titre: 'Les croquettes bien notées qui baissent aujourd’hui chez nos marchands.',
  lien: 'Voir les promos relevées ce matin',
  cible: '/promo-croquettes-chien',
}
const PAQUES: TempsFort = {
  id: 'paques',
  kicker: 'Pâques · chocolat',
  titre: 'Deux carrés de chocolat noir à 70 % suffisent à rendre malade un chien de 5 kg.',
  lien: 'Que faire s’il a mangé du chocolat',
  cible: 'chien-mange-chocolat-urgence',
}
const ETE: TempsFort = {
  id: 'ete',
  kicker: 'Été · chaleur',
  titre: 'Par forte chaleur, il boit jusqu’à deux fois plus : ses repas changent aussi.',
  lien: 'Nourrir son chien pendant la canicule',
  cible: 'alimentation-chien-ete-canicule-guide',
}
const BLACK_FRIDAY: TempsFort = {
  id: 'black-friday',
  kicker: 'Black Friday',
  titre: 'Les vraies baisses sur les croquettes bien notées, relevées chaque jour.',
  lien: 'Voir les promos du Black Friday',
  cible: '/black-friday-croquettes-chien',
}

export const TEMPS_FORTS = [NOEL, SOLDES, PAQUES, ETE, BLACK_FRIDAY]

export function tempsFort(date: Date = new Date()): TempsFort | null {
  const t = jour(date)
  const an = date.getFullYear()
  const p = paques(an)
  if (t >= jour(decale(p, -14)) && t <= jour(decale(p, 1))) return PAQUES
  const cm = cyberMonday(an)
  if (t >= jour(decale(cm, -11)) && t <= jour(cm)) return BLACK_FRIDAY
  const m = date.getMonth()
  const d = date.getDate()
  if (m === 11 && t > jour(cm)) return NOEL
  if (m === 0 && d >= 7) return SOLDES
  if ((m === 5 && d >= 15) || m === 6 || m === 7) return ETE
  return null
}
