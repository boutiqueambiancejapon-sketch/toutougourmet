import Link from 'next/link'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import { dateReleve, euros, remise } from '@/lib/scanner/prix'
import type { RankedRecipe } from '@/lib/server/rankings'
import { toGo } from '@/lib/go'
import { ProductPhoto } from '../ProductPhoto'
import { BAND_CLASSES } from '../ScoreBadge'
import { bandFor } from '@/lib/scanner/score'

// @cdc cluster scanner — carte compacte du rayon (format des facettes du moteur produits, 12/12/2026) : photo, marque,
// recette, note sur 100, premier ingrédient, prix du jour et prix au kilo, bouton marchand pleine largeur, Amazon en second.

const pct = (n: number) => `${String(n).replace('.', ',')} %`

export function RayonCarte({ recipe }: { recipe: RankedRecipe }) {
  const p = recipe.buy?.prix ?? null
  const a = recipe.amazon
  const r = p ? remise(p) : null
  const first = recipe.ingredients[0]?.replace(/\s*\(.*$/, '').toLowerCase()
  const amazonSeul = Boolean(a && recipe.buy && !recipe.buy.amazon)
  return (
    <li className="flex flex-col gap-3 rounded-card border border-line bg-paper p-3">
      <div className="flex gap-3">
        <ProductPhoto src={recipe.image} size="lg" />
        <div className="flex min-w-0 grow flex-col gap-0.5">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs uppercase tracking-wide text-ink-3">{displayBrand(recipe.brand)}</span>
            <span className={`shrink-0 rounded-control px-2 py-0.5 font-display text-base font-black ${BAND_CLASSES[bandFor(recipe.score)]}`} aria-label={`${recipe.score} sur 100`}>
              {recipe.score}<span className="text-[11px] font-semibold opacity-75">/100</span>
            </span>
          </div>
          <Link href={recipe.href} className="font-semibold leading-snug !text-ink !no-underline hover:!underline [overflow-wrap:anywhere]">{displayName(recipe.name)}</Link>
          <span className="text-sm text-ink-2">
            {[first ? `1er ingrédient : ${first}` : null, recipe.protein !== null ? `${pct(recipe.protein)} de protéines` : null].filter(Boolean).join(' · ')}
          </span>
        </div>
      </div>
      {p ? (
        <div className="flex flex-col border-t border-line pt-2">
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-xl font-black text-ink">{euros(p.prix)}</span>
            {r && p.prixAncien ? <s className="text-sm text-ink-3">{euros(p.prixAncien)}</s> : null}
            {r ? <span className="rounded-pill bg-rose-bg px-2 py-0.5 text-xs font-bold text-rose-ink">{`−${r} %`}</span> : null}
            {p.prixKg ? <span className="text-sm text-ink-2">{`${euros(p.prixKg)}/kg`}</span> : null}
          </span>
          <span className="text-xs text-ink-3">{`chez ${recipe.buy?.store ?? 'Maxi Zoo'}, relevé le ${dateReleve(p)}`}</span>
        </div>
      ) : null}
      {recipe.buy ? (
        <a href={toGo(recipe.buy.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="rayon-produit" className="flex min-h-11 items-center justify-center whitespace-nowrap rounded-control bg-orange px-4 font-semibold !text-paper !no-underline hover:!underline">
          {`Voir chez ${recipe.buy.store}`}
        </a>
      ) : null}
      {amazonSeul && a ? (
        <a href={toGo(a.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="rayon-produit-amazon" className="flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-control border border-line-2 bg-paper px-4 text-sm font-semibold !text-ink !no-underline hover:!underline">
          Voir sur Amazon{a.prix !== null ? <span className="font-normal text-ink-2">{`${euros(a.prix)}${a.prixKg !== null ? ` · ${euros(a.prixKg)}/kg` : ''}`}</span> : null}
        </a>
      ) : null}
    </li>
  )
}
