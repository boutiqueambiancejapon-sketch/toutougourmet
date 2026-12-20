import { getBrandBySlug } from '@/data/brands'
import { CONFIRMED_DISCOUNTS, shortDiscount } from '@/data/partner-discounts'
import { toGo } from '@/lib/go'

// @cdc boutique — bandeau Dog Chef après la 6e fiche de la grille (maquette scanner-boutique.html#boutique). Remise tirée
// de data/partner-discounts.ts seulement ; sans remise confirmée, pas de bandeau. Lien partenaire signalé, note intacte.

export function DogChefBandeau() {
  const brand = getBrandBySlug('dog-chef')
  const court = shortDiscount('dog-chef')
  const offre = CONFIRMED_DISCOUNTS['dog-chef']?.split(',')[0]
  if (!brand || !court || !offre) return null
  const sur = offre.replace(court, '').trim()
  return (
    <aside aria-label="Dog Chef, partenaire" className="grid gap-4 rounded-card bg-ink px-4 py-4 text-paper md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-5 md:px-6 md:py-5">
      <div>
        <span className="inline-block rounded-pill bg-amber px-2.5 py-0.5 text-xs font-bold text-amber-ink">Repas frais · partenaire</span>
        <p className="m-0 mt-2 font-display text-[22px] font-black leading-tight text-paper">{`Dog Chef : ${offre}`}</p>
        <p className="m-0 mt-1 max-w-[60ch] text-[15px] leading-relaxed text-[#D8CFC4]">Des repas frais livrés chez toi, portionnés selon le poids de ton chien. Une piste quand il boude ses croquettes.</p>
        <ul role="list" className="m-0 mt-2.5 flex list-none flex-wrap gap-2 p-0">
          {['Livraison gratuite', 'Cuisiné en Belgique', 'Portions selon son poids'].map((f) => (
            <li key={f} className="rounded-pill border border-[#4A3A2C] px-2.5 py-1 text-[13px] font-semibold">{f}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2 md:items-end">
        <p className="m-0 font-display text-[30px] font-black leading-none text-amber md:text-right">
          {court}<small className="mt-1 block font-body text-[13px] font-semibold text-[#D8CFC4]">{sur}</small>
        </p>
        <a href={toGo(brand.affiliateUrl)} target="_blank" rel="sponsored noopener" data-cta="boutique-dogchef" className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-control bg-orange px-5 font-bold !text-ink !no-underline hover:!underline">Voir la box d&apos;essai</a>
        <span className="text-[13px] text-[#A89B8E]">Lien partenaire : il ne change pas la note.</span>
      </div>
    </aside>
  )
}
