import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { AlertePrix } from '@/components/alertes/AlertePrix'
import { RankRow } from '@/components/scanner/rankings/RankRow'
import { remise } from '@/lib/scanner/prix'
import type { FoodNoun } from '@/lib/scanner/food-noun'
import { rankedRecipes, type RankedRecipe } from '@/lib/server/rankings'
import { marquesPromo } from '@/lib/server/promos'

// @cdc affiliation — promotions Maxi Zoo du moment, croisées avec les notes du scanner (décision du propriétaire du
// 2026-11-12) : seulement les produits notés 70/100 ou plus, plus forte remise d'abord. Prix du fichier Awin relevé
// chaque nuit. Ouverte à Google à partir de 5 produits.

export const revalidate = 3600
const NOTE_MIN = 70
const GROUPES: { noun: FoodNoun; titre: string }[] = [
  { noun: 'croquettes', titre: 'Croquettes en promotion' },
  { noun: 'patee', titre: 'Pâtées en promotion' },
  { noun: 'friandise', titre: 'Friandises en promotion' },
]

async function promos(): Promise<RankedRecipe[]> {
  const all = await rankedRecipes().catch(() => [])
  return all
    .filter((r) => r.score >= NOTE_MIN && r.buy?.prix && remise(r.buy.prix))
    .sort((a, b) => (remise(b.buy!.prix!) ?? 0) - (remise(a.buy!.prix!) ?? 0) || b.score - a.score)
}

export async function generateMetadata(): Promise<Metadata> {
  const n = (await promos()).length
  return {
    title: { absolute: 'Promo croquettes chien : les offres bien notées du moment' },
    description: 'Promos croquettes, pâtées et friandises pour chien chez Maxi Zoo, triées par remise : seulement les produits notés 70/100 ou plus. Prix au kilo mis à jour chaque nuit.',
    alternates: { canonical: 'https://www.toutou-gourmet.com/promo-croquettes-chien' },
    robots: n >= 5 ? undefined : { index: false, follow: true },
  }
}

export default async function PromosPage() {
  const [liste, marques] = await Promise.all([promos(), marquesPromo()])
  const date = liste[0]?.buy?.prix?.releve
  return (
    <div className="v2 mx-auto flex max-w-prose flex-col gap-6 px-4 pt-4 pb-16 md:px-8 md:pt-8">
      <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Codes promo', href: '/codes-promo' }, { label: 'Promo croquettes chien' }]} />
      <header className="flex flex-col gap-3">
        <h1 className="m-0 font-display text-[clamp(1.9rem,5vw,2.6rem)] font-black leading-[1.05] tracking-tight text-ink">Promo croquettes chien : les offres bien notées du moment</h1>
        <p className="m-0 text-lg leading-relaxed text-ink-2">
          {`Croquettes, pâtées et friandises pour chien en promotion chez Maxi Zoo. Chaque nuit, on croise ces promotions avec les notes de notre scanner. Seuls les produits notés ${NOTE_MIN}/100 ou plus apparaissent ici, la plus forte remise en premier.`}
        </p>
        <p className="m-0 text-sm text-ink-2">
          {date ? `Prix relevés le ${new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}. ` : ''}
          Les prix peuvent changer chez Maxi Zoo. La note ne dépend que de l&apos;étiquette, jamais de la promotion.
        </p>
        {/* @cdc affiliation — rôles distincts (anti-cannibalisation, 2026-11-12) : ici les réductions en magasin ; les
            codes des marques livrées à domicile vivent sur /codes-promo. */}
        <p className="m-0 text-base text-ink-2">
          Pour Dog Chef, Franklin, Elmut, Dogfy Diet ou Ultra Premium Direct, livrés à domicile, la réduction passe par un code ou un lien : vois nos{' '}
          <Link href="/codes-promo" className="font-semibold text-orange-ink underline underline-offset-2">codes promo des marques partenaires</Link>.
        </p>
        <p className="m-0 text-base text-ink-2">
          Black Friday le 27 novembre&nbsp;: vois{' '}
          <Link href="/black-friday-croquettes-chien" className="font-semibold text-orange-ink underline underline-offset-2">les offres Black Friday pour chien</Link>.
        </p>
      </header>
      {/* @cdc V3 lot 2 — « Être prévenu des promos » (règle de l'usine du 11/12/2026), double confirmation par e-mail. */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-box bg-amber-bg p-4">
        <p className="m-0 text-[15px] leading-relaxed text-ink">Un e-mail quand une croquette bien notée passe en promotion, une fois par semaine au plus.</p>
        <AlertePrix cible="promos" source="promo-croquettes" label="Être prévenu des promos" />
      </div>
      {liste.length === 0 ? <p className="m-0 text-base text-ink-2">Aucun produit bien noté n&apos;est en promotion aujourd&apos;hui. Repasse demain : la liste est mise à jour chaque nuit.</p> : null}
      {GROUPES.map((g) => {
        const l = liste.filter((r) => r.noun === g.noun)
        if (!l.length) return null
        return (
          <section key={g.noun} aria-labelledby={`promo-${g.noun}`} className="flex flex-col gap-3">
            <h2 id={`promo-${g.noun}`} className="m-0 font-display text-2xl font-black text-ink">{g.titre}</h2>
            <ol role="list" className="m-0 flex list-none flex-col gap-3 p-0">
              {l.map((r, i) => <RankRow key={r.key} recipe={r} rank={i + 1} />)}
            </ol>
          </section>
        )
      })}
      {marques.length ? (
        <section aria-labelledby="par-marque" className="flex flex-col gap-2">
          <h2 id="par-marque" className="m-0 font-display text-2xl font-black text-ink">Promo croquettes par marque</h2>
          <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
            {marques.map((m) => <li key={m.slug}><Link href={`/promo-croquettes-chien/${m.slug}`} className="inline-flex min-h-11 items-center whitespace-nowrap rounded-pill border border-line bg-paper px-3 text-sm font-semibold text-ink no-underline hover:underline">{m.nom}</Link></li>)}
          </ul>
        </section>
      ) : null}
      <p className="m-0 text-sm leading-relaxed text-ink-2">
        Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi. Pour comparer sans promotion, vois nos{' '}
        <Link href="/meilleures-croquettes" className="font-semibold text-orange-ink underline underline-offset-2">classements par note</Link>.
      </p>
    </div>
  )
}
