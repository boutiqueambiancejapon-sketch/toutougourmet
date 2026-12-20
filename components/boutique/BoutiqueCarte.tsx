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
import { libelleMarchand, ordreMarchands } from '@/lib/scanner/ordre-marchands'

// @cdc boutique — fiche produit de la grille (maquette scanner-boutique.html#boutique) : photo, note sur 100 dans le coin,
// pastille promo, marque, premier ingrédient, coût par jour pour 10 kg, prix du jour et au kilo, marchand, bouton marchand
// et fiche. Aucun prix inventé : sans relevé, on renvoie au site du marchand.

/** Nom court sur le bouton, pour qu'il tienne sur une ligne dans une colonne étroite. */
const court = (store: string) => store.replace(/ Pet Food$| Direct$/, '')
const pct = (n: number) => `${String(n).replace('.', ',')} %`
const MOINS_CHER = <span className="whitespace-nowrap rounded-pill bg-green-bg px-2 py-0.5 text-xs font-bold text-green-ink">Moins cher</span>

interface Props { recipe: RankedRecipe; remisePartenaire?: string | null; offre?: { prix: number; ancien: number | null; kg: number | null } | null; jour?: number | null }

export function BoutiqueCarte({ recipe, remisePartenaire, offre, jour }: Props) {
  const p = recipe.buy?.prix ?? null
  const r = p ? remise(p) : offre?.ancien && offre.ancien > offre.prix ? Math.round((1 - offre.prix / offre.ancien) * 100) : null
  const a = recipe.amazon
  const first = recipe.ingredients[0]?.replace(/\s*\(.*$/, '').toLowerCase()
  const photo = recipe.image ? photoProduit(recipe.image.replace('w=200&h=200', 'w=420&h=420')) : null
  const pastille = r ? `−${r} %` : remisePartenaire
  const prix = p ? { prix: p.prix, kg: p.prixKg, ancien: r ? p.prixAncien : null, ou: `chez ${recipe.buy?.store ?? 'Maxi Zoo'}, relevé le ${dateReleve(p)}` }
    : offre ? { prix: offre.prix, kg: offre.kg, ancien: offre.ancien, ou: `chez ${court(recipe.buy?.store ?? '')}, prix relevé cette nuit` } : null
  const o = ordreMarchands(recipe.buy, a)
  const amazonDevant = o?.principal.store === 'Amazon' && !recipe.buy?.amazon
  const affiche = amazonDevant && o ? { prix: o.principal.prix as number, kg: o.principal.prixKg, ancien: null, ou: `sur Amazon, ${releveAmazon(a?.releve)}` } : prix
  const autre = o?.secondaire && o.secondaire.prix !== null ? o.secondaire : null
  return (
    <li className="relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-paper transition-shadow hover:shadow-[0_6px_18px_rgb(0_0_0/0.07)]">
      <div className="relative grid h-[130px] place-items-center bg-cream-2 pt-3 sm:h-[180px] sm:pt-4">
        {pastille ? <span className={`absolute top-2.5 left-2.5 z-[1] max-w-[60%] truncate rounded-pill px-2.5 py-0.5 text-xs font-bold ${r ? 'bg-rose text-rose-ink' : 'bg-amber text-amber-ink'}`}>{pastille}</span> : null}
        <span className={`absolute top-2.5 right-2.5 z-[1] grid size-10 place-items-center rounded-full font-display text-base font-black ring-[3px] ring-paper sm:size-11 sm:text-[17px] ${BAND_CLASSES[bandFor(recipe.score)]}`} aria-label={`Note : ${recipe.score} sur 100`}>{recipe.score}</span>
        {photo ? (
          <Image src={photo.src} alt="" width={240} height={240} unoptimized={!photo.optimise} className="size-[104px] object-contain mix-blend-multiply sm:size-[136px]" />
        ) : (
          <IconDog className="size-14 text-line-2" />
        )}
      </div>
      <div className="flex grow flex-col gap-1.5 p-2.5 sm:px-3.5 sm:pt-3 sm:pb-3.5">
        <span className="text-[13px] text-ink-3">{displayBrand(recipe.brand)}</span>
        <h3 className="m-0 text-[14.5px] font-bold leading-snug text-ink sm:text-base">{displayName(recipe.name)}</h3>
        <p className="m-0 hidden text-[13.5px] text-ink-2 sm:block">{[first ? `1er ingrédient : ${first}` : null, recipe.protein !== null ? `${pct(recipe.protein)} de protéines` : null].filter(Boolean).join(' · ')}</p>
        {jour ? <span className="hidden self-start whitespace-nowrap rounded-lg bg-cream-2 px-2 py-1 text-[13px] text-ink-2 sm:inline-block">{`${euros(jour)} par jour pour 10 kg`}</span> : null}
        <div className="mt-auto border-t border-line pt-2">
          {affiche ? (
            <>
              <p className="m-0 flex flex-wrap items-baseline gap-x-2">
                <b className="font-display text-[19px] font-black text-ink sm:text-[22px]">{euros(affiche.prix)}</b>
                {affiche.kg ? <span className="text-sm font-bold text-ink">{`${euros(affiche.kg)}/kg`}</span> : null}
                {affiche.ancien ? <s className="text-[13px] text-ink-3">{euros(affiche.ancien)}</s> : null}
                {o?.moinsCher === 'principal' ? MOINS_CHER : null}
              </p>
              <p className="m-0 text-[12.5px] text-ink-3">{affiche.ou}</p>
            </>
          ) : (
            <p className="m-0 text-[15px] text-ink">{`Prix du jour sur le site ${court(recipe.buy?.store ?? 'du marchand')}`}</p>
          )}
          {autre ? (
            <p className="m-0 flex flex-wrap items-center gap-x-1.5 text-[12.5px] leading-snug text-ink-3">
              {amazonDevant ? `${autre.store} : ${euros(autre.prix!)}` : <a href={toGo(autre.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-produit-amazon" data-rang="secondaire" className="!text-ink-3 !no-underline hover:!underline">{`${autre.store} : ${euros(autre.prix!)}`}</a>}{autre.prixKg !== null ? <span className="hidden sm:inline">{` · ${euros(autre.prixKg)}/kg`}</span> : null}
              {autre.store === 'Amazon' && a?.releve ? `, ${releveAmazon(a.releve)}` : ''}
              {o?.moinsCher === 'secondaire' ? MOINS_CHER : null}
            </p>
          ) : null}
        </div>
        <div className="mt-1.5 flex flex-col gap-2">
          {o ? (
            <a href={toGo(o.principal.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-produit" data-rang="principal" className="truncate whitespace-nowrap rounded-control bg-orange px-2 py-2.5 text-center text-[13.5px] font-bold !text-ink !no-underline shadow-[2px_2px_0_var(--ink)] hover:!underline sm:text-sm">
              {court(o.principal.store).length > 10 ? <><span className="sm:hidden">Voir l&apos;offre</span><span className="hidden sm:inline">{libelleMarchand(court(o.principal.store))}</span></> : libelleMarchand(court(o.principal.store))}
            </a>
          ) : null}
          {amazonDevant && o?.secondaire ? (
            <a href={toGo(o.secondaire.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-produit" data-rang="secondaire" className="truncate whitespace-nowrap rounded-control border border-ink bg-paper px-2 py-2 text-center text-[13.5px] font-semibold !text-ink !no-underline hover:!underline sm:text-sm">
              {libelleMarchand(court(o.secondaire.store))}
            </a>
          ) : null}
          <Link href={recipe.href} className={amazonDevant ? 'whitespace-nowrap py-1 text-center text-[13.5px] font-semibold !text-ink underline underline-offset-2 sm:text-sm' : 'whitespace-nowrap rounded-control border border-ink bg-paper px-2.5 py-2 text-center text-[13.5px] font-semibold !text-ink !no-underline hover:!underline sm:text-sm'}>Fiche et note</Link>
        </div>
      </div>
    </li>
  )
}
