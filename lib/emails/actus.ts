// @cdc e-mails — mail des actus (propriétaire, 02/12/2026) : chaque vendredi à 8 h 30 depuis le 13/12/2026, liste Brevo
// BREVO_ACTUS_LIST_ID (consentement propre à ce rythme). En vedette l'actu insolite la plus récente (tags
// Insolite / Races / Chiffres), sinon la plus récente ; puis les autres en liens ; une offre partenaire qui tourne.
import type { OfferSlug } from '@/lib/account-offers'
import type { Actu } from '@/lib/actualites'
import { offerCard } from './offer-card'
import { BREVO_UNSUBSCRIBE_TAG } from './monthly'
import { button, heading, image, label, linkItem, paragraph, renderEmail, siteUrl, type EmailBlock, type RenderedEmail } from './layout'

const ROTATION: readonly OfferSlug[] = ['dog-chef', 'franklin', 'elmut', 'dogfy-diet']
const FEATURE_TAGS = ['Insolite', 'Races', 'Chiffres']
const utm = (path: string, day: string) => `${siteUrl(path)}?utm_source=brevo&utm_medium=email&utm_campaign=actus-${day}`

/** Premier paragraphe de texte du MDX, sans balises, 3 lignes environ. */
export function teaser(mdx: string, max = 260): string {
  const p = mdx.split(/\n\s*\n/).map((x) => x.trim()).find((x) => x && !/^[#<>|`-]/.test(x)) ?? ''
  const t = p.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ')
  return t.length > max ? `${t.slice(0, max).replace(/\s+\S*$/, '')}…` : t
}

export interface ActusMail extends RenderedEmail { previewText: string; featured: string; others: string[]; offer: OfferSlug }

export function actusMail(actus: Actu[], day: string, sendIndex: number, unsubscribeUrl = BREVO_UNSUBSCRIBE_TAG): ActusMail | null {
  if (actus.length === 0) return null
  const featured = actus.find((a) => a.frontmatter.tags.some((t) => FEATURE_TAGS.includes(t))) ?? actus[0]
  const others = actus.filter((a) => a.slug !== featured.slug).slice(0, 5)
  const offer = ROTATION[sendIndex % ROTATION.length]
  const f = featured.frontmatter
  const blocks: EmailBlock[] = [
    image(siteUrl(f.image), f.imageAlt, utm(`/actualites/${featured.slug}`, day), 302),
    heading(f.title, 1),
    paragraph(teaser(featured.content)),
    button('Lire la suite', utm(`/actualites/${featured.slug}`, day)),
  ]
  if (others.length) {
    blocks.push(label('Aussi cette semaine'))
    for (const o of others) blocks.push(linkItem(o.frontmatter.title, utm(`/actualites/${o.slug}`, day), o.frontmatter.description))
  }
  // Pas d'offre à côté d'un rappel de produit en vedette.
  const card = f.tags.includes('Rappel') ? null : offerCard(offer, `actus-${day}`)
  if (card) blocks.push(card)
  blocks.push(paragraph('Une question sur la gamelle de ton chien ? Milo, notre assistant, répond sur le site.', true))
  blocks.push(button('Scanner mes croquettes', utm('/scanner', day)))
  const previewText = f.description
  const r = renderEmail({
    subject: f.title,
    preheader: previewText,
    kicker: 'Les actus du chien',
    blocks,
    unsubscribeUrl,
    reason: 'Tu reçois ce mail parce que tu t’es inscrit à la lettre ou aux actus de toutou-gourmet.com : une fois par semaine, le vendredi.',
  })
  return { ...r, previewText, featured: featured.slug, others: others.map((o) => o.slug), offer }
}
