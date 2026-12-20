import Link from 'next/link'
import { rankedRecipes, complementsNotes } from '@/lib/server/rankings'
import { accessoiresDe } from '@/lib/server/accessoires'
import { ACCESSOIRES_PATH, RAYONS_ACCESSOIRES } from '@/lib/boutique/accessoires'
import { COMPLEMENTS_PATH } from '@/lib/boutique/complements'
import { BOUTIQUE_PATH } from '@/lib/boutique/facettes'
import { segmentBySlug } from '@/lib/scanner/rankings'
import { AccessoireCarte } from './AccessoireCarte'

// @cdc boutique — rayons de la boutique en tête de /croquettes-chien (propriétaire, 20/12/2026 : « ça ne parle que de
// croquettes, ni pâtée, ni accessoires, ni compléments »). Comptes réels ; un rayon vide n'apparaît pas.

const FONDS = ['bg-amber-bg', 'bg-blue-bg', 'bg-rose-bg', 'bg-green-bg', 'bg-cream-2']

export async function BoutiqueRayons({ actif }: { actif: 'croquettes' }) {
  const [recettes, complements, acc] = await Promise.all([
    rankedRecipes(),
    complementsNotes(),
    Promise.all(RAYONS_ACCESSOIRES.map(async (r) => (await accessoiresDe(r.slug)).length)),
  ])
  const compte = (noun: string) => recettes.filter((r) => r.noun === noun).length
  const rayons = [
    { id: 'croquettes', label: 'Croquettes', n: compte('croquettes'), unite: 'recettes notées', href: BOUTIQUE_PATH },
    { id: 'patees', label: 'Pâtées', n: compte('patee'), unite: 'recettes notées', href: segmentBySlug('patees')?.path ?? '/meilleures-patees/senior' },
    { id: 'friandises', label: 'Friandises', n: compte('friandise'), unite: 'friandises notées', href: '/meilleures-friandises' },
    { id: 'complements', label: 'Compléments', n: complements.length, unite: 'produits notés', href: COMPLEMENTS_PATH },
    { id: 'accessoires', label: 'Accessoires', n: acc.reduce((a, b) => a + b, 0), unite: 'modèles comparés', href: ACCESSOIRES_PATH },
  ].filter((r) => r.n > 0)
  return (
    <nav aria-label="Rayons de la boutique">
      <ul role="list" className="-mx-4 m-0 flex list-none gap-2.5 overflow-x-auto p-0 px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:px-0">
        {rayons.map((r, i) => (
          <li key={r.id} className="shrink-0">
            <Link
              href={r.href}
              aria-current={r.id === actif ? 'page' : undefined}
              className={`flex h-full min-w-[10rem] md:min-w-0 flex-col gap-0.5 rounded-card border px-4 py-3 !text-ink !no-underline hover:!underline ${r.id === actif ? 'border-ink bg-paper' : `border-transparent ${FONDS[i % FONDS.length]}`}`}
            >
              <span className="text-[16px] font-bold leading-tight md:whitespace-normal whitespace-nowrap">{r.label}</span>
              <span className="text-[13px] text-ink-3 md:whitespace-normal whitespace-nowrap">{`${r.n} ${r.unite}`}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** « Autour de la gamelle » : le premier modèle de 4 rayons d'accessoires, avec un lien vers chaque rayon. */
export async function AutourGamelle() {
  const tetes = await Promise.all(RAYONS_ACCESSOIRES.map(async (r) => ({ r, a: (await accessoiresDe(r.slug))[0] })))
  const choix = tetes.filter((t) => t.a).slice(0, 4)
  if (choix.length < 2) return null
  return (
    <section aria-labelledby="autour-gamelle" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="autour-gamelle" className="m-0 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight text-ink">Autour de la gamelle</h2>
        <Link href={ACCESSOIRES_PATH} className="whitespace-nowrap text-[15px] font-semibold">Tous les accessoires</Link>
      </div>
      <p className="m-0 max-w-[40rem] text-[16px] text-ink-2">Gamelle anti-glouton pour le chien qui avale tout, tapis de léchage pour occuper, boîte pour garder le sac frais : un modèle par rayon, prix Amazon du jour.</p>
      <ul role="list" className="m-0 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-4">
        {choix.map(({ r, a }) => (a ? <AccessoireCarte key={r.slug} a={a} tag={r.label} /> : null))}
      </ul>
    </section>
  )
}
