import Link from 'next/link'
import { TOOL_STEPS, TOOL_STEP_LABEL } from '@/lib/emails/account-tools'
import { OFFER_STEPS, STEP_LABEL, WELCOME_STEPS } from '@/lib/emails/welcome-sequence'

// @cdc e-mails — liens de l’onglet « E-mails » du tableau de bord : liens vers les aperçus privés.

const LINKS = [
  { href: '/tableau-de-bord/emails/bienvenue', title: 'E-mail de bienvenue', note: 'Envoyé une fois après chaque inscription à la lettre.' },
  ...WELCOME_STEPS.map((step) => ({ href: `/tableau-de-bord/emails/suite/${step}`, title: `Suite, ${STEP_LABEL[step].charAt(0).toLowerCase()}${STEP_LABEL[step].slice(1)}`, note: OFFER_STEPS.includes(step) ? 'Offre partenaire.' : 'Information, puis les marques à acheter.' })),
  { href: '/tableau-de-bord/emails/relances/chien-j1', title: 'Rappel, jour 1 : ajouter son chien', note: 'À valider. Ne part pas tant que ACCOUNT_REMINDERS_ENABLED n’est pas posée.' },
  { href: '/tableau-de-bord/emails/relances/chien-j4', title: 'Rappel, jour 4 : ajouter son chien', note: 'À valider. Ne part pas tant que ACCOUNT_REMINDERS_ENABLED n’est pas posée.' },
  ...TOOL_STEPS.map((step) => ({ href: `/tableau-de-bord/emails/relances/${step}`, title: TOOL_STEP_LABEL[step], note: 'Compte avec chien, outil encore inutilisé. Ne part pas tant que ACCOUNT_REMINDERS_ENABLED n’est pas posée.' })),
  { href: '/tableau-de-bord/emails/lettre', title: 'Lettre mensuelle', note: 'Prochaine lettre, envois programmés et annulation.' },
  { href: '/tableau-de-bord/emails/hebdo', title: 'Résumé hebdomadaire', note: 'Chiffres de la semaine, envoyés au propriétaire chaque lundi à 8 h 40.' },
]

export function EmailLinks() {
  return (
    <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-2">
      {LINKS.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="block rounded-card border border-line bg-paper p-4 no-underline hover:border-line-2">
            <span className="block font-display text-lg font-bold text-ink">{l.title}</span>
            <span className="text-sm text-ink-2">{l.note}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
