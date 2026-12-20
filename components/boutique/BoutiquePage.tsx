import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { FaqItem, FaqList } from '@/components/article/Faq'
import Link from 'next/link'
import { SEGMENTS, type SegmentSlug } from '@/lib/scanner/rankings'
import { rankedRecipes, type RankedRecipe } from '@/lib/server/rankings'
import { offresPartenaires, type OffrePartenaire } from '@/lib/server/partner-offer'
import { compactDiscount, partnerSlugFromName } from '@/data/partner-discounts'
import { BOUTIQUE_PATH, FACETTES, HUB, fill, type Facette } from '@/lib/boutique/facettes'
import { frTypo } from '@/lib/utils'
import { computeRation } from '@/lib/calculators'
import { BoutiqueListe, type BoutiqueItem } from './BoutiqueListe'
import { BoutiqueTete, Calculateur, Criteres, Races, Top5 } from './BoutiqueSections'
import type { Tuile } from './BoutiqueTuiles'
import { BonsPlans } from './BonsPlans'
import { PasCherPodium } from './PasCherPodium'
import { DogChefBandeau } from './DogChefBandeau'
import { DogChefCarte } from './DogChefCarte'
import { notesPartenaires } from '@/lib/server/scanner-catalog'
import { AutourGamelle, BoutiqueRayons } from './BoutiqueRayons'
import { ProfilBandeau } from '@/components/rail/ProfilBandeau'
import { MobileActionBar } from '@/components/rail/MobileActionBar'
import { GROUPES_TYPE_PROTEINE, tagsTypeProteine } from '@/lib/boutique/types-proteines'
import { GuideDuProfil } from '@/components/cluster/ClusterCroquettes'
import { profilCroquettes } from '@/lib/cluster-croquettes'

// @cdc boutique — page rayon « Croquettes pour chien » et ses pages filles (maquette scanner-boutique.html#boutique) :
// tête citable, bandeau « Pour ton chien », tuiles qui filtrent, bons plans du jour, filtres à gauche et grille, bandeau
// Dog Chef après la 6e fiche, tableau des 5 mieux notées, critères, races, une seule FAQ (JSON-LD FAQPage) en bas.

const GROUPES: { titre: string; slugs: SegmentSlug[] }[] = [
  { titre: 'Âge', slugs: ['chiot', 'adulte', 'senior'] },
  { titre: 'Taille', slugs: ['petit-chien', 'chien-moyen', 'grand-chien'] },
  { titre: 'Besoin', slugs: ['sterilise', 'sans-cereales', 'hypoallergeniques', 'digestion-sensible', 'surpoids'] },
]
const SEGS = GROUPES.flatMap((g) => g.slugs).map((s) => SEGMENTS.find((x) => x.slug === s)).filter((s) => s !== undefined)
const kgDe = (r: RankedRecipe) => r.buy?.prix?.prixKg ?? r.amazon?.prixKg ?? null
/** Ration d'un chien adulte de 10 kg, activité normale (formule de /outils/ration), en grammes de croquettes. */
const G10 = computeRation({ animal: 'chien', weightKg: 10, ageGroup: 'adulte', activityLevel: 'normal', sterilized: false }).gKibble
const marchandDe = (store: string) => (store === 'Maxi Zoo' ? 'Maxi Zoo' : store === 'Amazon' ? 'Amazon' : 'Site de la marque')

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
  const kg = kgDe(r) ?? o?.kg ?? null
  const marchands = new Set<string>([...(r.buy ? [r.buy.amazon ? 'Amazon' : marchandDe(r.buy.store)] : []), ...(r.amazon ? ['Amazon'] : [])])
  return {
    recipe: { ...r, ingredients: r.ingredients.slice(0, 1) },
    kg,
    jour: kg ? (kg * G10) / 1000 : null,
    marchands: [...marchands],
    promo: Boolean((p?.prixAncien && p.prixAncien > p.prix) || o?.ancien),
    offre: o && o.prix !== null ? { prix: o.prix, ancien: o.ancien, kg: o.kg } : null,
    tags: [...SEGS.filter((s) => s.match(r)).map((s) => s.slug), ...tagsTypeProteine(r.brand, r.name, r.ingredients[0])],
    remise: partner ? compactDiscount(partner) : null,
  }
}

export async function BoutiquePage({ facette }: { facette: Facette | null }) {
  const [list, offres] = await Promise.all([croquettesDe(facette), offresPartenaires()])
  const n = list.length
  const conf = facette ?? HUB
  const faq = conf.faq
  const items = list.map((r) => item(r, offres))
  const premium = facette?.slug === 'pas-cher' ? (await croquettesDe(null)).map((r) => item(r, offres)).find((i) => i.jour) ?? null : null
  const groupes = GROUPES.map((g) => ({ titre: g.titre, choix: g.slugs.filter((s) => s !== facette?.segment).map((s) => ({ id: s as string, label: SEGMENTS.find((x) => x.slug === s)?.label ?? s })) })).filter((g) => g.choix.length).concat(GROUPES_TYPE_PROTEINE)
  const profils = facette ? [] : await Promise.all(FACETTES.map(async (f) => ({ f, n: (await croquettesDe(f)).length })))
  const tuiles: Tuile[] = profils.filter((p) => p.n >= 8).map(({ f, n: c }) => ({ slug: f.slug, label: f.label, n: c, href: `${BOUTIQUE_PATH}/${f.slug}`, ...(f.segment ? { tag: f.segment } : { budget: f.maxKg }) }))
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((q) => ({ '@type': 'Question', name: frTypo(q.q), acceptedAnswer: { '@type': 'Answer', text: frTypo(q.a) } })) }
  const apres = (
    <>
      <Calculateur className="lg:hidden" />
      <Top5 list={list} titre={`Les 5 croquettes ${facette ? `pour ${facette.label.toLowerCase()} ` : ''}les mieux notées`} classement={conf.classement} />
      {facette ? null : <AutourGamelle />}
      {facette ? null : <Criteres />}
      <Races />
      <section aria-labelledby="faq" className="max-w-[45rem]">
        <h2 id="faq" className="m-0 mb-3 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight text-ink">{`Questions fréquentes sur les croquettes ${facette ? facette.h1[1] : 'pour chien'}`}</h2>
        <FaqList>{faq.map((q) => <FaqItem key={q.q} question={q.q}><p className="m-0">{q.a}</p></FaqItem>)}</FaqList>
      </section>
      <p className="m-0 max-w-[45rem] text-sm text-ink-3">Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi. En tant que Partenaire Amazon, on réalise un bénéfice sur les achats remplissant les conditions requises. La note ne dépend que de l&apos;étiquette.</p>
    </>
  )
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-7 px-4 pt-4 pb-16 md:px-8 md:pt-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="flex flex-col gap-3">
        <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, ...(facette ? [{ label: 'Croquettes', href: BOUTIQUE_PATH }, { label: facette.label }] : [{ label: 'Croquettes' }])]} />
        <BoutiqueTete h1={conf.h1} chapo={fill(conf.chapo, n)} n={n} />
        {facette && profilCroquettes(facette.slug) ? <GuideDuProfil profil={profilCroquettes(facette.slug)!} /> : null}
      </div>
      {facette ? null : <BoutiqueRayons actif="croquettes" />}
      <ProfilBandeau nom="croquettes" />
      {facette ? (
        <nav aria-label="Autres profils" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          <Link href={BOUTIQUE_PATH} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3.5 py-2 text-sm font-semibold !text-ink !no-underline">Toutes les croquettes</Link>
          {FACETTES.filter((f) => f.slug !== facette.slug).map((f) => <Link key={f.slug} href={`${BOUTIQUE_PATH}/${f.slug}`} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3.5 py-2 text-sm font-semibold !text-ink !no-underline">{f.label}</Link>)}
        </nav>
      ) : null}
      <section aria-label={`Les ${n} croquettes`}>
        <BoutiqueListe items={items} groupes={groupes} nom="croquettes" tuiles={tuiles} avant={<>{facette?.slug === 'pas-cher' ? <PasCherPodium items={items} grammes={G10} premium={premium} /> : null}<BonsPlans items={items} /></>} bandeau={<DogChefBandeau />} apres={apres} carte={<DogChefCarte note={(await notesPartenaires())['dog-chef']} />} />
      </section>
      <MobileActionBar filtrer />
    </div>
  )
}
