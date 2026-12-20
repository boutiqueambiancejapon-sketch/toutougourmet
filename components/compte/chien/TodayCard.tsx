import Link from 'next/link'
import { IconCheck } from '@/components/icons'
import { SLOT_HOUR, SLOT_LABEL, type LogEntry, type RationLeft } from '@/lib/compte/carnet'
import { Panel } from '../espace/Panel'
import { linkBloc } from '../espace/ui'

// @cdc compte V3 — bloc « Aujourd'hui » de l'accueil du chien (maquette compte.html#accueil) :
// repas et friandises du jour tirés du carnet partagé, puis les repas pas encore donnés.

interface Line {
  key: string
  done: boolean
  title: string
  hint: string
}

function doneLine(e: LogEntry): Line {
  const title = e.kind === 'repas' ? `Repas ${e.slot ? SLOT_LABEL[e.slot] : ''}`.trim() : 'Friandise'
  const by = e.kind === 'repas' ? 'Donné' : 'Donnée'
  const hint = [e.grams ? `${e.grams} g` : null, `${by} par ${e.authorName} à ${e.time}`].filter(Boolean).join(' · ')
  return { key: e.id, done: true, title, hint }
}

export function TodayCard({ dogId, entries, left }: { dogId: string; entries: LogEntry[]; left: RationLeft }) {
  const lines: Line[] = [
    ...entries.filter((e) => e.kind === 'repas' || e.kind === 'friandise').map(doneLine),
    ...left.todo.map((slot) => ({
      key: slot,
      done: false,
      title: `Repas ${SLOT_LABEL[slot]}`,
      hint: [left.perMeal ? `${left.perMeal} g` : null, `vers ${SLOT_HOUR[slot]}`].filter(Boolean).join(' · '),
    })),
  ]
  const href = `/compte/chien/${dogId}/carnet`
  return (
    <Panel id="aujourdhui" title="Aujourd'hui" compact action={<Link href={href} className={linkBloc}>Carnet partagé</Link>}>
      {lines.length ? (
        <ul role="list" className="m-0 flex list-none flex-col p-0">
          {lines.map((l) => (
            <li key={l.key} className="m-0 flex min-h-11 items-center gap-3 border-b border-line py-2 first:pt-0 last:border-b-0 last:pb-0">
              <span
                aria-hidden="true"
                className={`grid size-6 shrink-0 place-items-center rounded-[7px] border-2 ${l.done ? 'border-green-strong bg-green-strong text-paper' : 'border-line-2 bg-paper'}`}
              >
                {l.done ? <IconCheck className="size-4" /> : null}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[15px] font-bold text-ink">
                  {l.title}
                  <span className="sr-only">{l.done ? ' : fait' : ' : à faire'}</span>
                </span>
                <span className="text-[13px] text-ink-3">{l.hint}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 text-base text-ink-2">Rien de noté aujourd&apos;hui.</p>
      )}
    </Panel>
  )
}
