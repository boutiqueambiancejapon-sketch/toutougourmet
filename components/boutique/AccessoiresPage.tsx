import Link from 'next/link'
import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { FaqItem, FaqList } from '@/components/article/Faq'
import { ACCESSOIRES_PATH, RAYONS_ACCESSOIRES, type RayonAccessoire } from '@/lib/boutique/accessoires'
import { fill } from '@/lib/boutique/facettes'
import { accessoiresDe } from '@/lib/server/accessoires'
import { AMAZON_TAG } from '@/lib/server/amazon'
import { frTypo } from '@/lib/utils'
import { AccessoireCarte } from './AccessoireCarte'
import { MobileActionBar } from '@/components/rail/MobileActionBar'
import { BoutiqueTete } from './BoutiqueSections'

// @cdc boutique — page d'un rayon d'accessoires (comparatif façon facette) et page d'accueil des accessoires.
// Pas de classement ni de « meilleur » : on compare des critères publiés, rangés par prix.

const H2 = 'm-0 mb-3 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight text-ink'

export async function AccessoiresRayon({ rayon }: { rayon: RayonAccessoire }) {
  const list = await accessoiresDe(rayon.slug)
  const n = list.length
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: rayon.faq.map((q) => ({ '@type': 'Question', name: frTypo(q.q), acceptedAnswer: { '@type': 'Answer', text: frTypo(q.a) } })) }
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-8 px-4 pt-4 pb-16 md:px-8 md:pt-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="flex flex-col gap-3">
        <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Accessoires', href: ACCESSOIRES_PATH }, { label: rayon.label }]} />
        <BoutiqueTete h1={rayon.h1} chapo={fill(rayon.chapo, n)} n={n} unite="modèles comparés · prix Amazon du jour" />
      </div>
      <nav aria-label="Autres accessoires" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {RAYONS_ACCESSOIRES.filter((r) => r.slug !== rayon.slug).map((r) => <Link key={r.slug} href={`${ACCESSOIRES_PATH}/${r.slug}`} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3.5 py-2 text-sm font-semibold !text-ink !no-underline">{r.label}</Link>)}
      </nav>
      <section aria-label={`${n} modèles`}>
        <ol role="list" className="m-0 grid list-none gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((a) => <AccessoireCarte key={a.asin} a={a} tag={AMAZON_TAG} />)}
        </ol>
      </section>
      <section aria-labelledby="faq" className="max-w-[45rem]">
        <h2 id="faq" className={H2}>{`Questions fréquentes : ${rayon.label.toLowerCase()}`}</h2>
        <FaqList>{rayon.faq.map((q) => <FaqItem key={q.q} question={q.q}><p className="m-0">{q.a}</p></FaqItem>)}</FaqList>
      </section>
      <p className="m-0 max-w-[45rem] text-sm text-ink-3">Prix et caractéristiques relevés sur Amazon chaque nuit ; le prix affiché au moment de l&apos;achat fait foi. En tant que Partenaire Amazon, on réalise un bénéfice sur les achats remplissant les conditions requises.</p>
      <MobileActionBar />
    </div>
  )
}

export async function AccessoiresAccueil() {
  const rayons = await Promise.all(RAYONS_ACCESSOIRES.map(async (r) => ({ r, n: (await accessoiresDe(r.slug)).length })))
  const fonds = ['bg-amber-bg', 'bg-green-bg', 'bg-blue-bg', 'bg-rose-bg']
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-8 px-4 pt-4 pb-16 md:px-8 md:pt-6">
      <div className="flex flex-col gap-3">
        <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Accessoires' }]} />
        <h1 className="m-0 font-display text-[clamp(2.1rem,5vw,3.2rem)] font-black leading-[1.02] tracking-tight text-ink">Accessoires pour les <span className="rounded-[12px] bg-rose px-[0.12em]">repas</span> du chien</h1>
        <p className="m-0 max-w-[40rem] text-[17px] leading-relaxed text-ink-2">Une gamelle qui ne glisse pas, un tapis de léchage pour les après-midi seul, une fontaine pour le chien qui boit peu, une boîte pour garder le sac frais : les modèles comparés sur leurs critères et leur prix Amazon du jour.</p>
      </div>
      <ul role="list" className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-4">
        {rayons.filter(({ n }) => n > 0).map(({ r, n }, i) => (
          <li key={r.slug}><Link href={`${ACCESSOIRES_PATH}/${r.slug}`} className={`flex min-h-24 flex-col justify-center gap-0.5 rounded-card px-4 py-3.5 !text-ink !no-underline hover:!underline ${fonds[i % 4]}`}><span className="font-semibold">{r.label}</span><span className="text-[13px] text-ink-2">{`${n} modèles comparés`}</span></Link></li>
        ))}
      </ul>
      <MobileActionBar />
    </div>
  )
}
