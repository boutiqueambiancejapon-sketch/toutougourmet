import { PrixLigne } from '../PrixLigne'
import { libelleMarchand, ordreMarchands } from '@/lib/scanner/ordre-marchands'
import { euros } from '@/lib/scanner/prix'
import Link from 'next/link'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import type { RankedRecipe } from '@/lib/server/rankings'
import { ProductPhoto } from '../ProductPhoto'
import { ScoreBadge } from '../ScoreBadge'
import { toGo } from '@/lib/go'
import { releveAmazon } from '@/lib/scanner/heure-amazon'

// @cdc cluster scanner — une ligne de classement : rang, photo, note, ce que dit l'étiquette, lien d'achat déclaré.

const pct = (n: number) => `${String(n).replace('.', ',')} %`

export function RankFacts({ recipe }: { recipe: RankedRecipe }) {
  const first = recipe.ingredients[0]
  const parts = [
    first ? `Premier ingrédient : ${first.replace(/\s*\(.*$/, '').toLowerCase()}.` : null,
    recipe.protein !== null ? `${pct(recipe.protein)} de protéines.` : null,
    recipe.fat !== null ? `${pct(recipe.fat)} de matières grasses.` : null,
  ]
  return <p className="m-0 text-[15px] leading-relaxed text-ink-2">{parts.filter(Boolean).join(' ')}</p>
}

const MOINS_CHER = <span className="whitespace-nowrap rounded-pill bg-green-bg px-2 py-0.5 text-xs font-bold text-green-ink">Moins cher</span>

/** Second marchand sous le bouton (20/12/2026) : Maxi Zoo quand Amazon passe devant, Amazon sinon ; « Moins cher » au kilo. */
function RankAutre({ recipe }: { recipe: RankedRecipe }) {
  const o = ordreMarchands(recipe.buy, recipe.amazon)
  const a = recipe.amazon
  if (!o) return null
  const principalAmazon = o.principal.store === 'Amazon'
  return (
    <span className="flex flex-wrap items-center gap-2 text-sm text-ink-2">
      {principalAmazon && o.principal.prix !== null ? <span>{`${euros(o.principal.prix)}${o.principal.prixKg !== null ? ` · ${euros(o.principal.prixKg)}/kg` : ''}${a?.releve ? `, ${releveAmazon(a.releve)}` : ''}`}</span> : null}
      {o.moinsCher === 'principal' ? MOINS_CHER : null}
      {o.secondaire ? (
        <a href={toGo(o.secondaire.href)} rel="sponsored nofollow noopener" target="_blank" data-cta={o.secondaire.store === 'Amazon' ? 'classement-produit-amazon' : 'classement-produit'} data-rang="secondaire" className="whitespace-nowrap font-semibold text-ink underline underline-offset-2">
          {libelleMarchand(o.secondaire.store)}
        </a>
      ) : null}
      {o.secondaire && o.secondaire.prix !== null ? <span>{`${euros(o.secondaire.prix)}${o.secondaire.prixKg !== null ? ` · ${euros(o.secondaire.prixKg)}/kg` : ''}${o.secondaire.store === 'Amazon' && a?.releve ? `, ${releveAmazon(a.releve)}` : ''}`}</span> : null}
      {o.moinsCher === 'secondaire' ? MOINS_CHER : null}
    </span>
  )
}

export function RankRow({ recipe, rank }: { recipe: RankedRecipe; rank: number }) {
  const principal = ordreMarchands(recipe.buy, recipe.amazon)?.principal ?? null
  return (
    <li className="flex flex-col gap-2 rounded-card border border-line bg-paper p-4">
      <div className="flex items-center gap-3">
        <span className="w-6 shrink-0 text-right font-display text-xl font-black text-ink">{rank}</span>
        <ProductPhoto src={recipe.image} />
        <Link href={recipe.href} className="min-w-0 grow font-semibold leading-snug !text-ink !no-underline hover:!underline [overflow-wrap:anywhere]">
          {`${displayBrand(recipe.brand)} ${displayName(recipe.name)}`}
        </Link>
        <ScoreBadge score={recipe.score} />
      </div>
      <RankFacts recipe={recipe} />
      {principal ? (
        <a href={toGo(principal.href)} rel="sponsored nofollow noopener" target="_blank" data-cta={principal.store === 'Amazon' && !recipe.buy?.amazon ? 'classement-produit-amazon' : 'classement-produit'} data-rang="principal" className="inline-flex min-h-11 items-center justify-center self-start whitespace-nowrap rounded-control bg-ink px-4 font-semibold !text-cream !no-underline hover:!underline">
          {libelleMarchand(principal.store)}
        </a>
      ) : null}
      {recipe.buy?.prix && principal?.store !== 'Amazon' ? <PrixLigne prix={recipe.buy.prix} compact /> : null}
      <RankAutre recipe={recipe} />
    </li>
  )
}
