import Link from 'next/link'
import { compactDiscount } from '@/data/partner-discounts'
import { RAIL_BTN, RAIL_CARD } from '@/components/rail/rail-links'

// @cdc V3 lot 4 — carte « Codes promo en cours » de la colonne de droite de /promo-croquettes-chien (maquette
// public.html#promo). Remises tirées de data/partner-discounts.ts seulement.

export function RailCodes() {
  const lignes = ([['Franklin', 'franklin'], ['Dog Chef', 'dog-chef']] as const).map(([nom, slug]) => [nom, compactDiscount(slug)] as const).filter(([, r]) => r)
  if (!lignes.length) return null
  return (
    <div className={RAIL_CARD}>
      <p className="m-0 font-semibold text-ink">Codes promo en cours</p>
      <p className="m-0 text-sm leading-relaxed text-ink-2">{lignes.map(([n, r]) => `${n} ${r}`).join(', ')}.</p>
      <Link href="/codes-promo" className={`${RAIL_BTN} border border-ink bg-paper text-ink hover:underline`}>Voir les codes</Link>
    </div>
  )
}
