import Link from 'next/link'
import { CONFIRMED_DISCOUNTS, type OfferSlug } from '@/data/partner-discounts'
import { PROMO_HUB_PATH, promoPath } from '@/data/promo-codes'
import { rankedRecipes } from '@/lib/server/rankings'

// @cdc accueil — « Les promos du moment » : remises confirmées des partenaires (data/partner-discounts.ts, seule source)
// et nombre réel de recettes bien notées en promotion chez Maxi Zoo aujourd'hui.

const PARTENAIRES: [OfferSlug, string][] = [['dog-chef', 'Dog Chef'], ['franklin', 'Franklin'], ['ultra-premium-direct', 'Ultra Premium Direct']]
const FONDS = ['bg-amber-bg', 'bg-green-bg', 'bg-blue-bg', 'bg-rose-bg']

export async function HomePromos() {
  const promos = (await rankedRecipes()).filter((r) => r.score >= 70 && r.buy?.prix?.prixAncien && r.buy.prix.prixAncien > r.buy.prix.prix).length
  const cartes = PARTENAIRES.flatMap(([slug, nom]) => {
    const d = CONFIRMED_DISCOUNTS[slug]
    const m = d?.match(/^(−\d+ %)\s*(.*)$/)
    return m ? [{ href: promoPath(slug), nom, gros: m[1], detail: m[2].replace(/^sur (la |le )?/, '').split(',')[0] }] : []
  })
  return (
    <section aria-labelledby="promos" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="promos" className="m-0 font-display text-2xl font-black text-ink">Les promos du moment</h2>
        <Link href={PROMO_HUB_PATH} className="text-sm font-semibold text-orange-ink no-underline hover:underline">Tous les codes promo →</Link>
      </div>
      <ul role="list" className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-4">
        {cartes.map((c, i) => (
          <li key={c.href}><Link href={c.href} className={`flex h-full flex-col gap-0.5 rounded-card px-4 py-3.5 !text-ink !no-underline hover:!underline ${FONDS[i]}`}><span className="text-[13px] text-ink-2">{c.nom}</span><b className="font-display text-2xl font-black">{c.gros}</b><span className="text-[13px] text-ink-2">{c.detail}</span></Link></li>
        ))}
        {promos ? (
          <li><Link href="/promo-croquettes-chien" className="flex h-full flex-col gap-0.5 rounded-card bg-rose-bg px-4 py-3.5 !text-ink !no-underline hover:!underline"><span className="text-[13px] text-ink-2">Maxi Zoo</span><b className="font-display text-2xl font-black">{promos}</b><span className="text-[13px] text-ink-2">recettes notées 70+ en promo aujourd&apos;hui</span></Link></li>
        ) : null}
      </ul>
    </section>
  )
}
