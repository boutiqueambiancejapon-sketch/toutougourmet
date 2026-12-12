import Link from 'next/link'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import { euros } from '@/lib/scanner/prix'
import type { RankedRecipe } from '@/lib/server/rankings'
import { titleTypo } from '@/lib/title-typo'
import { BOUTIQUE_PATH, RACES, type Facette } from '@/lib/boutique/facettes'

// @cdc boutique — blocs serveur de la page rayon : tête (H1 surligné, chapô citable), calculateur, profils, tableau GEO, races.

const H2 = 'm-0 mb-3 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight tracking-tight text-ink'
const FONDS = ['bg-amber-bg', 'bg-green-bg', 'bg-blue-bg', 'bg-rose-bg']

export function BoutiqueTete({ h1, chapo, n, unite = 'recettes notées · prix relevés chaque heure' }: { h1: [string, string]; chapo: string; n: number; unite?: string }) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      <div>
        <h1 className="m-0 mb-3 font-display text-[clamp(2.1rem,5vw,3.2rem)] font-black leading-[1.02] tracking-tight text-ink">
          {`${h1[0]} `}<span className="rounded-[12px] bg-rose px-[0.12em]">{h1[1]}</span>
        </h1>
        <p className="m-0 mb-2.5 max-w-[40rem] text-[17px] leading-relaxed text-ink-2">{chapo}</p>
        <p className="m-0 inline-block rounded-pill border border-line bg-paper px-2.5 py-1 text-[13px] font-semibold text-ink">{`${n} ${unite}`}</p>
      </div>
      {unite.startsWith('recettes') ? <Calculateur className="hidden lg:block" /> : null}
    </div>
  )
}

export function Calculateur({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-card border border-line bg-paper p-4 ${className}`}>
      <p className="m-0 mb-1 font-display text-xl font-black text-ink">Combien de grammes par jour ?</p>
      <p className="m-0 mb-3 text-[15px] text-ink-2">Son poids, son âge et son activité suffisent : la ration de la recette choisie, en grammes.</p>
      <Link href="/outils/ration" className="block whitespace-nowrap rounded-control bg-ink px-3 py-3 text-center font-semibold !text-cream !no-underline hover:!underline">Calculer sa ration</Link>
    </div>
  )
}

export function Profils({ facettes }: { facettes: { f: Facette; n: number }[] }) {
  return (
    <section aria-labelledby="profils">
      <h2 id="profils" className={H2}>Pour quel chien ?</h2>
      <ul role="list" className="-mx-4 m-0 flex list-none gap-2 overflow-x-auto p-0 px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:px-0">
        {facettes.map(({ f, n }, i) => (
          <li key={f.slug} className="shrink-0">
            <Link href={`${BOUTIQUE_PATH}/${f.slug}`} className={`flex h-full flex-col gap-0.5 rounded-card border border-transparent px-4 py-2.5 !text-ink !no-underline hover:border-ink md:min-h-[5.5rem] md:py-3.5 ${FONDS[i % 4]}`}>
              <span className="whitespace-nowrap font-semibold">{f.label}</span>
              <span className="hidden text-[13px] text-ink-2 md:block">{`${n} recettes`}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Top5({ list, titre, classement, aliments = true }: { list: RankedRecipe[]; titre: string; classement?: string; aliments?: boolean }) {
  if (list.length < 3) return null
  const cols = aliments ? ['Recette', 'Note', '1er ingrédient', 'Protéines', 'Prix au kilo'] : ['Produit', 'Note', '1er ingrédient', 'Prix']
  return (
    <section aria-labelledby="top5">
      <h2 id="top5" className={H2}>{titleTypo(titre)}</h2>
      <div className="overflow-x-auto rounded-card border border-line bg-paper">
        <table className="w-full min-w-[34rem] border-collapse text-[15px]">
          <thead><tr className="bg-cream-2 text-left text-[13px] text-ink-3">{cols.map((h) => <th key={h} className="px-3.5 py-2.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>
            {list.slice(0, 5).map((r) => (
              <tr key={r.key} className="border-t border-line">
                <td className="px-3.5 py-2.5"><Link href={r.href} className="font-semibold text-ink">{`${displayBrand(r.brand)} ${displayName(r.name)}`}</Link></td>
                <td className="px-3.5 py-2.5">{`${r.score}/100`}</td>
                <td className="px-3.5 py-2.5">{r.ingredients[0]?.replace(/\s*\(.*$/, '').toLowerCase() ?? '–'}</td>
                {aliments ? <td className="px-3.5 py-2.5">{r.protein !== null ? `${String(r.protein).replace('.', ',')} %` : '–'}</td> : null}
                <td className="px-3.5 py-2.5">{aliments ? (r.buy?.prix?.prixKg ? `${euros(r.buy.prix.prixKg)}/kg` : 'sur le site') : (r.buy?.prix ? euros(r.buy.prix.prix) : 'sur le site')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {classement ? <p className="m-0 mt-2 text-sm text-ink-3">Le classement complet, recette par recette : <Link href={classement} className="font-semibold text-orange-ink underline">voir le classement</Link>.</p> : null}
    </section>
  )
}

export function Races() {
  return (
    <section aria-labelledby="races">
      <h2 id="races" className={H2}>Croquettes par race</h2>
      <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
        {RACES.map(([label, slug]) => (
          <li key={slug}><Link href={`/chien/race/nourriture-${slug}`} className="inline-block whitespace-nowrap rounded-pill border border-line bg-paper px-3.5 py-2 text-sm font-semibold !text-ink !no-underline hover:!underline">{label}</Link></li>
        ))}
      </ul>
    </section>
  )
}

export function Criteres() {
  const C = [['1er', 'une viande nommée en tête de liste'], ['25 %', 'de protéines au minimum pour un adulte'], ['0', 'sucre, colorant ou viande « animale » sans nom']]
  return (
    <section aria-labelledby="choisir">
      <h2 id="choisir" className={H2}>{titleTypo('Comment choisir des croquettes pour son chien ?')}</h2>
      <ul role="list" className="m-0 grid list-none grid-cols-3 gap-2.5 p-0">
        {C.map(([b, t], i) => <li key={b} className={`rounded-box p-3 text-sm text-ink-2 ${FONDS[i]}`}><b className="block font-display text-2xl font-black text-ink">{b}</b>{t}</li>)}
      </ul>
    </section>
  )
}
