import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { FaqItem, FaqList } from '@/components/article/Faq'
import { complementsNotes, type RankedRecipe } from '@/lib/server/rankings'
import { offresPartenaires } from '@/lib/server/partner-offer'
import { compactDiscount, partnerSlugFromName } from '@/data/partner-discounts'
import { BESOINS, COMPLEMENTS } from '@/lib/boutique/complements'
import { fill } from '@/lib/boutique/facettes'
import { frTypo } from '@/lib/utils'
import { BoutiqueListe, type BoutiqueItem } from './BoutiqueListe'
import { MobileActionBar } from '@/components/rail/MobileActionBar'
import { BoutiqueTete, Top5 } from './BoutiqueSections'

// @cdc boutique — page rayon des compléments : mêmes blocs que les croquettes, besoins lus dans le nom du produit,
// pas de prix au kilo (dose et format varient trop). Ton sobre : jamais de promesse de soin, renvoi au vétérinaire.

export async function complementsTries(): Promise<RankedRecipe[]> {
  return (await complementsNotes()).sort((a, b) => b.score - a.score || a.brand.localeCompare(b.brand))
}

export async function ComplementsPage() {
  const [list, offres] = await Promise.all([complementsTries(), offresPartenaires()])
  const n = list.length
  const items: BoutiqueItem[] = list.map((r) => {
    const o = offres.get(r.id) ?? null
    const p = r.buy?.prix ?? null
    const partner = partnerSlugFromName(r.brand)
    return {
      // Pas de prix au kilo pour un complément (dose et format trop différents).
      recipe: { ...r, ingredients: r.ingredients.slice(0, 1), buy: r.buy?.prix ? { ...r.buy, prix: { ...r.buy.prix, prixKg: null } } : r.buy },
      kg: null,
      promo: Boolean((p?.prixAncien && p.prixAncien > p.prix) || o?.ancien),
      offre: o && o.prix !== null ? { prix: o.prix, ancien: o.ancien, kg: null } : null,
      tags: BESOINS.filter((b) => b.re.test(r.name)).map((b) => b.id),
      remise: partner ? compactDiscount(partner) : null,
    }
  })
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: COMPLEMENTS.faq.map((q) => ({ '@type': 'Question', name: frTypo(q.q), acceptedAnswer: { '@type': 'Answer', text: frTypo(q.a) } })) }
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-8 px-4 pt-4 pb-16 md:px-8 md:pt-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="flex flex-col gap-3">
        <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Compléments alimentaires' }]} />
        <BoutiqueTete h1={COMPLEMENTS.h1} chapo={fill(COMPLEMENTS.chapo, n)} n={n} unite="produits notés · prix relevés chaque heure" />
      </div>
      <section aria-label={`Les ${n} compléments`}>
        <BoutiqueListe items={items} groupes={[{ titre: 'Besoin', choix: BESOINS.map((b) => ({ id: b.id, label: b.label })) }]} nom="compléments" />
      </section>
      <Top5 list={list} titre="Les 5 compléments les mieux notés" aliments={false} />
      <section aria-labelledby="faq" className="max-w-[45rem]">
        <h2 id="faq" className="m-0 mb-3 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight text-ink">Questions fréquentes sur les compléments pour chien</h2>
        <FaqList>{COMPLEMENTS.faq.map((q) => <FaqItem key={q.q} question={q.q}><p className="m-0">{q.a}</p></FaqItem>)}</FaqList>
      </section>
      <p className="m-0 max-w-[45rem] text-sm text-ink-3">Un complément ne soigne pas : en cas de douleur, de démangeaisons ou de troubles digestifs, parles-en à ton vétérinaire. Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi.</p>
      <MobileActionBar />
    </div>
  )
}
