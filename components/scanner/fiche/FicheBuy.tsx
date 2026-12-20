import type { BuyLink } from '@/lib/scanner/buy-link'
import { libelleMarchand, ordreMarchands, type OffreMarchand } from '@/lib/scanner/ordre-marchands'
import { euros } from '@/lib/scanner/prix'
import type { OffreAmazon } from '@/lib/server/amazon'
import { toGo } from '@/lib/go'
import { AlertePrix } from '@/components/alertes/AlertePrix'

// @cdc lot 6 — carte « Où l'acheter ? » d'une fiche : lien partenaire déclaré comme tel, clic mesuré par data-cta.
// V3 lot 2 (maquette scanner-boutique.html#resultat) : Maxi Zoo et Amazon côte à côte. Depuis le 20/12/2026, Amazon devant quand son prix est frais et « Moins cher » au kilo (écart d'au moins 2 %)
// (lib/scanner/ordre-marchands.ts), puis l'alerte prix par e-mail.

const BTN = 'inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control px-4 text-center font-semibold no-underline'
const MENTION_AMAZON = 'En tant que Partenaire Amazon, on réalise un bénéfice sur les achats remplissant les conditions requises.'

interface Offre { magasin: string; href: string; prix: number | null; prixKg: number | null; best: boolean; ecart: number | null; cta: string; rang: 'principal' | 'secondaire' }

function Carte({ o }: { o: Offre }) {
  return (
    <div className={`flex flex-col gap-2 rounded-box p-4 ${o.best ? 'border-2 border-green-ink bg-green-bg' : 'border border-line bg-paper'}`}>
      <p className="m-0 flex flex-wrap items-center gap-2 text-base font-bold text-ink">
        {o.magasin}
        {o.best ? <span className="rounded-pill bg-paper px-2 py-0.5 text-xs font-bold text-green-ink">Moins cher</span> : null}
      </p>
      {o.prixKg !== null ? <p className="m-0 font-display text-2xl font-black text-ink">{`${euros(o.prixKg)} le kg`}</p> : null}
      {o.prix !== null ? <p className="m-0 text-sm text-ink-2">{`${euros(o.prix)} le sac${o.best && o.ecart ? ` · ${euros(o.ecart)} de moins` : ''}`}</p> : <p className="m-0 text-sm text-ink-2">Prix à vérifier sur le site</p>}
      <a href={toGo(o.href)} rel="sponsored nofollow noopener" target="_blank" data-cta={o.cta} data-rang={o.rang} className={`${BTN} mt-auto ${o.rang === 'principal' ? 'bg-orange text-ink' : 'border border-ink bg-paper text-ink'}`}>
        {libelleMarchand(o.magasin)}
      </a>
    </div>
  )
}

export function FicheBuy({ link, amazon = null, alerte = null }: { link: BuyLink | null; amazon?: OffreAmazon | null; alerte?: { foodAnalysisId: string; produit: string } | null }) {
  if (!link) return null
  const ordre = ordreMarchands(link, amazon)
  if (!ordre) return null
  const ecart = ordre.moinsCher && ordre.secondaire && ordre.principal.prix !== null && ordre.secondaire.prix !== null ? Math.abs(ordre.principal.prix - ordre.secondaire.prix) : null
  const vers = (o: OffreMarchand, rang: 'principal' | 'secondaire'): Offre => ({
    magasin: o.store, href: o.href, prix: o.prix, prixKg: o.prixKg, best: ordre.moinsCher === rang, ecart,
    cta: o.store === 'Amazon' && !link.amazon ? 'fiche-achat-amazon' : 'fiche-achat', rang,
  })
  const offres = ordre.secondaire ? [vers(ordre.principal, 'principal'), vers(ordre.secondaire, 'secondaire')] : [vers(ordre.principal, 'principal')]
  const bas = offres.filter((o) => o.prixKg !== null).sort((a, b) => (a.prixKg as number) - (b.prixKg as number))[0]
  return (
    <section aria-labelledby="acheter" className="flex flex-col gap-3">
      <h2 id="acheter" className="m-0 font-display text-2xl font-black text-ink">
        {alerte ? `Où acheter ${alerte.produit} le moins cher ?` : 'Où l’acheter ?'}
      </h2>
      <div className={`grid gap-3 ${offres.length > 1 ? 'sm:grid-cols-2' : ''}`}>
        {offres.map((o) => <Carte key={o.cta} o={o} />)}
      </div>
      {alerte && bas ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-box bg-amber-bg p-3">
          <p className="m-0 text-[15px] text-ink">Alerte prix : un e-mail dès qu&apos;il baisse de 5 % au kilo.</p>
          <AlertePrix cible="fiche" source="fiche" foodAnalysisId={alerte.foodAnalysisId} produit={alerte.produit} prixKg={bas.prixKg} magasin={bas.magasin} />
        </div>
      ) : null}
      <p className="m-0 text-sm text-ink-2">
        {link.amazon && !link.exact
          ? `Recherche sur Amazon : tu peux tomber sur une autre variante, vérifie la référence avant de commander. ${MENTION_AMAZON}`
          : link.amazon
            ? `Lien vers la page du produit sur Amazon. ${MENTION_AMAZON}`
            : 'Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi. Vérifie la référence et le prix sur le site.'}
        {amazon ? ` Prix Amazon relevé le ${amazon.releve}, il peut avoir changé depuis.${link.amazon ? '' : ` ${MENTION_AMAZON}`}` : ''}
      </p>
    </section>
  )
}
