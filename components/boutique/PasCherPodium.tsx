import Link from 'next/link'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import { euros } from '@/lib/scanner/prix'
import { bandFor } from '@/lib/scanner/score'
import { toGo } from '@/lib/go'
import { BAND_CLASSES } from '@/components/scanner/ScoreBadge'
import type { BoutiqueItem } from '@/lib/boutique/filtre'

// @cdc V3 lot 4 — page « pas cher » (maquette public.html#pascher, fusionnée dans /croquettes-chien/pas-cher pour ne pas
// doubler la requête) : podium et tableau des aliments notés 60 ou plus, par note puis prix au kilo, coût par jour pour
// un adulte de 10 kg. Méthode en deux lignes, aucun marchand ne paie sa place.

const NOTE_MIN = 60
const court = (s: string) => s.replace(/ Pet Food$| Direct$/, '')
const Note = ({ s }: { s: number }) => <span className={`inline-grid size-9 place-items-center rounded-full font-display text-sm font-black ${BAND_CLASSES[bandFor(s)]}`} aria-label={`Note : ${s} sur 100`}>{s}</span>

export function PasCherPodium({ items, grammes, premium }: { items: BoutiqueItem[]; grammes: number; premium?: BoutiqueItem | null }) {
  const l = items.filter((i) => i.recipe.score >= NOTE_MIN && i.kg !== null && i.jour).sort((a, b) => b.recipe.score - a.recipe.score || (a.kg ?? 0) - (b.kg ?? 0)).slice(0, 10)
  if (l.length < 3) return null
  const nom = (i: BoutiqueItem) => `${displayBrand(i.recipe.brand)} ${displayName(i.recipe.name)}`
  return (
    <section aria-labelledby="pas-cher-top" className="flex flex-col gap-3">
      <p className="m-0 flex flex-col gap-1 rounded-card bg-cream-2 px-4 py-3 text-[15px] text-ink-2 sm:flex-row sm:items-center sm:gap-4">
        <span className="shrink-0 self-start rounded-pill bg-paper px-2.5 py-0.5 text-[13px] font-bold text-ink">Classement</span>
        {`Aliments notés ${NOTE_MIN}/100 ou plus, sous 5 € le kilo, rangés par note puis par prix au kilo du jour. Aucun marchand ne paie pour sa place.`}
      </p>
      <h2 id="pas-cher-top" className="m-0 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight tracking-tight text-ink">Quelles sont les meilleures croquettes pas chères ?</h2>
      <ol role="list" className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 md:grid-cols-3">
        {l.slice(0, 3).map((i, k) => (
          <li key={i.recipe.key} className={`flex flex-col gap-1.5 rounded-card border p-4 ${k === 0 ? 'border-green bg-green-bg' : 'border-line bg-paper'}`}>
            <div className="flex items-center justify-between"><span className="rounded-pill bg-paper px-2.5 py-0.5 text-[13px] font-bold text-ink">{k === 0 ? '1er' : `${k + 1}e`}</span><Note s={i.recipe.score} /></div>
            <Link href={i.recipe.href} className="font-semibold leading-snug !text-ink !no-underline hover:!underline">{nom(i)}</Link>
            <p className="m-0"><b className="font-display text-2xl font-black text-ink">{euros(i.jour!)}</b> <span className="text-sm text-ink-2">par jour</span></p>
            <p className="m-0 text-[13px] text-ink-3">{`${euros(i.kg!)}/kg · ${court(i.recipe.buy?.store ?? '')}`}</p>
          </li>
        ))}
      </ol>
      <div className="overflow-x-auto rounded-card border border-line bg-paper [scrollbar-width:none]">
        <table className="w-full min-w-[36rem] border-collapse text-[15px]">
          <thead><tr className="bg-cream-2 text-left text-[12.5px] uppercase tracking-[.05em] text-ink-3">{['Marque', 'Note', 'Prix au kg', 'Par jour, 10 kg', "Où l'acheter"].map((h) => <th key={h} className="whitespace-nowrap px-3.5 py-2.5 font-bold">{h}</th>)}</tr></thead>
          <tbody>
            {l.map((i, k) => (
              <tr key={i.recipe.key} className={`border-t border-line ${k === 0 ? 'bg-green-bg' : ''}`}>
                <td className="px-3.5 py-2.5"><Link href={i.recipe.href} className="font-semibold !text-ink">{nom(i)}</Link></td>
                <td className="px-3.5 py-2.5"><Note s={i.recipe.score} /></td>
                <td className="whitespace-nowrap px-3.5 py-2.5">{euros(i.kg!)}</td>
                <td className="whitespace-nowrap px-3.5 py-2.5 font-bold">{euros(i.jour!)}</td>
                <td className="px-3.5 py-2.5">{i.recipe.buy ? <a href={toGo(i.recipe.buy.href)} target="_blank" rel="sponsored nofollow noopener" data-cta="pas-cher-table" className="inline-flex min-h-9 items-center whitespace-nowrap rounded-control border border-ink bg-paper px-3 text-sm font-semibold !text-ink !no-underline hover:!underline">{court(i.recipe.buy.store)}</a> : null}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="m-0 text-[13.5px] text-ink-3">{`Coût par jour pour ${grammes} g de croquettes, la ration d'un adulte de 10 kg à activité normale (calculateur de ration).`}</p>
      <Mois l={[...l.slice(0, 3), ...(premium && premium.recipe.score > l[0].recipe.score ? [premium] : [])]} nom={nom} />
    </section>
  )
}

/** « Pas cher ou premium : quelle différence par mois ? » : coût sur 30 jours pour un chien de 10 kg, barres à l'échelle. */
function Mois({ l, nom }: { l: BoutiqueItem[]; nom: (i: BoutiqueItem) => string }) {
  if (l.length < 2) return null
  const mois = (i: BoutiqueItem) => (i.jour ?? 0) * 30
  const max = Math.max(...l.map(mois))
  const [a, b] = [l[0], l[l.length - 1]]
  return (
    <div className="mt-5 flex flex-col gap-3">
      <h2 className="m-0 font-display text-[clamp(1.45rem,3vw,1.9rem)] font-black leading-tight tracking-tight text-ink">Pas cher ou premium : quelle différence par mois ?</h2>
      <p className="m-0 text-[15px] text-ink-2">Pour un chien de 10 kg, sur 30 jours.</p>
      <ul role="list" className="m-0 flex list-none flex-col gap-2.5 rounded-card border border-line bg-paper p-4">
        {l.map((i, k) => (
          <li key={i.recipe.key} className="grid grid-cols-[minmax(0,11rem)_1fr_3.5rem] items-center gap-3 text-sm md:grid-cols-[minmax(0,16rem)_1fr_4rem]">
            <span className="truncate text-ink">{`${nom(i)}, ${i.recipe.score}`}</span>
            <span className={`h-3 rounded-pill ${k === l.length - 1 && l.length > 3 ? 'bg-orange' : 'bg-line-2'}`} style={{ width: `${Math.max(8, (mois(i) / max) * 100)}%` }} />
            <b className="text-right text-ink">{`${Math.round(mois(i))} €`}</b>
          </li>
        ))}
      </ul>
      {b !== a && b.recipe.score > a.recipe.score ? (
        <p className="m-0 text-[15px] text-ink-2">{`Passer de ${a.recipe.score} à ${b.recipe.score} points de note coûte ici ${Math.round(Math.abs(mois(b) - mois(a)))} € ${mois(b) >= mois(a) ? 'de plus' : 'de moins'} par mois.`}</p>
      ) : null}
    </div>
  )
}
