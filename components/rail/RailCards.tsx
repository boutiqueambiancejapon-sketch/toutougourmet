import Link from 'next/link'
import { IconScan } from '@/components/icons'
import { getBrandBySlug } from '@/data/brands'
import { CONFIRMED_DISCOUNTS } from '@/data/partner-discounts'
import { toGo } from '@/lib/go'
import { AlertePrix } from '@/components/alertes/AlertePrix'
import { RAIL_BTN, RAIL_CARD } from './rail-links'

// @cdc V3 — cartes serveur de la colonne de droite : scanner, prix du jour, Dog Chef (quand le sujet s'y prête).
// Carte prix : les baisses du jour, et depuis le lot 2 l'alerte promos par e-mail (double confirmation).

export function RailScanner() {
  return (
    <div className={RAIL_CARD}>
      <div className="flex items-start gap-3">
        <IconScan className="mt-0.5 size-7 shrink-0 text-orange-ink" />
        <div>
          <p className="m-0 font-semibold text-ink">Un paquet sous la main ?</p>
          <p className="m-0 text-sm text-ink-2">Scanne-le, on te donne sa note sur 100.</p>
        </div>
      </div>
      <Link href="/scanner" data-cta="rail-scanner" className={`${RAIL_BTN} border border-ink bg-paper text-ink hover:underline`}>Scanner un paquet</Link>
    </div>
  )
}

export function RailPrix() {
  return (
    <div className={`${RAIL_CARD} border-amber bg-amber-bg`}>
      <p className="m-0 font-semibold text-ink">Prix des croquettes</p>
      <p className="m-0 text-sm leading-relaxed text-ink-2">Les prix bougent chaque jour chez Maxi Zoo et Amazon. Les baisses sur les recettes notées sont relevées chaque matin.</p>
      <Link href="/promo-croquettes-chien" data-cta="rail-prix" className={`${RAIL_BTN} bg-orange text-ink hover:underline`}>Voir les baisses du jour</Link>
      <AlertePrix cible="promos" source="rail" label="Être prévenu des promos" className="w-full" />
    </div>
  )
}

export function RailDogChef() {
  const brand = getBrandBySlug('dog-chef')
  const remise = CONFIRMED_DISCOUNTS['dog-chef']
  if (!brand) return null
  return (
    <div className={`${RAIL_CARD} border-transparent bg-cream-2`}>
      <p className="m-0 font-display text-xl font-black text-ink">
        Dog <span className="text-orange-ink">Chef</span>
      </p>
      <p className="m-0 text-sm leading-relaxed text-ink-2">Des repas frais livrés chez toi, portionnés selon le poids de ton chien. Une piste quand il boude ses croquettes.</p>
      {remise ? <p className="m-0 rounded-box bg-amber-bg px-2.5 py-1.5 text-sm font-semibold text-amber-ink">{remise}</p> : null}
      <a href={toGo(brand.affiliateUrl)} target="_blank" rel="sponsored noopener" data-cta="rail-dogchef" className={`${RAIL_BTN} border border-ink bg-paper text-ink hover:underline`}>Voir la box d’essai</a>
      <p className="m-0 text-[13px] text-ink-3">Lien partenaire : il ne change pas la note.</p>
    </div>
  )
}
