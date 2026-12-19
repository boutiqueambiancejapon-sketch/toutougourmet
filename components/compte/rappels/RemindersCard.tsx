import Link from 'next/link'
import { daysBetween, repeatLabel, type Occurrence } from '@/lib/compte/rappels'
import { Panel } from '../espace/Panel'
import { linkBloc } from '../espace/ui'
import { ReminderLine } from './ReminderLine'

// @cdc V3 lot 3 — carte « Rappels » de l'accueil du chien : les 3 prochaines échéances.
export function RemindersCard({ dogId, occ, today }: { dogId: string; occ: Occurrence[]; today: string }) {
  const href = `/compte/chien/${dogId}/rappels`
  const next = occ.filter((o) => o.date >= today).slice(0, 3)
  return (
    <Panel id="rappels" title="Rappels" compact action={<Link href={href} className={linkBloc}>{next.length ? 'Tout voir' : 'Ajouter'}</Link>}>
      {next.length ? (
        <div>
          {next.map((o) => (
            <ReminderLine
              key={`${o.reminder.id}-${o.date}`}
              occ={o}
              soon={daysBetween(today, o.date) <= 7}
              detail={[repeatLabel(o.reminder.everyMonths), o.reminder.email ? 'e-mail la veille' : null].filter(Boolean).join(' · ')}
            />
          ))}
        </div>
      ) : (
        <p className="m-0 text-base text-ink-2">
          Pipette, vermifuge, vaccins : note la prochaine date et on t&apos;envoie un e-mail la veille.{' '}
          <Link href={href} className="font-semibold text-orange-ink underline underline-offset-2">
            Ajouter un rappel
          </Link>
        </p>
      )}
    </Panel>
  )
}
