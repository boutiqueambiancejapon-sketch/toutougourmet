import Link from 'next/link'
import { shortDateFr } from '../espace/dates'
import type { LogEntry } from '@/lib/compte/carnet'
import type { Occurrence } from '@/lib/compte/rappels'
import { Panel } from '../espace/Panel'
import { linkBloc } from '../espace/ui'

// @cdc V3 lot 3 — soins du carnet : ceux notés aujourd'hui, puis les deux prochains rappels saisis
// par le maître (page Rappels et soins). Aucune date de soin proposée par nous.
export function SoinsCard({ done, next, dogId, canEdit }: { done: LogEntry[]; next: Occurrence[]; dogId: string; canEdit: boolean }) {
  const pill = 'min-w-[66px] whitespace-nowrap rounded-pill px-2.5 py-0.5 text-center text-[12.5px] font-bold'
  return (
    <Panel
      id="soins"
      title="Soins"
      compact
      action={canEdit ? <Link href={`/compte/chien/${dogId}/rappels`} className={linkBloc}>Rappels</Link> : null}
    >
      {done.length || next.length ? (
        <ul className="m-0 list-none p-0">
          {done.map((e) => (
            <li key={e.id} className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
              <span className={`${pill} bg-green-bg text-green-ink`}>Fait</span>
              <div className="min-w-0 flex-1">
                <b className="block text-base text-ink">{e.label}</b>
                <small className="block text-[13px] text-ink-3">{`Noté par ${e.authorName} à ${e.time}`}</small>
              </div>
            </li>
          ))}
          {next.map((o) => (
            <li key={`${o.reminder.id}-${o.date}`} className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
              <span className={`${pill} bg-amber text-amber-ink`}>{shortDateFr(o.date)}</span>
              <div className="min-w-0 flex-1">
                <b className="block text-base text-ink">{o.reminder.label}</b>
                <small className="block text-[13px] text-ink-3">{o.reminder.email ? 'E-mail la veille au propriétaire' : 'Sans e-mail'}</small>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 text-base text-ink-2">Aucun soin noté aujourd&apos;hui et aucun rappel à venir.</p>
      )}
    </Panel>
  )
}
