import { entryDetail, entryTitle, SLOT_HOUR, SLOT_LABEL, type LogEntry, type MealSlot } from '@/lib/compte/carnet'
import { Panel } from '../espace/Panel'
import { Avatar } from './Avatar'

// @cdc V3 lot 3 — fil du jour du carnet partagé (maquette compte.html#carnet) : chaque geste noté,
// puis les repas pas encore donnés, avec « Je le donne maintenant ».

interface Props {
  entries: LogEntry[]
  todo: MealSlot[]
  perMeal: number | null
  /** Formulaire « Je le donne maintenant » pour un créneau (null : lecture seule) */
  giveNow: ((slot: MealSlot) => React.ReactNode) | null
  remove: ((id: string) => React.ReactNode) | null
}

export function CarnetFil({ entries, todo, perMeal, giveNow, remove }: Props) {
  return (
    <Panel id="fil" title="Qui a fait quoi aujourd'hui" compact>
      <ol className="m-0 list-none p-0">
        {entries.map((e) => (
          <li key={e.id} className="flex items-start gap-3 border-t border-line py-3 first:border-t-0">
            <span className="w-[54px] shrink-0 pt-2 text-sm font-bold text-ink-2">{e.time}</span>
            <Avatar name={e.authorName} size="sm" />
            <div className="min-w-0 flex-1">
              <b className="block text-base text-ink">{entryTitle(e)}</b>
              {entryDetail(e) ? <small className="block text-[13px] text-ink-3">{entryDetail(e)}</small> : null}
            </div>
            {remove ? remove(e.id) : null}
          </li>
        ))}
        {todo.map((slot) => (
          <li key={slot} className="-mx-[18px] flex items-start gap-3 border-t border-amber bg-amber-bg px-[18px] py-3 first:border-t-0">
            <span className="w-[54px] shrink-0 pt-2 text-sm font-bold text-orange-ink">{SLOT_HOUR[slot]}</span>
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-dashed border-line-2 bg-paper text-[15px] font-bold text-ink-3">
              ?
            </span>
            <div className="min-w-0 flex-1">
              <b className="block text-base text-ink">{`Repas ${SLOT_LABEL[slot]} à faire`}</b>
              <small className="block text-[13px] text-ink-3">
                {perMeal ? `${perMeal} g · personne ne l'a encore coché` : "Personne ne l'a encore coché"}
              </small>
              {giveNow ? <div className="mt-2">{giveNow(slot)}</div> : null}
            </div>
          </li>
        ))}
      </ol>
      {!entries.length && !todo.length ? <p className="m-0 text-base text-ink-2">Rien de noté aujourd&apos;hui.</p> : null}
    </Panel>
  )
}
