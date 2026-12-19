import Link from 'next/link'
import { bandFor, type Band } from '@/lib/scanner/score'
import { euros } from '@/lib/scanner/prix'
import { rankedRecipes, type RankedRecipe } from '@/lib/server/rankings'
import { ProductPhoto } from '../ProductPhoto'
import { ScoreBadge } from '../ScoreBadge'

// @cdc V3 scanner — « À quoi ressemble le résultat d'un scan ? » (maquette scanner-boutique.html#scanner) :
// trois vraies fiches de la base, une par niveau de note, avec leur premier ingrédient et un prix au kilo relevé.

const NOUNS: Record<string, string> = { croquettes: 'Croquettes', patee: 'Pâtée', aliment: 'Aliment', friandise: 'Friandise' }

function prixKg(r: RankedRecipe): string | null {
  if (r.buy?.prix?.prixKg) return `${euros(r.buy.prix.prixKg)}/kg chez Maxi Zoo`
  if (r.amazon?.prixKg) return `${euros(r.amazon.prixKg)}/kg sur Amazon`
  return null
}

function verdict(r: RankedRecipe): string {
  const first = r.ingredients[0]
  const parts = [first ? `${first} en premier ingrédient` : null, r.protein ? `${r.protein.toLocaleString('fr-FR')} % de protéines` : null].filter(Boolean)
  return parts.length ? `${parts.join(', ')}.` : 'Composition détaillée sur la fiche.'
}

const WANTED: Band[][] = [['tres-bon'], ['correct'], ['moyen', 'faible']]

export async function ScanExamples() {
  const all = await rankedRecipes().catch(() => [] as RankedRecipe[])
  const pool = all.filter((r) => r.noun === 'croquettes' && r.ingredients.length > 0 && r.image).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  // Prix au kilo relevé de préférence ; sous la note d'achat, la fiche n'a pas de lien marchand, donc souvent pas de prix.
  const pick = (bands: Band[]) => pool.find((r) => bands.includes(bandFor(r.score)) && prixKg(r)) ?? pool.find((r) => bands.includes(bandFor(r.score)))
  const picks = WANTED.flatMap((bands) => pick(bands) ?? [])
  if (picks.length < 3) return null
  return (
    <section aria-labelledby="exemples" className="flex flex-col">
      <h2 id="exemples" className="m-0 mb-1.5 font-display text-[clamp(21px,2.3vw,25px)] font-black leading-tight text-ink">À quoi ressemble le résultat d&apos;un scan&nbsp;?</h2>
      <p className="m-0 mb-3.5 text-[15px] text-ink-3">Trois fiches de la base, une par niveau de note. Clique pour voir une fiche complète.</p>
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3">
        {picks.map((r) => (
          <li key={r.key}>
            <Link href={r.href} className="flex h-full flex-col gap-2.5 rounded-card border border-line bg-paper p-3.5 text-ink no-underline hover:border-line-2">
              <span className="flex items-center gap-3">
                <ProductPhoto src={r.image} size="lg" />
                <span className="flex min-w-0 flex-col">
                  <b className="text-[15px] leading-snug">{`${r.brand} ${r.name}`}</b>
                  <small className="text-[13px] text-ink-3">{NOUNS[r.noun] ?? 'Croquettes'}</small>
                </span>
              </span>
              <span className="flex items-center gap-2.5">
                <ScoreBadge score={r.score} />
                <span className="text-sm text-ink-2">{verdict(r)}</span>
              </span>
              <span className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2.5 text-[13.5px]">
                <span>{prixKg(r) ?? 'Prix non relevé'}</span>
                <span className="whitespace-nowrap font-bold text-orange-ink">Voir la fiche</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
