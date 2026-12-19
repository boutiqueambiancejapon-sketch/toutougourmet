import { dayShort } from '@/lib/compte/famille'
import { Panel } from '../espace/Panel'
import { toneOf } from '../carnet/Avatar'

// @cdc V3 lot 3 — « Chez qui est [chien] cette semaine » : un jour par case, du lundi au dimanche.
// Un jour sans précision reste chez le propriétaire principal, affiché en clair.

export interface WeekDay {
  day: string
  name: string
  planned: boolean
}

export function WeekCard({ dogName, days, summary, children }: { dogName: string; days: WeekDay[]; summary: string; children?: React.ReactNode }) {
  return (
    <Panel id="semaine" title={`Chez qui est ${dogName} cette semaine`} compact>
      <ol className="m-0 grid list-none grid-cols-7 gap-1.5 p-0">
        {days.map((d) => (
          <li key={d.day} className="min-w-0 text-center">
            <small className="mb-1 block text-xs text-ink-3">{dayShort(d.day)}</small>
            <span
              className={`block truncate rounded-[10px] px-0.5 py-2.5 text-[13px] font-bold ${d.planned ? toneOf(d.name) : 'border border-dashed border-line-2 bg-paper text-ink-3'}`}
              title={d.name}
            >
              {d.name}
            </span>
          </li>
        ))}
      </ol>
      <p className="m-0 text-sm text-ink-2">{summary}</p>
      {children}
    </Panel>
  )
}
