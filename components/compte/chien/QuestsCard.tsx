import Link from 'next/link'
import { IconCheck } from '@/components/icons'
import type { Quest } from '@/lib/compte/progress'
import { Panel } from '../espace/Panel'

// @cdc compte V3 — « Quêtes de la semaine » : 2 ou 3 actions simples, cochées d'après la base
// (pesée ou scan de la semaine, profil). Remises à zéro chaque lundi. Points affichés = ceux
// qui restent à gagner cette semaine.

export function QuestsCard({ quests, openPoints }: { quests: Quest[]; openPoints: number }) {
  return (
    <Panel
      id="quetes"
      title="Quêtes de la semaine"
      action={openPoints > 0 ? <span className="text-sm font-bold text-orange-ink">{`+${openPoints} pts à gagner`}</span> : <span className="text-sm font-bold text-green-ink">Tout est fait</span>}
    >
      <ul role="list" className="m-0 flex list-none flex-col p-0">
        {quests.map((q) => (
          <li key={q.key} className="m-0 border-b border-line py-2.5 last:border-b-0 first:pt-0 last:pb-0">
            <Link href={q.href} className="flex min-h-11 items-center gap-3 text-ink no-underline">
              <span
                aria-hidden="true"
                className={`grid size-7 shrink-0 place-items-center rounded-box border-2 ${q.done ? 'border-green-strong bg-green-strong text-paper' : 'border-line-2 bg-paper'}`}
              >
                {q.done ? <IconCheck className="size-4" /> : null}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={`text-base font-bold ${q.done ? 'text-ink-2 line-through' : ''}`}>
                  {q.label}
                  <span className="sr-only">{q.done ? ' : fait' : ' : à faire'}</span>
                </span>
                <span className="text-sm text-ink-2">{q.hint}</span>
              </span>
              <span className="shrink-0 text-sm font-bold text-orange-ink">{`+${q.points}`}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
