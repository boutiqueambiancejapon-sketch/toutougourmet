import { signupHref } from '@/lib/signup-places'
import { button, image, paragraph, renderEmail, siteUrl, smallPrint, type RenderedEmail } from './layout'
import { SUITE_REASON, partnerNote } from './suite/common'
import { TOOL_DAY, TOOL_STEPS, TOOL_STEP_LABEL, toolEmail, type ToolStep } from './account-tools'

// @cdc e-mails — rappels de compte (chien-j1 et chien-j4 actifs avec ACCOUNT_REMINDERS_ENABLED=1, compte-j4 toujours), voix de Milo
// (validée par le propriétaire le 2026-11-04) : compte-j4 invite un inscrit sans compte à en créer un,
// chien-j1 et chien-j4 invitent un compte sans chien à ajouter son profil. Fonctions citées et
// vérifiées dans le code : ration préremplie (RationCalculator), fiche de garde par chien
// (/compte/chien/[id]/garde), alerte allergies du scanner (AllergyAlert). Aucun lien partenaire.

// outils-j3 à outils-j35 (lib/emails/account-tools.ts) : comptes avec chien, outil encore inutilisé.
export const REMINDER_STEPS = ['compte-j4', 'chien-j1', 'chien-j4', ...TOOL_STEPS] as const
export type ReminderStep = (typeof REMINDER_STEPS)[number]

export const isToolStep = (step: string): step is ToolStep => (TOOL_STEPS as readonly string[]).includes(step)

/** Jour d'envoi : depuis l'inscription à la lettre (compte-j4), la création du compte (chien), le premier chien (outils). */
export const REMINDER_DAY: Record<ReminderStep, number> = { 'compte-j4': 4, 'chien-j1': 1, 'chien-j4': 4, ...TOOL_DAY }

export const REMINDER_LABEL: Record<ReminderStep, string> = {
  'compte-j4': 'Jour 4 : créer un compte',
  'chien-j1': 'Jour 1 : ajouter son chien',
  'chien-j4': 'Jour 4 : ajouter son chien',
  ...TOOL_STEP_LABEL,
}

export function accountRemindersEnabled(): boolean {
  return process.env.ACCOUNT_REMINDERS_ENABLED === '1'
}

const NEW_DOG_PATH = '/compte/chien/nouveau'
const ACCOUNT_REASON = 'Tu reçois cet e-mail parce que tu as ouvert un compte sur toutou-gourmet.com et que ton compte ne contient pas encore de chien. Deux rappels au plus sur ce sujet.'

/** Lien de l'e-mail « compte » : emplacement email-j4 (inscription) et utm (clics de l'e-mail, mission du 20/12/2026). */
export const ACCOUNT_INVITE_URL = siteUrl(`${signupHref('email-j4', '/compte')}&utm_source=brevo&utm_medium=email&utm_campaign=bienvenue-compte`)

/** Capture réelle de l'accueil du compte (chien d'exemple), recadrée : public/images/emails/compte-accueil.jpg (642 × 574). */
const ACCOUNT_SHOT = siteUrl('/images/emails/compte-accueil.jpg')

// @cdc e-mails — e-mail « compte » (J14 de la suite depuis la stratégie du 20/12/2026) : court, un seul bénéfice, une grande image, un seul bouton.
export function accountInviteEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Sa ration du jour, sans rien recalculer',
    preheader: 'Tu donnes son poids et ses croquettes une fois, son écran fait le reste.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Avec un compte gratuit, tu remplis le profil de ton chien une seule fois. Ensuite, son écran affiche chaque jour sa ration en grammes, la note de sa gamelle et le prix par jour. J'ai demandé une colonne « friandises en retard », refusée."),
      image(ACCOUNT_SHOT, "L'écran d'accueil d'un chien dans le compte : sa ration du jour et la note de sa gamelle", ACCOUNT_INVITE_URL, 479),
      button('Créer mon compte gratuit', ACCOUNT_INVITE_URL),
      smallPrint('Gratuit, sans carte bancaire. Tu peux supprimer ton compte quand tu veux depuis tes réglages.'),
      partnerNote(),
      paragraph('Milo'),
    ],
    unsubscribeUrl,
    reason: SUITE_REASON,
  })
}

export function addDogEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Ajoute ton chien : sa ration se calcule toute seule',
    preheader: 'Sa ration, sa fiche de garde et une alerte sur ses allergies partent de son profil.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Ton compte est bien ouvert, mais il manque l'essentiel : ton chien. Sans lui, nos outils tournent un peu à vide."),
      paragraph("Une fois son profil rempli, sa ration se calcule toute seule, sa fiche de garde est prête à envoyer, et le scanner te signale les paquets qui contiennent un aliment noté dans ses allergies."),
      button('Ajouter mon chien', siteUrl(NEW_DOG_PATH)),
      paragraph('Je ne te relance qu\'une seule fois. Les Shibas ont leur fierté.'),
      paragraph('Milo'),
    ],
    unsubscribeUrl,
    reason: ACCOUNT_REASON,
  })
}

export function lastDogReminderEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Dernier rappel : le profil de ton chien',
    preheader: 'Note une allergie au poulet, le scanner te signale les paquets qui en contiennent.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Toujours pas de chien dans ton compte. Un exemple de ce que ça change : tu notes une allergie au poulet dans son profil, et le scanner te signale les paquets qui en contiennent, même quand la composition dit seulement « volaille »."),
      paragraph("Le repérage se fait sur la composition affichée et ne remplace pas l'avis du vétérinaire."),
      button('Ajouter mon chien', siteUrl(NEW_DOG_PATH)),
      paragraph("Je n'en reparlerai plus. Ton compte reste ouvert, avec ou sans profil. Moi, je retourne bouder."),
      paragraph('Milo'),
    ],
    unsubscribeUrl,
    reason: ACCOUNT_REASON,
  })
}

export function reminderEmail(step: ReminderStep, unsubscribeUrl: string): RenderedEmail {
  if (isToolStep(step)) return toolEmail(step, unsubscribeUrl)
  if (step === 'compte-j4') return accountInviteEmail(unsubscribeUrl)
  if (step === 'chien-j1') return addDogEmail(unsubscribeUrl)
  return lastDogReminderEmail(unsubscribeUrl)
}
