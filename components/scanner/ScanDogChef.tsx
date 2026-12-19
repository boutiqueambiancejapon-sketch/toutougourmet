import { getBrandBySlug } from '@/data/brands'
import { CONFIRMED_DISCOUNTS } from '@/data/partner-discounts'
import { toGo } from '@/lib/go'

// @cdc affiliation — résultat de scan noté sous 55/100 (propriétaire, 19/12/2026) : une alternative
// en repas frais, Dog Chef, avec sa meilleure note à notre barème (lue dans nos fiches, jamais ajustée)
// et sa remise (data/partner-discounts.ts). Rien ne s'affiche sans note Dog Chef supérieure.

export const SCAN_DOGCHEF_SOUS = 55

export function ScanDogChef({ score, note, brand }: { score: number | null; note: number | null; brand: string | null }) {
  const b = getBrandBySlug('dog-chef')
  if (!b || score === null || score >= SCAN_DOGCHEF_SOUS || note === null || note <= score || /dog chef/i.test(brand ?? '')) return null
  const offer = CONFIRMED_DISCOUNTS['dog-chef']
  return (
    <aside data-cta="dogchef-scan" aria-labelledby="scan-dogchef" className="flex flex-col gap-2 rounded-card border-2 border-ink bg-cream-2 p-4">
      <p id="scan-dogchef" className="m-0 font-display text-lg font-black text-ink">Une alternative en repas frais</p>
      <p className="m-0 text-[15px] leading-relaxed text-ink-2">
        {`Ce produit a ${score}/100. La meilleure recette Dog Chef a ${note}/100 à notre barème : des repas frais cuisinés, avec une portion calculée sur le profil du chien.`}
      </p>
      {offer ? <p className="m-0 text-sm font-semibold text-ink">{offer}</p> : null}
      <a href={toGo(b.affiliateUrl)} rel="sponsored nofollow noopener" target="_blank" className="inline-flex min-h-11 items-center self-start whitespace-nowrap rounded-control bg-orange px-4 font-semibold text-ink no-underline hover:underline">
        Voir l&apos;offre Dog Chef
      </a>
      <p className="m-0 text-xs text-ink-2">Lien partenaire : on touche une commission si tu commandes, sans surcoût pour toi.</p>
    </aside>
  )
}
