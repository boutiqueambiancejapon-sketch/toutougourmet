import { SITE_URL } from '@/lib/i18n/config'
import { euros } from '@/lib/scanner/prix'
import { layout, plain } from '../auth-emails'
import type { TransactionalEmail } from '../mailer'

// @cdc V3 lot 2 — e-mails des alertes prix : confirmation (double accord) puis alerte. Lien d'arrêt écrit en mots.

const FOOTER = "Ton adresse sert seulement à cette alerte. Si tu n'as rien demandé, ignore cet e-mail : sans clic, rien ne part."

export function confirmationAlerteEmail(to: string, token: string, produit: string | null, seuilKg: number | null): TransactionalEmail {
  const url = `${SITE_URL}/alertes-prix/confirmer?t=${token}`
  const quoi = produit
    ? `On te prévient par e-mail quand ${produit} passe sous ${seuilKg ? `${euros(seuilKg)} le kilo` : 'son prix du jour'}, chez Maxi Zoo ou sur Amazon.`
    : 'On te prévient par e-mail des promotions sur les croquettes les mieux notées, une fois par semaine au plus.'
  const lines = ['Bonjour,', quoi, 'Confirme ton alerte avec le bouton ci-dessous.']
  return { to, subject: 'Confirme ton alerte prix', kind: 'alerte-prix-confirmation', text: plain(lines, url, FOOTER), html: layout(lines, { label: "Confirmer l'alerte", url }, FOOTER) }
}

export function alertePrixEmail(to: string, token: string, a: { produit: string; slug: string; magasin: string; prix: number; prixKg: number; seuilKg: number }): TransactionalEmail {
  const fiche = `${SITE_URL}/croquettes/${a.slug}`
  const stop = `Pour ne plus recevoir cette alerte, ouvre ce lien : ${SITE_URL}/alertes-prix/arreter?t=${token}`
  const lines = ['Bonjour,', `${a.produit} est à ${euros(a.prixKg)} le kilo chez ${a.magasin} (${euros(a.prix)} le sac), sous ton seuil de ${euros(a.seuilKg)}.`, 'Les prix bougent vite : vérifie le montant sur le site du marchand avant de commander.']
  return { to, subject: `Prix en baisse : ${a.produit}`.slice(0, 120), kind: 'alerte-prix', text: plain(lines, fiche, stop), html: layout(lines, { label: 'Voir les prix du jour', url: fiche }, stop) }
}
