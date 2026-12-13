import Link from 'next/link'
import { displayBrand, displayName, segmentBySlug, type SegmentSlug } from '@/lib/scanner/rankings'
import { segmentRecipes } from '@/lib/server/rankings'

// @cdc accueil — « Les classements » : 6 classements avec la recette en tête et sa note du jour (données réelles).

const CARTES: [SegmentSlug, string][] = [['tous', 'Meilleures croquettes'], ['patees', 'Meilleures pâtées'], ['friandises', 'Meilleures friandises'], ['chiot', 'Croquettes pour chiot'], ['senior', 'Croquettes pour senior'], ['petit-chien', 'Croquettes petit chien']]

export async function HomeClassements() {
  const cartes = (await Promise.all(CARTES.map(async ([slug, titre]) => {
    const s = segmentBySlug(slug)
    if (!s) return null
    const list = await segmentRecipes(s)
    return list[0] ? { href: s.path, titre, top: list[0], n: list.length } : null
  }))).filter((c) => c !== null)
  if (!cartes.length) return null
  return (
    <section aria-labelledby="classements" className="flex flex-col gap-3">
      <h2 id="classements" className="m-0 font-display text-2xl font-black text-ink">Les classements</h2>
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 md:grid-cols-3">
        {cartes.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="flex h-full flex-col gap-1 rounded-card border border-line bg-paper px-4 py-3.5 !text-ink !no-underline hover:border-ink">
              <span className="text-[13px] text-ink-3">{c.titre}</span>
              <span className="flex items-center justify-between gap-2 text-[15px]">
                <span className="min-w-0 truncate">{`${displayBrand(c.top.brand)} ${displayName(c.top.name)}`}</span>
                <span className="shrink-0 rounded-pill bg-green-bg px-2.5 py-0.5 font-display font-black text-green-ink">{`${c.top.score}/100`}</span>
              </span>
              <span className="text-sm font-semibold text-orange-ink">{`${c.n} recettes classées`}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
