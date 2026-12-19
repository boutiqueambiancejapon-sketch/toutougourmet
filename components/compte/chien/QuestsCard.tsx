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
      compact
      action={openPoints > 0 ? <span className="whitespace-nowrap text-[13.5px] font-semibold text-orange-ink">{`+${openPoints} pts`}</span> : <span className="whitespace-nowrap text-[13.5px] font-semibold text-green-ink">Tout est fait</span>}
    >
      <ul role="list" className="m-0 flex list-none flex-col p-0">
        {quests.map((q) => (
          <li key={q.key} className="m-0 border-b border-line py-2 last:border-b-0 first:pt-0 last:pb-0">
            <Link href={q.href} className="flex min-h-11 items-center gap-3 text-ink no-underline">
              <span
                aria-hidden="true"
                className={`grid size-6 shrink-0 place-items-center rounded-[7px] border-2 ${q.done ? 'border-green-strong bg-green-strong text-paper' : 'border-line-2 bg-paper'}`}
              >
                {q.done ? <IconCheck className="size-4" /> : null}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={`text-[15px] font-bold ${q.done ? 'text-ink-3 line-through' : ''}`}>
                  {q.label}
                  <span className="sr-only">{q.done ? ' : fait' : ' : à faire'}</span>
                </span>
                <span className="text-[13px] text-ink-3">{q.hint}</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-[13px] font-bold text-orange-ink">{`+${q.points}`}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
