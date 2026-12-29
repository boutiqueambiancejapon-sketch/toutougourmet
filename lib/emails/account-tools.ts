import { button, paragraph, renderEmail, siteUrl, smallPrint, type RenderedEmail } from './layout'

// @cdc e-mails — e-mails « outils » (demande du propriétaire, 29/12/2026) : comptes confirmés avec un
// chien, un outil par e-mail, envoyé seulement si l'outil n'a pas encore servi. Jours comptés depuis
// le premier chien du compte. Mêmes garde-fous que chien-j1 et chien-j4 (ACCOUNT_REMINDERS_ENABLED,
// désinscriptions, un e-mail par jour, DAILY_CAP, trace dans analytics.welcome_sends, rien le
// premier mardi). Voix de Milo, un bénéfice, un bouton, sans image (aucune capture réelle de ces
// écrans). Jamais de calendrier de soin : la date vient du maître.

export const TOOL_STEPS = ['outils-j3', 'outils-j10', 'outils-j21', 'outils-j35'] as const
export type ToolStep = (typeof TOOL_STEPS)[number]

/** Outil présenté par chaque e-mail : l'e-mail saute si le compte s'en sert déjà. */
export type AccountTool = 'rappels' | 'poids' | 'anniversaire' | 'carnet'
export const TOOL_OF: Record<ToolStep, AccountTool> = { 'outils-j3': 'rappels', 'outils-j10': 'poids', 'outils-j21': 'anniversaire', 'outils-j35': 'carnet' }

export const TOOL_DAY: Record<ToolStep, number> = { 'outils-j3': 3, 'outils-j10': 10, 'outils-j21': 21, 'outils-j35': 35 }

export const TOOL_STEP_LABEL: Record<ToolStep, string> = {
  'outils-j3': 'Outils, jour 3 : rappels santé',
  'outils-j10': 'Outils, jour 10 : suivi du poids',
  'outils-j21': 'Outils, jour 21 : anniversaire',
  'outils-j35': 'Outils, jour 35 : carnet du jour',
}

export const TOOLS_REASON =
  "Tu reçois cet e-mail parce que ton compte sur toutou-gourmet.com contient un chien. Quatre e-mails au plus sur ses outils, et seulement pour ceux que tu n'as pas encore ouverts."

const toolUrl = (tool: AccountTool, step: ToolStep) => siteUrl(`/compte/outil/${tool}?utm_source=brevo&utm_medium=email&utm_campaign=${step}`)

function healthEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Son prochain vaccin, rappelé la veille',
    preheader: 'Tu notes la date une fois, je t’écris la veille.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Le compte de ton chien garde aussi ses soins. Tu notes la date de son prochain vaccin ou de sa prochaine pipette, et je t'envoie un e-mail la veille. Pour un soin qui revient, tu choisis le rythme une seule fois."),
      button('Noter son prochain soin', toolUrl('rappels', 'outils-j3')),
      smallPrint('La date est celle de son carnet de santé ou de ton vétérinaire. On ne propose aucun calendrier de soins.'),
      paragraph("Milo. J'ai noté mon toilettage. Je le décale chaque mois."),
    ],
    unsubscribeUrl,
    reason: TOOLS_REASON,
  })
}

function weightEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Une pesée de temps en temps, et sa ration suit',
    preheader: 'Chaque pesée rejoint sa courbe, à côté du poids de sa race.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Son profil garde le poids du jour où tu l'as ajouté. Quand tu le pèses à nouveau, la pesée rejoint sa courbe, à côté de la fourchette de sa race, et sa ration du jour se recalcule avec le nouveau poids."),
      paragraph('Sans balance pour chien : monte sur la tienne avec lui dans les bras, puis seul, et garde la différence.'),
      button('Ajouter une pesée', toolUrl('poids', 'outils-j10')),
      paragraph('Milo. Moi, je boude la balance. Elle le sait.'),
    ],
    unsubscribeUrl,
    reason: TOOLS_REASON,
  })
}

function birthdayEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Son anniversaire, avec une page à partager',
    preheader: 'Une invitation pour ses copains, sa liste d’envies et un gâteau pour chien.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Le compte prépare l'anniversaire de ton chien : un compte à rebours, une page à envoyer à ses copains par WhatsApp, sa liste d'envies et une recette de gâteau pour chien. Je t'écris aussi 7 jours avant, pour ne pas le découvrir le matin même."),
      paragraph('Il faut seulement sa date de naissance exacte dans son profil.'),
      button('Préparer son anniversaire', toolUrl('anniversaire', 'outils-j21')),
      paragraph('Milo. Le mien tombe chaque fois que quelqu’un ouvre du fromage.'),
    ],
    unsubscribeUrl,
    reason: TOOLS_REASON,
  })
}

function logbookEmail(unsubscribeUrl: string): RenderedEmail {
  return renderEmail({
    subject: 'Repas donné ? Toute la maison le voit',
    preheader: 'Le carnet du jour évite le chien nourri deux fois.',
    blocks: [
      paragraph('Salut,'),
      paragraph("Le carnet du jour note les repas, les friandises et les promenades. Quand quelqu'un de la maison donne le repas du soir, les autres le voient « déjà donné », et le reste de sa ration tient compte des friandises."),
      paragraph('Les autres maîtres le rejoignent depuis la page Famille, par un lien.'),
      button('Ouvrir son carnet', toolUrl('carnet', 'outils-j35')),
      paragraph("Milo. Je préférais l'ancien système, celui où je mangeais deux fois."),
    ],
    unsubscribeUrl,
    reason: TOOLS_REASON,
  })
}

export function toolEmail(step: ToolStep, unsubscribeUrl: string): RenderedEmail {
  if (step === 'outils-j3') return healthEmail(unsubscribeUrl)
  if (step === 'outils-j10') return weightEmail(unsubscribeUrl)
  if (step === 'outils-j21') return birthdayEmail(unsubscribeUrl)
  return logbookEmail(unsubscribeUrl)
}
