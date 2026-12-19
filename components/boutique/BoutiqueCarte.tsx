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

// @cdc boutique — fiche produit de la grille (maquette scanner-boutique.html#boutique) : photo, note sur 100 dans le coin,
// pastille promo, marque, premier ingrédient, coût par jour pour 10 kg, prix du jour et au kilo, marchand, bouton marchand
// et fiche. Aucun prix inventé : sans relevé, on renvoie au site du marchand.

/** Nom court sur le bouton, pour qu'il tienne sur une ligne dans une colonne étroite. */
const court = (store: string) => store.replace(/ Pet Food$| Direct$/, '')
const pct = (n: number) => `${String(n).replace('.', ',')} %`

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
  const amazonAPart = a?.prix != null && !recipe.buy?.amazon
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
          {prix ? (
            <>
              <p className="m-0 flex flex-wrap items-baseline gap-x-2">
                <b className="font-display text-[19px] font-black text-ink sm:text-[22px]">{euros(prix.prix)}</b>
                {prix.kg ? <span className="text-sm font-bold text-ink">{`${euros(prix.kg)}/kg`}</span> : null}
                {prix.ancien ? <s className="text-[13px] text-ink-3">{euros(prix.ancien)}</s> : null}
              </p>
              <p className="m-0 text-[12.5px] text-ink-3">{prix.ou}</p>
            </>
          ) : (
            <p className="m-0 text-[15px] text-ink">{`Prix du jour sur le site ${court(recipe.buy?.store ?? 'du marchand')}`}</p>
          )}
          {a && amazonAPart ? (
            <a href={toGo(a.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-produit-amazon" className="block text-[12.5px] leading-snug !text-ink-3 !no-underline hover:!underline">
              {`Amazon : ${euros(a.prix!)}`}{a.prixKg !== null ? <span className="hidden sm:inline">{` · ${euros(a.prixKg)}/kg`}</span> : null}{a.releve ? `, ${releveAmazon(a.releve)}` : ''}
            </a>
          ) : null}
        </div>
        <div className="mt-1.5 flex flex-col gap-2">
          {recipe.buy ? (
            <a href={toGo(recipe.buy.href)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-produit" className="truncate whitespace-nowrap rounded-control bg-orange px-2 py-2.5 text-center text-[13.5px] font-bold !text-ink !no-underline shadow-[2px_2px_0_var(--ink)] hover:!underline sm:text-sm">
              {court(recipe.buy.store).length > 10 ? <><span className="sm:hidden">Voir l&apos;offre</span><span className="hidden sm:inline">{`Voir chez ${court(recipe.buy.store)}`}</span></> : `Voir chez ${court(recipe.buy.store)}`}
            </a>
          ) : null}
          <Link href={recipe.href} className="whitespace-nowrap rounded-control border border-ink bg-paper px-2.5 py-2 text-center text-[13.5px] font-semibold !text-ink !no-underline hover:!underline sm:text-sm">Fiche et note</Link>
        </div>
      </div>
    </li>
  )
}
