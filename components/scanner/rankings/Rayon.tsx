import Link from 'next/link'
import { SEGMENTS, type RankSegment, type SegmentSlug } from '@/lib/scanner/rankings'
import { rankedRecipes, segmentRecipes, type RankedRecipe } from '@/lib/server/rankings'
import { titleTypo } from '@/lib/title-typo'
import { RayonFiltres, type RayonItem } from './RayonFiltres'

// @cdc cluster scanner — rayon produits (12/12/2026) : toutes les recettes notées du classement, filtrables et triables
// sur la page, sans adresse indexable de plus (une requête, une page). Les tuiles renvoient vers les classements
// existants, jamais vers une copie.

type Rayon = 'croquettes' | 'patee' | 'friandise'
const RAYONS: { noun: Rayon; label: string; path: string; tous: SegmentSlug }[] = [
  { noun: 'croquettes', label: 'Croquettes', path: '/meilleures-croquettes', tous: 'tous' },
  { noun: 'patee', label: 'Pâtées', path: '/chien/alimentation-quotidienne/meilleures-patees-chien', tous: 'patees' },
  { noun: 'friandise', label: 'Friandises', path: '/meilleures-friandises', tous: 'friandises' },
]
const TOUS = new Set<SegmentSlug>(RAYONS.map((r) => r.tous))
const GROUPES: { titre: string; slugs: SegmentSlug[] }[] = [
  { titre: 'Âge', slugs: ['chiot', 'adulte', 'senior', 'patees-chiot', 'patees-senior'] },
  { titre: 'Taille', slugs: ['petit-chien', 'chien-moyen', 'grand-chien', 'patees-petit-chien', 'friandises-petit-chien'] },
  { titre: 'Besoin', slugs: ['sterilise', 'sans-cereales', 'surpoids', 'digestion-sensible', 'peau-sensible', 'articulations', 'hypoallergeniques', 'friandises-a-macher'] },
]
const FOND = ['bg-amber-bg', 'bg-green-bg', 'bg-blue-bg', 'bg-rose-bg']
const MIN_TUILE = 3

const rayonDe = (s: RankSegment): Rayon => (s.slug.startsWith('friandises') ? 'friandise' : s.slug.startsWith('patees') ? 'patee' : 'croquettes')

function item(r: RankedRecipe, filtres: SegmentSlug[], segs: RankSegment[]): RayonItem {
  const p = r.buy?.prix ?? null
  return {
    recipe: { ...r, ingredients: r.ingredients.slice(0, 1) },
    tags: segs.filter((s) => s.match(r)).map((s) => s.slug).filter((s) => filtres.includes(s)),
    kg: p?.prixKg ?? r.amazon?.prixKg ?? null,
    promo: Boolean(p?.prixAncien && p.prixAncien > p.prix),
  }
}

export async function Rayon({ segment }: { segment: RankSegment }) {
  const rayon = rayonDe(segment)
  const [list, all] = await Promise.all([segmentRecipes(segment), rankedRecipes()])
  const segs = SEGMENTS.filter((s) => s.slug !== segment.slug && !TOUS.has(s.slug) && rayonDe(s) === rayon)
  const filtres = segs.filter((s) => list.filter(s.match).length >= MIN_TUILE).map((s) => s.slug)
  const items = list.map((r) => item(r, filtres, segs))
  const comptes = RAYONS.map((r) => ({ ...r, n: all.filter((x) => x.noun === r.noun).length }))
  const tuiles = TOUS.has(segment.slug)
    ? GROUPES.map((g) => ({ ...g, segs: g.slugs.map((s) => segs.find((x) => x.slug === s)).filter((s): s is RankSegment => Boolean(s)).map((s) => ({ s, n: list.filter(s.match).length })).filter((t) => t.n >= MIN_TUILE) })).filter((g) => g.segs.length)
    : []
  const nom = rayon === 'croquettes' ? 'croquettes' : rayon === 'patee' ? 'pâtées' : 'friandises'
  return (
    <>
      <nav aria-label="Rayons" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {comptes.map((r) => (
          <Link key={r.noun} href={r.path} aria-current={r.noun === rayon ? 'page' : undefined} className={`whitespace-nowrap rounded-pill border px-4 py-2 text-[15px] font-semibold !no-underline ${r.noun === rayon ? 'border-ink bg-ink !text-cream' : 'border-line bg-paper !text-ink'}`}>
            {r.label} <span className="font-normal opacity-70">{r.n}</span>
          </Link>
        ))}
      </nav>
      {tuiles.length ? (
        <section aria-labelledby="choisir" className="flex flex-col gap-4">
          <h2 id="choisir" className="m-0 font-display text-2xl font-black text-ink">{titleTypo(`Quelles ${nom} choisir pour ton chien ?`)}</h2>
          {tuiles.map((g) => (
            <div key={g.titre} className="flex flex-col gap-2">
              <h3 className="m-0 text-sm font-semibold uppercase tracking-wide text-ink-3">{g.titre}</h3>
              <ul role="list" className="m-0 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-4">
                {g.segs.map(({ s, n }, i) => (
                  <li key={s.slug}>
                    <Link href={s.path} className={`flex min-h-20 flex-col justify-center gap-0.5 rounded-card px-4 py-3 !text-ink !no-underline hover:!underline ${FOND[i % FOND.length]}`}>
                      <span className="font-semibold">{s.label}</span>
                      <span className="text-sm text-ink-2">{`${n} recette${n > 1 ? 's' : ''} notée${n > 1 ? 's' : ''}`}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ) : null}
      <section aria-labelledby="rayon" className="flex flex-col gap-3">
        <h2 id="rayon" className="m-0 font-display text-2xl font-black text-ink">{titleTypo(`Toutes les ${nom} notées ${segment.slug === 'tous' || TOUS.has(segment.slug) ? '' : segment.audience}`.trim())}</h2>
        <RayonFiltres items={items} filtres={segs.filter((s) => filtres.includes(s.slug)).map((s) => ({ slug: s.slug, label: s.label }))} nom={nom} />
      </section>
    </>
  )
}
