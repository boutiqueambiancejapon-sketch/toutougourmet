import { accountInviteEmail } from './account-reminders'
import type { RenderedEmail } from './layout'
import { parisDate } from './schedule'
import { freshOrKibbleEmail, labelEmail, lastSuiteEmail, rationInfoEmail, transitionEmail, treatsEmail } from './suite/info'
import { dogChefAgeEmail, dogChefBudgetEmail, dogChefObjectionsEmail, franklinEmail, otherFreshEmail } from './suite/offre'
import { relaunchEmail } from './suite/relance'

// @cdc e-mails — suite de bienvenue refaite avec le propriétaire le 20/12/2026 (remplace J2, J7,
// J10). Toute adresse consentie (guide, lettre, case du compte, bouton « Oui ») reçoit le même
// flux : J0 bienvenue + PDF (à l'inscription ; m0 « On a tout refait » pour les inscrits d'avant
// la relance), J2 croquettes ou frais, J5 Dog Chef et budget, J9 étiquette et scanner, J14 compte,
// J18 Dog Chef et objections, puis tous les 10 jours jusqu'à J88. On alterne informer et pousser.
// Envoyée par scripts/welcome-sequence.ts, une fois par étape et par adresse.

export const WELCOME_STEPS = ['m0', 'm2', 'm5', 'm9', 'm14', 'm18', 'm28', 'm38', 'm48', 'm58', 'm68', 'm78', 'm88'] as const
export type WelcomeStep = (typeof WELCOME_STEPS)[number]

/** Jour d'envoi de chaque étape, compté depuis l'inscription (ou la relance, pour les anciens). */
export const STEP_DAY: Record<WelcomeStep, number> = { m0: 0, m2: 2, m5: 5, m9: 9, m14: 14, m18: 18, m28: 28, m38: 38, m48: 48, m58: 58, m68: 68, m78: 78, m88: 88 }

export const STEP_LABEL: Record<WelcomeStep, string> = {
  m0: 'Jour 0 : on a tout refait (anciens inscrits)',
  m2: 'Jour 2 : croquettes ou repas frais',
  m5: 'Jour 5 : Dog Chef et le budget',
  m9: "Jour 9 : l'étiquette et le scanner",
  m14: 'Jour 14 : créer un compte',
  m18: 'Jour 18 : Dog Chef, les objections',
  m28: 'Jour 28 : la ration',
  m38: 'Jour 38 : Franklin',
  m48: 'Jour 48 : les friandises',
  m58: 'Jour 58 : Dog Chef, chiot ou senior',
  m68: "Jour 68 : changer d'aliment",
  m78: 'Jour 78 : Elmut et Dogfy Diet',
  m88: 'Jour 88 : fin de la suite',
}

/** Étapes qui poussent une offre (les autres informent). */
export const OFFER_STEPS: readonly WelcomeStep[] = ['m5', 'm18', 'm38', 'm58', 'm78']

/** Premier jour du nouveau flux : un contact inscrit ce jour-là ou après commence à J0 le jour de son inscription. */
export const NEW_FLOW_FROM = '2026-12-21'
/** Relance : les contacts inscrits avant NEW_FLOW_FROM repartent au jour 0 ce jour-là, avec m0. */
export const SUITE_RELAUNCH = '2026-12-22'

/** `day` : date d'envoi à Paris (AAAA-MM-JJ), pour les temps forts des e-mails d'offre. */
export function welcomeStepEmail(step: WelcomeStep, unsubscribeUrl: string, day: string = parisDate(new Date())): RenderedEmail {
  switch (step) {
    case 'm0':
      return relaunchEmail(unsubscribeUrl)
    case 'm2':
      return freshOrKibbleEmail(unsubscribeUrl)
    case 'm5':
      return dogChefBudgetEmail(unsubscribeUrl, day)
    case 'm9':
      return labelEmail(unsubscribeUrl)
    case 'm14':
      return accountInviteEmail(unsubscribeUrl)
    case 'm18':
      return dogChefObjectionsEmail(unsubscribeUrl, day)
    case 'm28':
      return rationInfoEmail(unsubscribeUrl)
    case 'm38':
      return franklinEmail(unsubscribeUrl)
    case 'm48':
      return treatsEmail(unsubscribeUrl)
    case 'm58':
      return dogChefAgeEmail(unsubscribeUrl, day)
    case 'm68':
      return transitionEmail(unsubscribeUrl)
    case 'm78':
      return otherFreshEmail(unsubscribeUrl)
    case 'm88':
      return lastSuiteEmail(unsubscribeUrl)
  }
}
