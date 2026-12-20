import { PrixLigne } from '../PrixLigne'
import type { BuyLink } from '@/lib/scanner/buy-link'
import { libelleMarchand, ordreMarchands, type OffreMarchand } from '@/lib/scanner/ordre-marchands'
import { dateReleve, euros } from '@/lib/scanner/prix'
import type { OffreAmazon } from '@/lib/server/amazon'
import { toGo } from '@/lib/go'

// @cdc lot 6 — comparateur du haut de fiche (propriétaire, 28/11/2026) : Maxi Zoo et Amazon côte à côte, prix et prix au kilo.
// Ordre des boutons (20/12/2026) : Amazon devant quand son prix est frais, « Moins cher » au kilo (écart d'au moins 2 %).
// Liens partenaires déclarés, clics mesurés (data-cta, data-rang).

const BTN = 'inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-control px-4 font-semibold no-underline hover:underline'

function Badge() {
  return <span className="whitespace-nowrap rounded-pill bg-green-bg px-2 py-0.5 text-xs font-bold text-green-ink">Moins cher</span>
}

function Offre({ o, rang, buy, moinsCher }: { o: OffreMarchand; rang: 'principal' | 'secondaire'; buy: BuyLink; moinsCher: boolean }) {
  const amazon = o.store === 'Amazon'
  return (
    <div className="flex flex-col gap-1">
      <a href={toGo(o.href)} rel="sponsored nofollow noopener" target="_blank" data-cta={amazon ? 'fiche-achat-haut-amazon' : 'fiche-achat-haut'} data-rang={rang} className={`${BTN} ${rang === 'principal' ? 'bg-orange text-ink' : 'border border-ink bg-paper text-ink'}`}>
        {libelleMarchand(o.store)}
      </a>
      <span className="flex flex-wrap items-center gap-2 text-sm text-ink-2">
        {!amazon && buy.prix ? <PrixLigne prix={buy.prix} compact /> : null}
        {!amazon && !buy.prix ? <span>{`Prix sur le site de ${o.store}`}</span> : null}
        {amazon && o.prix !== null ? <span className="font-semibold text-ink">{euros(o.prix)}</span> : null}
        {amazon && o.prixKg !== null ? <span>{`· ${euros(o.prixKg)}/kg`}</span> : null}
        {moinsCher ? <Badge /> : null}
      </span>
    </div>
  )
}

export function FicheCompare({ buy, amazon }: { buy: BuyLink; amazon: OffreAmazon }) {
  const ordre = ordreMarchands(buy, amazon)
  if (!ordre) return null
  return (
    <div className="flex flex-col gap-3" data-compare="maxizoo-amazon">
      <Offre o={ordre.principal} rang="principal" buy={buy} moinsCher={ordre.moinsCher === 'principal'} />
      {ordre.secondaire ? <Offre o={ordre.secondaire} rang="secondaire" buy={buy} moinsCher={ordre.moinsCher === 'secondaire'} /> : null}
      <p className="m-0 text-xs text-ink-2">
        {`Prix relevés${buy.prix ? ` le ${dateReleve(buy.prix)} chez ${buy.store} et` : ''} le ${amazon.releve} chez Amazon : ils peuvent avoir changé. Liens partenaires ; en tant que Partenaire Amazon, on réalise un bénéfice sur les achats remplissant les conditions requises.`}
      </p>
    </div>
  )
}
