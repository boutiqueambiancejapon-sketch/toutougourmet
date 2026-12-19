import type { ReactNode } from 'react'
import { dayMonth, KIND_DOT, type Occurrence } from '@/lib/compte/rappels'

// @cdc V3 lot 3 — une échéance : pastille date (orange si dans les 7 jours), soin, détail.
export function ReminderLine({ occ, soon, detail, children }: { occ: Occurrence; soon: boolean; detail: string; children?: ReactNode }) {
  const { day, month } = dayMonth(occ.date)
  return (
    <div className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
      <span className={`w-13 shrink-0 rounded-box py-1 text-center text-xs font-bold leading-tight ${soon ? 'bg-orange text-ink' : 'bg-cream-2 text-ink'}`}>
        <b className="block font-display text-xl font-black">{day}</b>
        {month}
      </span>
      <div className="min-w-0 flex-1">
        <p className="m-0 flex items-center gap-2 text-base font-bold text-ink">
          <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${KIND_DOT[occ.reminder.kind]}`} />
          <span className="min-w-0 truncate">{occ.reminder.label}</span>
        </p>
        <p className="m-0 text-sm text-ink-2">{detail}</p>
      </div>
      {children}
    </div>
  )
}
