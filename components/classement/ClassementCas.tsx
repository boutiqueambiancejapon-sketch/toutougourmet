import Link from 'next/link'
import { getBrandBySlug } from '@/data/brands'
import { CONFIRMED_DISCOUNTS, shortDiscount } from '@/data/partner-discounts'
import { toGo } from '@/lib/go'
import { euros } from '@/lib/scanner/prix'
import type { RankedRecipe } from '@/lib/server/rankings'
import { titleTypo } from '@/lib/title-typo'
import { libelleMarchand } from '@/lib/scanner/ordre-marchands'
import { nomRecette, premierIngredient, prixKgOf, toLigne, type Cas } from './classement-data'
import { Note, Vignette } from './ClassementLigne'

// @cdc V3 classement — « selon ton chien » et encart Dog Chef discret (maquette validée le 19/12/2026).
// Dog Chef n'apparaît que s'il figure dans la liste : son rang vient du barème, jamais de la commission.

export function ClassementCas({ cas }: { cas: Cas[] }) {
  if (cas.length < 2) return null
  return (
    <section aria-labelledby="t-cas" className="flex flex-col gap-3">
      <h2 id="t-cas" className="m-0 font-display text-[clamp(22px,2.6vw,28px)] font-bold leading-tight text-ink">{titleTypo('Quelles croquettes choisir selon ton chien ?')}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cas.map((c) => {
          const l = toLigne(c.recette, 0)
          const kg = prixKgOf(c.recette)
          return (
            <div key={c.titre} className="flex flex-col gap-2 rounded-[14px] border border-line bg-paper px-4 py-3.5">
              <span className="font-display text-[19px] font-bold text-ink">{c.titre}</span>
              <span className="-mt-1.5 text-[13px] text-ink-3">{c.sous}</span>
              <div className="flex items-center gap-2.5">
                <Vignette src={l.image} />
                <div>
                  <Link href={l.href} className="text-sm font-semibold leading-snug !text-ink !no-underline hover:!underline">{l.nom}</Link>
                  <div className="mt-1 flex items-center gap-2 text-[13px] text-ink-3"><Note ligne={l} small />{kg !== null ? <span>{`${euros(kg)}/kg`}</span> : null}</div>
                </div>
              </div>
              {c.texte ? <p className="m-0 text-sm leading-normal text-ink-2">{c.texte}</p> : null}
              {l.buyHref && l.store ? (
                <a href={toGo(l.buyHref)} rel="sponsored nofollow noopener" target="_blank" data-cta="classement-cas" data-rang="principal" className="self-start whitespace-nowrap text-sm font-semibold !text-orange-ink">
                  {libelleMarchand(l.store)}
                </a>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function ClassementDogChef({ shown }: { shown: RankedRecipe[] }) {
  const i = shown.findIndex((r) => /^dog chef/i.test(r.brand))
  const brand = getBrandBySlug('dog-chef')
  if (i < 0 || !brand) return null
  const r = shown[i]
  const premier = premierIngredient(r)
  const remise = CONFIRMED_DISCOUNTS['dog-chef']
  const court = shortDiscount('dog-chef')
  return (
    <aside aria-label="Dog Chef" className="flex flex-wrap items-center gap-3.5 rounded-[14px] border border-dashed border-line-2 bg-amber-bg px-4 py-3.5">
      <span aria-hidden="true" className="grid size-12 place-items-center rounded-[10px] bg-cream-2 font-display text-sm font-bold text-ink-2">DC</span>
      <p className="m-0 min-w-[220px] flex-1 text-sm leading-normal text-ink">
        <b>{`${nomRecette(r)}, ${r.score}/100`}</b>
        {`, ${i + 1}${i === 0 ? 'er' : 'e'} du classement${premier ? ` : ${premier.toLowerCase()} en premier ingrédient` : ''}, livré chez toi.`}
        {remise && court ? <> <span className="inline-block rounded-md bg-orange px-1.5 text-[13px] font-bold text-ink">{court}</span>{`${remise.slice(court.length)}.`}</> : null}
      </p>
      <a href={toGo(brand.affiliateUrl)} rel="sponsored nofollow noopener" target="_blank" data-cta="classement-dogchef" className="inline-flex items-center whitespace-nowrap rounded-pill bg-orange px-4 py-2 text-sm font-semibold !text-ink !no-underline hover:!underline">
        Voir l’offre Dog Chef
      </a>
    </aside>
  )
}
