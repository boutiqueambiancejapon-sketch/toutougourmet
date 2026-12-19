import { deleteReminderAction, toggleReminderEmailAction } from '@/app/(fr)/compte/rappels-actions'
import { daysBetween, monthLabel, repeatLabel, type Occurrence } from '@/lib/compte/rappels'
import { ReminderLine } from './ReminderLine'

// @cdc V3 lot 3 — échéances groupées par mois. Interrupteur e-mail et suppression par rappel
// (formulaires d'action serveur : marchent sans JavaScript). Seule la prochaine échéance d'un
// rappel porte les boutons, les suivantes sont des repères.

export function ReminderAgenda({ dogId, occ, today }: { dogId: string; occ: Occurrence[]; today: string }) {
  const firstIndex = new Map<string, number>()
  occ.forEach((o, i) => {
    if (!firstIndex.has(o.reminder.id)) firstIndex.set(o.reminder.id, i)
  })
  return (
    <div>
      {occ.map((o, i) => {
        const first = firstIndex.get(o.reminder.id) === i
        const head = i === 0 || occ[i - 1].date.slice(0, 7) !== o.date.slice(0, 7) ? monthLabel(o.date) : null
        const days = daysBetween(today, o.date)
        const when = days < 0 ? 'passé' : days === 0 ? "aujourd'hui" : days === 1 ? 'demain' : `dans ${days} jours`
        const detail = [repeatLabel(o.reminder.everyMonths), o.reminder.note, when].filter(Boolean).join(' · ')
        return (
          <div key={`${o.reminder.id}-${o.date}`}>
            {head ? <p className="m-0 mt-4 text-[13px] font-bold uppercase tracking-wide text-ink-3 first:mt-0">{head}</p> : null}
            <ReminderLine occ={o} soon={days >= 0 && days <= 7} detail={detail}>
              {first ? (
                <div className="flex shrink-0 items-center gap-1">
                  <form action={toggleReminderEmailAction.bind(null, dogId, o.reminder.id, !o.reminder.email)}>
                    <button
                      type="submit"
                      aria-pressed={o.reminder.email}
                      aria-label={o.reminder.email ? 'E-mail activé, désactiver' : 'E-mail désactivé, activer'}
                      className="flex min-h-11 items-center gap-2 whitespace-nowrap px-1 text-xs text-ink-3"
                    >
                      <span className="hidden sm:inline">E-mail</span>
                      <span aria-hidden="true" className={`relative h-6 w-10 rounded-full transition-colors ${o.reminder.email ? 'bg-green-strong' : 'bg-line-2'}`}>
                        <span className={`absolute top-0.5 size-5 rounded-full bg-paper transition-all ${o.reminder.email ? 'left-4.5' : 'left-0.5'}`} />
                      </span>
                    </button>
                  </form>
                  <form action={deleteReminderAction.bind(null, dogId, o.reminder.id)}>
                    <button type="submit" aria-label={`Supprimer le rappel ${o.reminder.label}`} className="grid size-11 place-items-center rounded-control text-lg text-ink-3 hover:text-orange-ink">
                      ×
                    </button>
                  </form>
                </div>
              ) : null}
            </ReminderLine>
          </div>
        )
      })}
    </div>
  )
}
