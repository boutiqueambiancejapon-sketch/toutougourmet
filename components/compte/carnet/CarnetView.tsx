import type { ReactNode } from 'react'
import type { FormState } from '@/app/(fr)/compte/actions'
import type { MealSlot } from '@/lib/compte/carnet'
import type { CarnetData } from '@/lib/server/carnet-page'
import { Panel } from '../espace/Panel'
import { CarnetFil } from './CarnetFil'
import { DejaBanner } from './DejaBanner'
import { LogForm } from './LogForm'
import { MembersCard } from './MembersCard'
import { RationLeftCard } from './RationLeftCard'
import { SoinsCard } from './SoinsCard'

// @cdc V3 lot 3 — corps du carnet partagé (maquette compte.html#carnet) : fil du jour et saisie à
// gauche ; reste de la ration, soins et membres à droite.

interface Props {
  d: CarnetData
  dogId: string
  canEdit: boolean
  give: (slot: MealSlot, grams: number | null) => () => Promise<void>
  remove: ((id: string) => ReactNode) | null
  add: (prev: FormState, form: FormData) => Promise<FormState>
  membersFooter?: ReactNode
}

export function CarnetView({ d, dogId, canEdit, give, remove, add, membersFooter }: Props) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="grid gap-4">
        <CarnetFil
          entries={d.entries}
          todo={d.left.todo}
          perMeal={d.left.perMeal}
          giveNow={(slot) => (
            <form action={give(slot, d.left.perMeal)}>
              <button type="submit" className="inline-flex min-h-10 items-center whitespace-nowrap rounded-control bg-green-ink px-3.5 text-[15px] font-semibold text-paper hover:underline">
                Je le donne maintenant
              </button>
            </form>
          )}
          remove={remove}
        />
        {d.already ? <DejaBanner entry={d.already} /> : null}
        <Panel id="noter" title="Noter dans le carnet" compact>
          <LogForm action={add} slots={d.slots} nextSlot={d.left.todo[0] ?? null} perMeal={d.left.perMeal} />
        </Panel>
      </div>
      <div className="grid gap-4">
        <RationLeftCard r={d.left} dogId={dogId} canEdit={canEdit} />
        <SoinsCard done={d.entries.filter((e) => e.kind === 'soin')} next={d.next} dogId={dogId} canEdit={canEdit} />
        <MembersCard members={d.members} footer={membersFooter} />
      </div>
    </div>
  )
}
