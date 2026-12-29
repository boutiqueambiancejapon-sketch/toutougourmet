// @cdc e-mails — type de chaque e-mail individuel, écrit dans analytics.email_log. Module pur :
// lu par l'envoi (lib/server/mailer.ts) et par le suivi du tableau de bord.

export const EMAIL_KIND_LABEL = {
  guide: 'Guide PDF',
  bienvenue: 'Bienvenue',
  'suite-j2': 'Suite, jour 2 : la ration',
  'suite-j5': "Suite, jour 7 : l'offre du moment",
  'suite-j10': 'Suite, jour 10 : le scanner',
  'suite-m0': 'Suite, jour 0 : on a tout refait',
  'suite-m2': 'Suite, jour 2 : croquettes ou repas frais',
  'suite-m5': 'Suite, jour 5 : Dog Chef et le budget',
  'suite-m9': "Suite, jour 9 : l'étiquette et le scanner",
  'suite-m14': 'Suite, jour 14 : créer un compte',
  'suite-m18': 'Suite, jour 18 : Dog Chef, les objections',
  'suite-m28': 'Suite, jour 28 : la ration',
  'suite-m38': 'Suite, jour 38 : Franklin',
  'suite-m48': 'Suite, jour 48 : les friandises',
  'suite-m58': 'Suite, jour 58 : Dog Chef, chiot ou senior',
  'suite-m68': "Suite, jour 68 : changer d'aliment",
  'suite-m78': 'Suite, jour 78 : Elmut et Dogfy Diet',
  'suite-m88': 'Suite, jour 88 : fin de la suite',
  'service-optin': 'Service, comptes sans accord : ce qui a changé',
  'compte-j4': 'Rappel, jour 4 : créer un compte',
  'chien-j1': 'Rappel, jour 1 : ajouter son chien',
  'chien-j4': 'Rappel, jour 4 : ajouter son chien',
  'outils-j3': 'Outils, jour 3 : rappels santé',
  'outils-j10': 'Outils, jour 10 : suivi du poids',
  'outils-j21': 'Outils, jour 21 : anniversaire',
  'outils-j35': 'Outils, jour 35 : carnet du jour',
  outil: "Résultat d'outil",
  confirmation: "Confirmation d'adresse",
  'confirmation-rappel': "Rappel de confirmation d'adresse",
  'mot-de-passe': 'Mot de passe oublié',
  suppression: 'Suppression du compte',
  test: 'Test du tableau de bord',
  interne: 'Résumé hebdomadaire',
  contact: 'Message de contact (au propriétaire)',
  'alerte-prix-confirmation': "Confirmation d'alerte prix",
  'alerte-prix': 'Alerte prix',
  'rappel-soin': 'Rappel de soin (la veille)',
  anniversaire: "Anniversaire du chien (7 jours avant)",
  'guide-mois': 'Guide PDF du mois (race du chien)',
} as const

export type EmailKind = keyof typeof EMAIL_KIND_LABEL
export type EmailLogState = 'sent' | 'failed' | 'simulated'

/**
 * Types comptés dans le plafond d'un e-mail par jour. Restent à part les e-mails de sécurité du
 * compte, les tests et le résumé envoyé au propriétaire.
 */
const TOOL_KINDS = ['outils-j3', 'outils-j10', 'outils-j21', 'outils-j35'] as const satisfies readonly EmailKind[]
const SUITE_KINDS = ['suite-m0', 'suite-m2', 'suite-m5', 'suite-m9', 'suite-m14', 'suite-m18', 'suite-m28', 'suite-m38', 'suite-m48', 'suite-m58', 'suite-m68', 'suite-m78', 'suite-m88'] as const satisfies readonly EmailKind[]

export const CAPPED_KINDS: readonly EmailKind[] = ['guide', 'bienvenue', 'suite-j2', 'suite-j5', 'suite-j10', ...SUITE_KINDS, 'service-optin', 'compte-j4', 'chien-j1', 'chien-j4', ...TOOL_KINDS, 'outil']

/** Nom d'expéditeur de Milo, la mascotte. Les e-mails de sécurité du compte restent au nom du site. */
export const MILO_SENDER = 'Milo, de Toutou Gourmet'
const MILO_KINDS: readonly EmailKind[] = ['guide', 'bienvenue', 'suite-j2', 'suite-j5', 'suite-j10', ...SUITE_KINDS, 'compte-j4', 'chien-j1', 'chien-j4', ...TOOL_KINDS, 'outil', 'test']

export function senderNameFor(kind: EmailKind, fallback: string): string {
  return MILO_KINDS.includes(kind) ? MILO_SENDER : fallback
}
