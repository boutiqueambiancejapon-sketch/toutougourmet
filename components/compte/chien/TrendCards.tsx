import Link from 'next/link'
import { POINTS, weekStart } from '@/lib/compte/progress'
import type { CostPoint } from '@/lib/server/cost-history'
import { Bars } from './Bars'
import { btnOutlineBlock } from '../espace/ui'

// @cdc compte V3 — rangée des trois graphiques de l'accueil du chien (maquette : poids, coût par
// jour, friandises). Données réelles seulement : coût tiré des prix Maxi Zoo relevés, scans et
// points des 8 dernières semaines. Le poids a son bloc dans la grille au-dessus.

const euros = (n: number) => `${n.toFixed(2).replace('.', ',')} €`
const WEEK = 7 * 86_400_000

/** Numéro de semaine ISO d'un lundi AAAA-MM-JJ. */
function isoWeek(monday: string): number {
  const d = new Date(`${monday}T12:00:00Z`)
  const thursday = new Date(d.getTime() + 3 * 86_400_000)
  const jan1 = Date.UTC(thursday.getUTCFullYear(), 0, 1)
  return Math.floor((thursday.getTime() - jan1) / WEEK) + 1
}

function lastWeeks(n: number): string[] {
  const now = Date.now()
  return Array.from({ length: n }, (_, i) => weekStart(new Date(now - (n - 1 - i) * WEEK)))
}

const card = 'flex min-w-0 flex-col rounded-card border border-line bg-paper p-[18px]'
const num = 'font-display text-2xl font-black leading-tight text-ink'
const note = 'm-0 mt-1.5 text-[13.5px] text-ink-3'

interface TrendCardsProps {
  name: string
  cost: CostPoint[]
  costToday: number | null
  scanDates: Date[]
  weighDates: string[]
}

export function TrendCards({ name, cost, costToday, scanDates, weighDates }: TrendCardsProps) {
  const weeks = lastWeeks(8)
  const scansBy = new Map<string, number>()
  for (const d of scanDates) scansBy.set(weekStart(d), (scansBy.get(weekStart(d)) ?? 0) + 1)
  const weighed = new Set(weighDates.map((d) => weekStart(new Date(`${d}T12:00:00Z`))))
  const scanBars = weeks.map((w) => ({ label: `S${isoWeek(w)}`, value: scansBy.get(w) ?? 0, title: `Semaine ${isoWeek(w)} : ${scansBy.get(w) ?? 0} scan(s)` }))
  const pointBars = weeks.map((w) => {
    const v = (weighed.has(w) ? POINTS.weighWeek : 0) + (scansBy.get(w) ?? 0) * POINTS.scan
    return { label: `S${isoWeek(w)}`, value: v, title: `Semaine ${isoWeek(w)} : ${v} points` }
  })
  const avg = cost.length ? cost.reduce((s, c) => s + c.cost, 0) / cost.length : 0
  const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' })
  return (
    <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
      <section aria-labelledby="g-cout" className={card}>
        <h2 id="g-cout" className="m-0 font-sans text-base font-bold text-ink">Coût par jour, 30 jours</h2>
        <p className={`m-0 ${num}`}>{costToday !== null ? euros(costToday) : '–'}</p>
        {cost.length >= 2 ? (
          <>
            <Bars bars={cost.map((c) => ({ label: day(c.day), value: c.cost, title: `${day(c.day)} : ${euros(c.cost)}` }))} average={avg} axis="ends" label={`Coût par jour de la ration de ${name} sur 30 jours`} />
            <p className={note}>{`Environ ${euros(avg * 30)} sur 30 jours, au prix Maxi Zoo de chaque relevé.`}</p>
          </>
        ) : costToday !== null ? (
          <p className={note}>Au prix Maxi Zoo du jour. La courbe se remplit à chaque nouveau relevé de prix.</p>
        ) : (
          <>
            <p className={note}>Il faut sa fiche notée et son poids.</p>
            <Link href="/scanner" className={`${btnOutlineBlock} mt-3`}>
              Scanner son paquet
            </Link>
          </>
        )}
      </section>
      <section aria-labelledby="g-scans" className={card}>
        <h2 id="g-scans" className="m-0 font-sans text-base font-bold text-ink">Scans par semaine</h2>
        <p className={`m-0 ${num}`}>{scanBars[7].value}</p>
        <Bars bars={scanBars} showValues label="Scans de croquettes et friandises sur 8 semaines" />
        <p className={note}>Croquettes, pâtées et friandises : 10 points par scan, jusqu’à 30 scans.</p>
      </section>
      <section aria-labelledby="g-points" className={`${card} md:max-xl:col-span-2`}>
        <h2 id="g-points" className="m-0 font-sans text-base font-bold text-ink">Points par semaine</h2>
        <p className={`m-0 ${num}`}>{pointBars[7].value}</p>
        <Bars bars={pointBars} showValues label={`Points gagnés par ${name} sur 8 semaines`} />
        <p className={note}>{`Une pesée par semaine rapporte ${POINTS.weighWeek} points à ${name}.`}</p>
      </section>
    </div>
  )
}
