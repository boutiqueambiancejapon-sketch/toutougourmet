import { dayMonth } from './copains'

// @cdc V3 lot 5 — anniversaire du chien : adresse de la page, phrases, recette du gâteau.

const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']

/** « samedi 2 mai » */
export function longDay(iso: string): string {
  const d = new Date(Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10))))
  return `${DAYS[d.getUTCDay()]} ${dayMonth(iso)}`
}

/** Prénom du chien en minuscules sans accents, suivi de 4 signes au hasard : « kumo-x7f3 ». */
export function birthdaySlug(name: string, rand: () => number = Math.random): string {
  const base =
    name
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 24) || 'chien'
  const tail = Array.from({ length: 4 }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(rand() * 31)]).join('')
  return `${base}-${tail}`
}

export const isBirthdaySlug = (s: string) => /^[a-z0-9-]{3,30}$/.test(s)

export const ans = (n: number) => `${n} an${n > 1 ? 's' : ''}`

export function birthdayInviteText(dogName: string, age: number, iso: string, url: string): string {
  return `${dogName} fête ses ${ans(age)} le ${longDay(iso)}. Sa page d'anniversaire, avec sa liste d'envies et son livre d'or : ${url}`
}

// Recette de la maquette compte.html#anniversaire : sans sucre, sans beurre, sans chocolat ni raisin.
export const BIRTHDAY_CAKE = {
  title: 'Gâteau pour chien à la patate douce',
  lead: 'Sans sucre, sans beurre. Une part pour le chien, le reste se congèle.',
  ingredients: ['1 patate douce cuite et écrasée', '1 œuf', "80 g de flocons d'avoine", '1 cuillère de yaourt nature pour le dessus'],
  steps: '25 min à 180 °C. Une petite part compte comme une friandise dans sa ration.',
} as const
