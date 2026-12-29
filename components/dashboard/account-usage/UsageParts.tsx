import { TOOL_LABEL, USAGE_LABEL, USAGE_METRICS, USAGE_SHORT, USAGE_TOOLS, type AccountUsage, type UsageMetric } from '@/lib/dashboard/account-usage'
import { BarList } from '../BarList'
import { Empty, Panel } from '../Panel'

// @cdc tableau de bord — usage des outils du compte : totaux, part des comptes avec chien par outil,
// tableau des 12 dernières semaines (semaine du lundi, heure de Paris).

const nf = new Intl.NumberFormat('fr-FR')
const weekLabel = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const TILES: UsageMetric[] = ['comptes', 'chiens', 'pesees', 'rappel-vaccin', 'rappel-antiparasitaire', 'anniversaires', 'soins', 'photos']

export function UsageTotals({ totals }: { totals: AccountUsage['totals'] }) {
  return (
    <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
      {TILES.map((m) => (
        <div key={m} className="rounded-card border border-line bg-paper p-4">
          <dt className="text-sm font-semibold text-ink-2">{USAGE_LABEL[m]}</dt>
          <dd className="mt-1 font-display text-3xl font-black tabular-nums text-ink">{nf.format(totals[m])}</dd>
          <dd className="mt-1 text-xs text-ink-2">depuis le début</dd>
        </div>
      ))}
    </dl>
  )
}

export function UsageTools({ usage }: { usage: AccountUsage }) {
  const rows = USAGE_TOOLS.map((t) => ({ label: TOOL_LABEL[t], value: usage.tools[t] }))
  return (
    <Panel title="Comptes avec chien qui utilisent chaque outil" hint={`${nf.format(usage.withDog)} comptes ont au moins un chien. La part se lit sur ce total.`}>
      {usage.withDog === 0 ? <Empty>Aucun compte avec chien pour l’instant.</Empty> : <BarList rows={rows} empty="Aucun outil utilisé." total={usage.withDog} />}
    </Panel>
  )
}

export function UsageWeeks({ weeks }: { weeks: AccountUsage['weeks'] }) {
  if (weeks.length === 0) return <Empty>Lecture des semaines impossible pour l’instant.</Empty>
  const rows = [...weeks].reverse()
  return (
    <Panel title="Par semaine" hint="12 dernières semaines, la plus récente en haut. Semaine du lundi au dimanche.">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm tabular-nums">
          <thead>
            <tr className="border-b border-line text-xs text-ink-2">
              <th scope="col" className="py-2 pr-3 font-semibold">Semaine du</th>
              {USAGE_METRICS.map((m) => (
                <th key={m} scope="col" title={USAGE_LABEL[m]} className="px-2 py-2 text-right font-semibold whitespace-nowrap">
                  {USAGE_SHORT[m]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((w) => (
              <tr key={w.start} className="border-b border-line last:border-0">
                <th scope="row" className="py-2 pr-3 font-semibold whitespace-nowrap text-ink">{weekLabel(w.start)}</th>
                {USAGE_METRICS.map((m) => (
                  <td key={m} className={`px-2 py-2 text-right ${w.counts[m] ? 'font-semibold text-ink' : 'text-ink-3'}`}>
                    {w.counts[m] ? nf.format(w.counts[m]) : '·'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}
