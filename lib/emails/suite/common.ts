import { getBrandBySlug } from '@/data/brands'
import { CONFIRMED_DISCOUNTS, type OfferSlug } from '@/data/partner-discounts'
import { COLORS, escapeHtml, escapeText, siteUrl, smallPrint, type EmailBlock } from '../layout'

// @cdc e-mails — briques communes de la suite du 20/12/2026 (stratégie refaite avec le
// propriétaire) : pied, mention « lien partenaire » présente dans chaque e-mail, ligne de marque
// en lien partenaire, temps forts. Faits Dog Chef : ~/docs/dogchef-catalogue-20261220.json et
// data/brands.ts ; remises : data/partner-discounts.ts seulement.

/** Pied de la suite : un e-mail tous les 10 jours environ pendant 3 mois, puis la lettre du mois. */
export const SUITE_REASON =
  "Tu reçois cet e-mail parce que tu as demandé le guide ou la lettre de Toutou Gourmet : des conseils et des offres de nos partenaires pendant trois mois, puis une lettre par mois."

/** Mention obligatoire de chaque e-mail de la suite. */
export const PARTNER_NOTE = 'Lien partenaire : on touche une commission si tu commandes par nos liens, sans surcoût pour toi.'

export const partnerNote = (): EmailBlock => smallPrint(PARTNER_NOTE)

/** Prix Dog Chef officiels du 20/12/2026 (catalogue de la marque). */
export const DOG_CHEF_PRICE = { fresh: '1,50 €', mixed: '1,16 €' } as const

/** Recettes fraîches Dog Chef du catalogue officiel du 20/12/2026. */
export const DOG_CHEF_RECIPES = ['poulet', 'dinde', 'agneau et dinde', 'porc', 'canard', 'poisson', 'bœuf et poulet'] as const

/** Lien partenaire d'une marque (URL de data/brands.ts), sinon sa page de code promo. */
export function partnerUrl(slug: OfferSlug): string {
  return getBrandBySlug(slug)?.affiliateUrl ?? siteUrl(`/codes-promo/${slug}`)
}

/** Ligne de marque : nom en lien partenaire (rel sponsored), une phrase, la remise confirmée si elle existe. */
export function brandLine(slug: OfferSlug, note: string): EmailBlock {
  const brand = getBrandBySlug(slug)
  const name = brand?.name ?? slug
  const url = partnerUrl(slug)
  const discount = CONFIRMED_DISCOUNTS[slug]
  const full = discount ? `${note} Par notre lien : ${discount}.` : note
  const html = `<tr><td style="padding:0 32px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:14px 16px;border:1px solid ${COLORS.line};border-radius:12px;background:${COLORS.soft};font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.45"><a href="${escapeHtml(url)}" rel="sponsored nofollow" target="_blank" style="color:${COLORS.ink};font-weight:bold;text-decoration:underline">${escapeText(name)}</a><br><span style="font-size:15px;color:${COLORS.ink2}">${escapeText(full)}</span></td></tr></table></td></tr>`
  return { html, text: `- ${name} (lien partenaire)\n  ${full}\n  ${url}` }
}

export interface Moment {
  /** Début de l'objet de l'e-mail d'offre (« Pour Noël, »…) */
  lead: string
  /** Phrase d'ouverture de l'e-mail d'offre */
  intro: string
}

/**
 * Temps fort du jour d'envoi (date civile à Paris, AAAA-MM-JJ), ou null. Aucun compte à rebours :
 * la remise annoncée est celle de data/partner-discounts.ts, valable aussi après la fête.
 */
export function momentFor(day: string): Moment | null {
  const [, month, date] = day.split('-').map(Number)
  if (month === 12 && date <= 24)
    return { lead: 'Pour Noël', intro: "Pour Noël, offre-lui un repas frais. C'est le seul cadeau qu'il ne laissera pas sous le sapin." }
  if (month === 2 && date <= 14)
    return { lead: 'Pour la Saint-Valentin', intro: "Pour la Saint-Valentin, offre-lui un repas frais. Lui, au moins, ne fera pas semblant d'aimer." }
  return null
}
