import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { FaqItem, FaqList } from '@/components/article/Faq'
import { AlertePrix } from '@/components/alertes/AlertePrix'
import { PromoDeals } from '@/components/promos/PromoDeals'
import { WithRail } from '@/components/rail/PageRail'
import { RailCodes } from '@/components/promos/RailCodes'
import { MobileActionBar } from '@/components/rail/MobileActionBar'
import { dealsDuJour } from '@/lib/server/deals'
import { marquesPromo, NOTE_MIN_PROMO } from '@/lib/server/promos'

// @cdc V3 lot 4 — page des baisses de prix du jour (maquette public.html#promo), adresse, titre et H1 gardés : prix barré
// Maxi Zoo et promotions des flux partenaires, seulement les aliments notés 70/100 ou plus (décision du 12/11/2026), prix
// au kilo et baisse en %. Les codes des marques livrées à domicile restent sur /codes-promo (anti-cannibalisation).

export const revalidate = 3600
const H2 = 'm-0 font-display text-2xl font-black text-ink'

const FAQ = [
  { q: 'Quand les croquettes sont-elles le moins chères ?', a: "Les grosses baisses tombent souvent pendant le Black Friday, les soldes et les semaines « animaux » des enseignes. L'alerte prix t'évite de surveiller." },
  { q: 'Un gros sac est-il toujours plus rentable ?', a: 'Au kilo, presque toujours. Vérifie que ton chien le finit dans les 6 semaines après ouverture.' },
  { q: 'Pourquoi comparer au kilo ?', a: "Les tailles de sac changent d'un marchand à l'autre. Le prix au kilo est le seul qui se compare." },
  { q: "D'où viennent ces prix ?", a: 'Du catalogue Maxi Zoo relevé chaque nuit et des sites des marques partenaires. Toutou touche une commission si tu achètes, sans effet sur le prix ni sur la note.' },
]

export async function generateMetadata(): Promise<Metadata> {
  const { deals } = await dealsDuJour()
  return {
    title: { absolute: 'Promo croquettes chien : les offres bien notées du moment' },
    description: 'Promos croquettes, pâtées et friandises pour chien chez Maxi Zoo et les marques, triées par baisse : seulement les produits notés 70/100 ou plus. Prix au kilo du jour.',
    alternates: { canonical: 'https://www.toutou-gourmet.com/promo-croquettes-chien' },
    robots: deals.length >= 5 ? undefined : { index: false, follow: true },
  }
}

export default async function PromosPage() {
  const [{ deals, releve }, marques] = await Promise.all([dealsDuJour(), marquesPromo()])
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) }
  const pl = deals.length > 1 ? 's' : ''
  return (
    <div className="v2 mx-auto max-w-page px-4 pt-4 pb-16 md:px-8 md:pt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <WithRail options={{ titre: 'Les promos de ses croquettes', texte: "Avec son profil, tu retrouves l'aliment de ton chien et son prix du jour en un clic.", prix: false }} top={<RailCodes />}>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Croquettes', href: '/croquettes-chien' }, { label: 'Promo croquettes chien' }]} />
            <h1 className="m-0 font-display text-[clamp(1.9rem,4.5vw,2.6rem)] font-black leading-[1.05] tracking-tight text-ink">Promo croquettes chien : les offres bien notées du moment</h1>
            <p className="m-0 rounded-card border border-line bg-paper p-4 text-lg leading-relaxed text-ink-2">
              {deals.length
                ? <>Aujourd&apos;hui, <b className="text-ink">{`${deals.length} aliment${pl} noté${pl} ${NOTE_MIN_PROMO} ou plus`}</b>{` coûte${deals.length > 1 ? 'nt' : ''} moins cher que leur prix habituel chez Maxi Zoo ou chez la marque. Ils sont rangés par baisse, avec le prix au kilo et la note de chaque aliment.`}</>
                : "Aucun aliment bien noté n'est en promotion aujourd'hui. La liste se met à jour chaque nuit."}
            </p>
            <p className="m-0 text-sm text-ink-3">{`${releve ? `Prix relevés le ${new Date(`${releve}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}. ` : ''}Ils peuvent changer chez le marchand. La note ne dépend que de l'étiquette, jamais de la promotion.`}</p>
          </div>
          {deals.length ? <PromoDeals deals={deals} /> : null}
          {/* @cdc V3 lot 2 — « Être prévenu des promos », double confirmation par e-mail. */}
          <div className="flex flex-col gap-3 rounded-card bg-amber-bg p-4 md:flex-row md:items-center md:justify-between">
            <p className="m-0 text-[15px] leading-relaxed text-ink"><b className="block">Être prévenu quand un aliment baisse</b>Un e-mail quand une croquette bien notée passe en promotion, une fois par semaine au plus.</p>
            <AlertePrix cible="promos" source="promo-croquettes" label="Être prévenu des promos" />
          </div>
          <div className="flex flex-col gap-3 rounded-card bg-ink p-5 md:flex-row md:items-center md:justify-between">
            <p className="m-0 text-[15px] text-[#D8CFC4]"><b className="block font-display text-[19px] font-black text-paper">Codes promo des marques</b>Franklin, Dog Chef, Elmut, Dogfy Diet, Ultra Premium Direct : les remises en cours des marques livrées chez toi.</p>
            <Link href="/codes-promo" className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control bg-orange px-5 font-semibold !text-ink !no-underline hover:!underline">Voir les codes promo</Link>
          </div>
          {marques.length ? (
            <section aria-labelledby="par-marque" className="flex flex-col gap-2">
              <h2 id="par-marque" className={H2}>Promo croquettes par marque</h2>
              <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
                {marques.map((m) => <li key={m.slug}><Link href={`/promo-croquettes-chien/${m.slug}`} className="inline-flex min-h-11 items-center whitespace-nowrap rounded-pill border border-line bg-paper px-3 text-sm font-semibold text-ink no-underline hover:underline">{m.nom}</Link></li>)}
              </ul>
            </section>
          ) : null}
          <section aria-labelledby="faq" className="flex flex-col">
            <h2 id="faq" className={H2}>Questions fréquentes sur les promos croquettes</h2>
            <FaqList>{FAQ.map((x) => <FaqItem key={x.q} question={x.q}><p className="m-0">{x.a}</p></FaqItem>)}</FaqList>
          </section>
          <p className="m-0 text-sm leading-relaxed text-ink-3">
            Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi. Pour comparer sans promotion, vois les{' '}
            <Link href="/meilleures-croquettes" className="font-semibold text-orange-ink underline underline-offset-2">classements par note</Link>.
          </p>
        </div>
      </WithRail>
      <MobileActionBar />
    </div>
  )
}
