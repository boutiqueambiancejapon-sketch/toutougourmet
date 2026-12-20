import Image from 'next/image'
import { getBrandBySlug } from '@/data/brands'
import { shortDiscount } from '@/data/partner-discounts'
import { toGo } from '@/lib/go'
import { bandFor } from '@/lib/scanner/score'
import { BAND_CLASSES } from '@/components/scanner/ScoreBadge'

// @cdc boutique — carte Dog Chef dans la grille (propriétaire, 20/12/2026 : « du Dog Chef partout où on peut ») :
// 4e place puis toutes les 12 fiches. Remise de data/partner-discounts.ts, meilleure note réelle de notre barème,
// prix annoncé par la marque (data/brands.ts). Lien partenaire signalé ; aucune note ni aucun ordre ne change.

export function DogChefCarte({ note }: { note: number | null }) {
  const brand = getBrandBySlug('dog-chef')
  const remise = shortDiscount('dog-chef')
  if (!brand) return null
  return (
    <li data-cta="boutique-grille" className="relative flex min-w-0 flex-col overflow-hidden rounded-card border-2 border-ink bg-paper">
      <div className="relative h-[130px] bg-cream-2 sm:h-[180px]">
        <Image src="/images/hero/dogchef-repas-frais.webp" alt="Repas frais en gamelle, photo d'illustration" fill sizes="(min-width: 1280px) 280px, 50vw" className="object-cover" />
        {note !== null ? (
          <span className={`absolute top-2.5 right-2.5 z-[1] grid size-10 place-items-center rounded-full font-display text-base font-black ring-[3px] ring-paper sm:size-11 sm:text-[17px] ${BAND_CLASSES[bandFor(note)]}`} aria-label={`Meilleure note Dog Chef : ${note} sur 100`}>{note}</span>
        ) : null}
        {remise ? <span className="absolute top-2.5 left-2.5 z-[1] rounded-pill bg-amber px-2 py-0.5 text-xs font-bold text-amber-ink">{remise}</span> : null}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-3.5">
        <span className="text-[12px] font-bold tracking-wide text-ink-3 uppercase">Repas frais · partenaire</span>
        <p className="m-0 font-display text-[17px] font-black leading-tight text-ink">Dog Chef</p>
        <p className="m-0 text-[14px] leading-snug text-ink-2">Repas cuisinés et livrés frais, portionnés selon le poids de ton chien.</p>
        {brand.facts?.price ? <p className="m-0 text-[13px] text-ink-3">{`${brand.facts.price}, selon Dog Chef`}</p> : null}
        <a href={toGo(brand.affiliateUrl)} target="_blank" rel="sponsored noopener" className="mt-auto inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-control bg-orange px-3 text-[15px] font-bold !text-ink !no-underline hover:!underline">Voir la box d&apos;essai</a>
        <span className="text-[12px] text-ink-3">Lien partenaire, sans effet sur la note.</span>
      </div>
    </li>
  )
}
