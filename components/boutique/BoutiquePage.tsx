import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { FaqItem, FaqList } from '@/components/article/Faq'
import Link from 'next/link'
import { SEGMENTS, type SegmentSlug } from '@/lib/scanner/rankings'
import { rankedRecipes, type RankedRecipe } from '@/lib/server/rankings'
import { offresPartenaires, type OffrePartenaire } from '@/lib/server/partner-offer'
import { compactDiscount, partnerSlugFromName } from '@/data/partner-discounts'
import { BOUTIQUE_PATH, FACETTES, HUB, fill, type Facette } from '@/lib/boutique/facettes'
import { frTypo } from '@/lib/utils'
import { BoutiqueListe, type BoutiqueItem } from './BoutiqueListe'
import { BoutiqueTete, Calculateur, Criteres, Profils, Races, Top5 } from './BoutiqueSections'
import { ProfilBandeau } from '@/components/rail/ProfilBandeau'
import { MobileActionBar } from '@/components/rail/MobileActionBar'

// @cdc boutique — page rayon « Croquettes pour chien » et ses pages filles : tête citable, produits tout de suite,
// tableau des 5 mieux notées, critères, races, FAQ (JSON-LD FAQPage). Rendu serveur, cartes au-delà de 24 au clic.

const GROUPES: { titre: string; slugs: SegmentSlug[] }[] = [
  { titre: 'Âge', slugs: ['chiot', 'adulte', 'senior'] },
  { titre: 'Taille', slugs: ['petit-chien', 'chien-moyen', 'grand-chien'] },
  { titre: 'Besoin', slugs: ['sterilise', 'sans-cereales', 'hypoallergeniques', 'digestion-sensible', 'surpoids'] },
]
const SEGS = GROUPES.flatMap((g) => g.slugs).map((s) => SEGMENTS.find((x) => x.slug === s)).filter((s) => s !== undefined)
const kgDe = (r: RankedRecipe) => r.buy?.prix?.prixKg ?? r.amazon?.prixKg ?? null

/** Plus petit prix au kilo parmi les recettes notées 70 ou plus (titre Google « Dès X €/kg »). */
export function prixDes(list: RankedRecipe[]): number | null {
  const kg = list.filter((r) => r.score >= 70).map(kgDe).filter((k): k is number => typeof k === 'number' && k > 0)
  return kg.length ? Math.min(...kg) : null
}

export async function croquettesDe(f: Facette | null): Promise<RankedRecipe[]> {
  const all = (await rankedRecipes()).filter((r) => r.noun === 'croquettes')
  const seg = f?.segment ? SEGMENTS.find((s) => s.slug === f.segment) : undefined
  const list = all.filter((r) => (!seg || seg.match(r)) && (f?.maxKg === undefined || ((kgDe(r) ?? Infinity) < f.maxKg)))
  return list.sort((a, b) => b.score - a.score || a.brand.localeCompare(b.brand))
}

function item(r: RankedRecipe, offres: Map<string, OffrePartenaire>): BoutiqueItem {
  const p = r.buy?.prix ?? null
  const o = offres.get(r.id) ?? null
  const partner = partnerSlugFromName(r.brand)
  return {
    recipe: { ...r, ingredients: r.ingredients.slice(0, 1) },
    kg: kgDe(r) ?? o?.kg ?? null,
    promo: Boolean((p?.prixAncien && p.prixAncien > p.prix) || o?.ancien),
    offre: o && o.prix !== null ? { prix: o.prix, ancien: o.ancien, kg: o.kg } : null,
    tags: SEGS.filter((s) => s.match(r)).map((s) => s.slug),
    remise: partner ? compactDiscount(partner) : null,
  }
}

export async function BoutiquePage({ facette }: { facette: Facette | null }) {
  const [list, offres] = await Promise.all([croquettesDe(facette), offresPartenaires()])
  const n = list.length
  const conf = facette ?? HUB
  const faq = conf.faq
  const groupes = GROUPES.map((g) => ({ titre: g.titre, choix: g.slugs.filter((s) => s !== facette?.segment).map((s) => ({ id: s as string, label: SEGMENTS.find((x) => x.slug === s)?.label ?? s })) })).filter((g) => g.choix.length)
  const profils = facette ? [] : await Promise.all(FACETTES.map(async (f) => ({ f, n: (await croquettesDe(f)).length })))
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((q) => ({ '@type': 'Question', name: frTypo(q.q), acceptedAnswer: { '@type': 'Answer', text: frTypo(q.a) } })) }
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-8 px-4 pt-4 pb-16 md:px-8 md:pt-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="flex flex-col gap-3">
        <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, ...(facette ? [{ label: 'Croquettes', href: BOUTIQUE_PATH }, { label: facette.label }] : [{ label: 'Croquettes' }])]} />
        <BoutiqueTete h1={conf.h1} chapo={fill(conf.chapo, n)} n={n} />
      </div>
      <ProfilBandeau nom="croquettes" />
      {facette ? (
        <nav aria-label="Autres profils" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          <Link href={BOUTIQUE_PATH} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3.5 py-2 text-sm font-semibold !text-ink !no-underline">Toutes les croquettes</Link>
          {FACETTES.filter((f) => f.slug !== facette.slug).map((f) => <Link key={f.slug} href={`${BOUTIQUE_PATH}/${f.slug}`} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3.5 py-2 text-sm font-semibold !text-ink !no-underline">{f.label}</Link>)}
        </nav>
      ) : <Profils facettes={profils.filter((p) => p.n >= 8)} />}
      <section aria-label={`Les ${n} croquettes`}><BoutiqueListe items={list.map((r) => item(r, offres))} groupes={groupes} nom="croquettes" /></section>
      <Calculateur className="lg:hidden" />
      <Top5 list={list} titre={`Les 5 croquettes ${facette ? `pour ${facette.label.toLowerCase()} ` : ''}les mieux notées`} classement={conf.classement} />
      {facette ? null : <Criteres />}
      <Races />
      <section aria-labelledby="faq" className="max-w-[45rem]">
        <h2 id="faq" className="m-0 mb-3 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight text-ink">{`Questions fréquentes sur les croquettes ${facette ? facette.h1[1] : 'pour chien'}`}</h2>
        <FaqList>{faq.map((q) => <FaqItem key={q.q} question={q.q}><p className="m-0">{q.a}</p></FaqItem>)}</FaqList>
      </section>
      <p className="m-0 max-w-[45rem] text-sm text-ink-3">Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi. En tant que Partenaire Amazon, on réalise un bénéfice sur les achats remplissant les conditions requises. La note ne dépend que de l&apos;étiquette.</p>
      <MobileActionBar />
    </div>
  )
}
