import Image from 'next/image'
import Link from 'next/link'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import { dateReleve, euros, remise } from '@/lib/scanner/prix'
import { bandFor } from '@/lib/scanner/score'
import type { RankedRecipe } from '@/lib/server/rankings'
import { toGo } from '@/lib/go'
import { BAND_CLASSES } from '@/components/scanner/ScoreBadge'
import { IconDog } from '@/components/icons'
import { photoProduit } from '@/lib/image-produit'
import { releveAmazon } from '@/lib/scanner/heure-amazon'

// @cdc boutique — carte produit au format des facettes du moteur produits : grande photo, marque, note sur 100,
// premier ingrédient, prix du jour et prix au kilo, bouton marchand, alerte prix et fiche. Aucun prix inventé.

/** Nom court sur le bouton, pour qu'il tienne sur une ligne dans une colonne de 260 px. */
const court = (store: string) => store.replace(/ Pet Food$| Direct$/, '')
const pct = (n: number) => `${String(n).replace('.', ',')} %`

export function BoutiqueCarte({ recipe, remisePartenaire, offre }: { recipe: RankedRecipe; remisePartenaire?: string | null; offre?: { prix: number; ancien: number | null; kg: number | null } | null }) {
  const p = recipe.buy?.prix ?? null
  const r = p ? remise(p) : null
  const a = recipe.amazon
  const first = recipe.ingredients[0]?.replace(/\s*\(.*$/, '').toLowerCase()
  const photo = recipe.image ? photoProduit(recipe.image.replace('w=200&h=200', 'w=420&h=420')) : null
  const pastille = r ? `−${r} % aujourd'hui` : remisePartenaire
  return (
    <li className="relative flex flex-col overflow-hidden rounded-card border border-line bg-paper">
      {pastille ? <span className={`absolute top-2.5 left-2.5 z-[1] rounded-pill px-2.5 py-0.5 text-xs font-bold ${r ? 'bg-rose text-rose-ink' : 'bg-amber text-amber-ink'}`}>{pastille}</span> : null}
      <div className="grid aspect-[5/4] place-items-center bg-cream-2">
        {photo ? (
          <Image src={photo.src} alt="" width={240} height={240} unoptimized={!photo.optimise} className="h-[84%] w-[58%] object-contain mix-blend-multiply" />
        ) : (
          <IconDog className="size-14 text-line-2" />
        )}
      </div>
      <div className="flex grow flex-col gap-1 px-3.5 pt-3 pb-3.5">
        <div className="flex items-center justify-between text-[13px] text-ink-3">
          <span>{displayBrand(recipe.brand)}</span>
          <span className={`rounded-pill px-2.5 py-0.5 font-display text-base font-black ${BAND_CLASSES[bandFor(recipe.score)]}`} aria-label={`${recipe.score} sur 100`}>
            {recipe.score}<span className="font-sans text-[11px] font-semibold opacity-80">/100</span>
          </span>
        </div>
        <h3 className="m-0 text-[17px] font-semibold leading-snug text-ink">{displayName(recipe.name)}</h3>
        <p className="m-0 text-sm text-ink-2">{[first ? `1er ingrédient : ${first}` : null, recipe.protein !== null ? `${pct(recipe.protein)} de protéines` : null].filter(Boolean).join(' · ')}</p>
        <div className="mt-2 border-t border-line pt-2.5">
          {p ? (
            <>
              <span className="font-display text-2xl font-black text-ink">{euros(p.prix)}</span>
              {p.prixKg ? <span className="ml-1.5 text-[15px] text-ink-2">{`${euros(p.prixKg)}/kg`}</span> : null}
              {r && p.prixAncien ? <s className="ml-1.5 text-sm text-ink-3">{euros(p.prixAncien)}</s> : null}
              <p className="m-0 text-[13px] text-ink-3">{`chez ${recipe.buy?.store ?? 'Maxi Zoo'}, relevé le ${dateReleve(p)}`}</p>
            </>
          ) : offre ? (
            <>
              <span className="font-display text-2xl font-black text-ink">{euros(offre.prix)}</span>
              {offre.kg ? <span className="ml-1.5 text-[15px] text-ink-2">{`${euros(offre.kg)}/kg`}</span> : null}
              {offre.ancien ? <s className="ml-1.5 text-sm text-ink-3">{euros(offre.ancien)}</s> : null}
              <p className="m-0 text-[13px] text-ink-3">{`chez ${court(recipe.buy?.store ?? '')}, prix du site relevé cette nuit`}</p>
            </>
          ) : (
            <p className="m-0 text-[15px] text-ink">{`Prix du jour sur le site ${court(recipe.buy?.store ?? 'du marchand')}`}</p>
          )}
          {a?.prix != null && !recipe.buy?.amazon ? <p className="m-0 text-[13px] text-ink-3">{`Amazon : ${euros(a.prix)}${a.prixKg !== null ? ` · ${euros(a.prixKg)}/kg` : ''}${a.releve ? `, ${releveAmazon(a.releve)}` : ''}`}</p> : null}
        </div>
        <div className="mt-auto grid gap-2 pt-3">
          {recipe.buy ? (
            <a href={toGo(recipe.buy.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-produit" className="block whitespace-nowrap rounded-control bg-orange px-3 py-2.5 text-center font-bold !text-ink !no-underline shadow-[3px_3px_0_var(--ink)] hover:!underline">
              {`Voir chez ${court(recipe.buy.store)}`}
            </a>
          ) : null}
          <div className="grid grid-cols-2 gap-2">
            {a && recipe.buy && !recipe.buy.amazon ? (
              <a href={toGo(a.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-produit-amazon" className="whitespace-nowrap rounded-control border border-line-2 bg-paper px-1 py-2 text-center text-sm font-semibold !text-ink !no-underline hover:!underline">Voir sur Amazon</a>
            ) : null}
            <Link href={recipe.href} className="col-span-1 whitespace-nowrap rounded-control border border-line-2 bg-paper px-1 py-2 text-center text-sm font-semibold !text-ink !no-underline last:odd:col-span-2 hover:!underline">Fiche et note</Link>
          </div>
        </div>
      </div>
    </li>
  )
}
