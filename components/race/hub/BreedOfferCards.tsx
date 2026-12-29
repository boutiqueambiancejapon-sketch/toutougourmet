import Link from 'next/link'
import type { ReactNode } from 'react'
import { PartnerButton } from '@/components/cro/PartnerButton'
import { ProductPhoto } from '@/components/scanner/ProductPhoto'
import { ScoreBadge } from '@/components/scanner/ScoreBadge'
import { Illustration } from '@/components/ui/Illustration'
import { getBrandBySlug } from '@/data/brands'
import type { Breed } from '@/data/breeds'
import { DOGCHEF_GRID_DATE } from '@/data/dogchef-grid'
import { compactDiscount } from '@/data/partner-discounts'
import { toGo } from '@/lib/go'
import { heroFigures } from '@/lib/race-hero-offres'
import { euros } from '@/lib/scanner/prix'
import type { BreedFood, BreedFoods } from '@/lib/server/breed-hub'
import { OFFERS_ID } from './BreedOffersHero'

// @cdc affiliation — offres du haut de page race (maquette du 29/12/2026) : les 3 premières croquettes du classement du
// gabarit, dans l'ordre du classement (aucun partenaire remonté), puis Dog Chef à part, sous « Repas frais », avec son prix
// de départ publié et la remise de data/partner-discounts.ts. Clics mesurés sous la place « race-hero-offres ».

export const HERO_OFFERS_PLACE = 'race-hero-offres'
const BTN = 'mt-auto inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-control px-3 text-[15px] font-bold no-underline hover:underline'
const court = (s: string) => s.replace(/ Pet Food$| Direct$/, '')

function Card({ tag, media, title, why, price, extra, children }: { tag: string; media: ReactNode; title: string; why: string; price: ReactNode; extra?: string; children: ReactNode }) {
  return (
    <li className="relative flex w-[64%] max-w-[260px] shrink-0 snap-start flex-col gap-1.5 rounded-card border border-line bg-paper p-3 md:w-auto md:max-w-none">
      <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-box bg-cream-2">{media}</div>
      <span className="text-xs font-semibold text-ink-3">{tag}</span>
      <b className="line-clamp-2 text-[15px] leading-snug text-ink">{title}</b>
      <span className="line-clamp-2 text-sm leading-snug text-ink-2">{why}</span>
      <span className="text-sm text-ink">{price}</span>
      {extra ? <span className="text-sm font-bold text-orange-ink">{extra}</span> : null}
      {children}
    </li>
  )
}

function KibbleCard({ food, rank }: { food: BreedFood; rank: number }) {
  const { recipe: r, prixKg, store } = food
  const buy = r.buy ?? (r.amazon ? { store: 'Amazon', href: r.amazon.href } : null)
  const first = r.ingredients[0]
  return (
    <Card
      tag={`N°${rank} du classement`}
      media={<><ProductPhoto src={r.image} size="lg" /><span className="absolute right-2 top-2"><ScoreBadge score={r.score} /></span></>}
      title={`${r.brand} ${r.name}`}
      why={first ? `${first} en premier ingrédient` : `Note de ${r.score} sur 100`}
      price={prixKg ? <><b className="font-display text-lg font-black">{euros(prixKg)}</b>{` le kg chez ${store}`}</> : 'Prix sur le site du vendeur'}
    >
      {buy ? (
        <a href={toGo(buy.href)} target="_blank" rel="sponsored nofollow noopener" data-rang={String(rank)} className={`${BTN} bg-orange text-ink`}>{`Voir chez ${court(buy.store)}`}</a>
      ) : (
        <Link href={r.href} className={`${BTN} border border-ink bg-paper text-ink`}>Voir la fiche</Link>
      )}
    </Card>
  )
}

function FreshCard({ breed }: { breed: Breed }) {
  const brand = getBrandBySlug('dog-chef')
  const { freshMonth, mid } = heroFigures(breed)
  if (!brand || !freshMonth || !mid) return null
  const promo = compactDiscount('dog-chef')
  return (
    <Card
      tag="Repas frais"
      media={<Illustration slot="brand-dogchef" alt="" fill sizes="280px" className="!rounded-none" />}
      title={brand.name}
      why="Repas cuisinés selon son profil, livrés au frais"
      extra={promo ?? undefined}
      price={<><b className="font-display text-lg font-black">{`dès ${freshMonth} €`}</b>{` par mois pour ${mid.toLocaleString('fr-FR')}\u00a0kg`}</>}
    >
      <PartnerButton href={brand.affiliateUrl} fallback="Voir l'offre" srLabel="(Dog Chef, nouvel onglet)" className={`${BTN} bg-ink text-cream`} />
    </Card>
  )
}

export function BreedOfferCards({ breed, data }: { breed: Breed; data: BreedFoods | null }) {
  const foods = data?.foods.slice(0, 3) ?? []
  if (!foods.length) return null
  const date = new Date(DOGCHEF_GRID_DATE).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <section id={OFFERS_ID} aria-label={`Offres pour un ${breed.name}`} data-cta={HERO_OFFERS_PLACE} className="flex scroll-mt-32 flex-col gap-2">
      <ul role="list" className="-mx-4 my-0 flex list-none snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4">
        {foods.map((f, i) => <KibbleCard key={f.recipe.key} food={f} rank={i + 1} />)}
        <FreshCard breed={breed} />
      </ul>
      <p className="m-0 text-xs leading-relaxed text-ink-3">
        {`Croquettes : classement ${data!.segment.audience} par note de composition sur 100, sans tenir compte des partenaires. Dog Chef : prix de départ publié le ${date} pour un adulte stérilisé, livraison comprise. Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi.`}
      </p>
    </section>
  )
}
