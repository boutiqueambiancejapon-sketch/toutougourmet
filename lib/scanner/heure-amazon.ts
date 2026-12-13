// @cdc affiliation — règle Amazon Partenaires : un prix Amazon s'affiche avec la date et l'heure de son relevé
// (formation de Sacha, 13/12/2026). Fonction pure.
const F = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' })

/** « relevé le 13 décembre à 10:42 », ou chaîne vide sans date. */
export const releveAmazon = (iso: string | null | undefined): string => (iso ? `relevé le ${F.format(new Date(iso)).replace(' à ', ' à ')}` : '')
