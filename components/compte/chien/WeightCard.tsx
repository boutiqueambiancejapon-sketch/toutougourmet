import type { FormState } from '@/app/(fr)/compte/actions'
import { formatKg } from '@/lib/dog-profile'
import type { WeightPoint } from '@/lib/weight-trend'
import { WeightAlertTeaser } from '../WeightAlert'
import { WeightChart } from '../WeightChart'
import { WeightForm } from '../WeightForm'
import { WeightList } from '../WeightList'
import { Panel } from '../espace/Panel'

// @cdc compte V3 — bloc « Poids » de la grille de l'accueil du chien : dernier poids, écart depuis
// la première pesée, courbe, et la pesée à ajouter dans un tiroir (le bloc reste court).

interface WeightCardProps {
  name: string
  weightKg: number | null
  /** Pesées de la plus ancienne à la plus récente */
  points: WeightPoint[]
  entries: Parameters<typeof WeightList>[0]['entries']
  ideal?: { min: number; max: number; label: string }
  premium: boolean
  today: string
  action: (prev: FormState, form: FormData) => Promise<FormState>
}

const since = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export function WeightCard({ name, weightKg, points, entries, ideal, premium, today, action }: WeightCardProps) {
  const first = points[0]
  const last = points[points.length - 1]
  const delta = points.length >= 2 ? Math.round((last.weightKg - first.weightKg) * 10) / 10 : null
  return (
    <Panel id="poids" title="Poids" compact>
      <p className="m-0 -mt-1 font-display text-2xl font-black leading-tight text-ink">{weightKg ? formatKg(weightKg) : '–'}</p>
      {points.length > 0 ? <WeightChart name={name} points={points} ideal={ideal} /> : <p className="m-0 text-[14px] text-ink-2">{`Pèse ${name} : la courbe démarre à la deuxième pesée.`}</p>}
      {delta !== null ? (
        <p className="m-0 text-[13.5px] text-ink-3">{`${delta > 0 ? '+' : delta < 0 ? '−' : ''}${formatKg(Math.abs(delta))} depuis ${since(first.date)}.`}</p>
      ) : null}
      <details className="group rounded-box bg-cream-2 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 text-[15px] font-bold text-ink">
          Ajouter une pesée
          <span aria-hidden="true" className="text-ink-3 transition-transform group-open:rotate-180">▾</span>
        </summary>
        <div className="flex flex-col gap-3 px-3 pb-3">
          <WeightForm action={action} today={today} />
          <WeightList entries={entries} />
          {premium ? null : <WeightAlertTeaser />}
        </div>
      </details>
    </Panel>
  )
}
