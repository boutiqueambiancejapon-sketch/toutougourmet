import { RankRow } from '@/components/scanner/rankings/RankRow'
import { rankedRecipes } from '@/lib/server/rankings'
import { titleTypo } from '@/lib/title-typo'

// @cdc affiliation — recettes notées d'un partenaire sur ses pages promo et Black Friday, de la mieux notée à la
// moins bien notée, avec le lien du produit exact tiré de son flux (12/12/2026). Rien si aucune fiche notée.

const norm = (s: string) => s.toLowerCase().replace(/\s+pet food$/, '').trim()

export async function RecettesPartenaire({ brandName, max = 8, title, intro }: { brandName: string; max?: number; title?: string; intro?: string }) {
  const cible = norm(brandName)
  const recettes = (await rankedRecipes()).filter((r) => norm(r.brand) === cible).sort((a, b) => b.score - a.score).slice(0, max)
  if (!recettes.length) return null
  const nom = brandName.replace(/\s+Pet Food$/, '')
  return (
    <section aria-labelledby="recettes-partenaire" className="flex max-w-prose flex-col gap-3">
      <h2 id="recettes-partenaire" className="m-0 font-display text-2xl font-black leading-tight text-ink md:text-3xl">
        {titleTypo(title ?? `Quelles recettes ${nom} acheter avec la remise ?`)}
      </h2>
      <p className="m-0 text-ink-2">{intro ?? `Les ${recettes.length} recettes ${nom} notées sur leur étiquette, de la mieux notée à la moins bien notée. Le bouton ouvre le produit exact chez ${nom}, où la remise s'applique.`}</p>
      <ol role="list" className="m-0 flex list-none flex-col gap-3 p-0">
        {recettes.map((r, i) => <RankRow key={r.key} recipe={r} rank={i + 1} />)}
      </ol>
    </section>
  )
}
