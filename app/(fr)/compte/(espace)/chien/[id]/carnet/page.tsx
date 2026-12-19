import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { Panel } from '@/components/compte/espace/Panel'
import { btnPrimary } from '@/components/compte/espace/ui'
import { FormNotice } from '@/components/compte/fields'
import { CarnetFil } from '@/components/compte/carnet/CarnetFil'
import { DejaBanner } from '@/components/compte/carnet/DejaBanner'
import { LogForm } from '@/components/compte/carnet/LogForm'
import { MembersCard } from '@/components/compte/carnet/MembersCard'
import { RationLeftCard } from '@/components/compte/carnet/RationLeftCard'
import { SoinsCard } from '@/components/compte/carnet/SoinsCard'
import { alreadyGiven, isSlot, mealSlots, rationLeft } from '@/lib/compte/carnet'
import { addMonths, occurrences } from '@/lib/compte/rappels'
import { getSessionUser } from '@/lib/server/auth'
import { listDay } from '@/lib/server/carnet'
import { carnetMembers, dogAccess } from '@/lib/server/dog-access'
import { todayIso } from '@/lib/server/dog-form'
import { listWeights } from '@/lib/server/dogs'
import { dailyRation, getGamelle } from '@/lib/server/gamelle'
import { listReminders } from '@/lib/server/rappels'
import { addLogAction, deleteLogAction, giveMealAction } from '@/app/(fr)/compte/carnet-actions'

export const metadata: Metadata = { title: 'Carnet partagé', robots: { index: false } }

const NOTED: Record<string, string> = {
  repas: 'Repas noté.',
  friandise: 'Friandise notée, retirée des repas suivants.',
  promenade: 'Promenade notée.',
  soin: 'Soin noté.',
}

function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const s = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
  return s.charAt(0).toUpperCase() + s.slice(1)
}

// @cdc V3 lot 3 — carnet partagé (maquette toutou-v3/compte.html#carnet) : qui a donné quoi
// aujourd'hui, reste de la ration friandises comprises, « déjà donné », soins, membres du carnet.
export default async function CarnetPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}/carnet`)
  const access = await dogAccess(user.id, id)
  if (!access) notFound()
  const { dog, role, ownerId } = access
  const today = todayIso()
  const [entries, weights, gamelle, reminders, members, query] = await Promise.all([
    listDay(dog.id, today),
    listWeights(dog.id),
    getGamelle(dog.foodSlug),
    listReminders(ownerId, dog.id),
    carnetMembers(access),
    searchParams,
  ])
  const ration = dailyRation({ ...dog, weightKg: weights[0]?.weightKg ?? dog.weightKg }, gamelle)
  const slots = mealSlots(ration?.meals)
  const left = rationLeft(ration?.grams ?? null, slots, entries)
  const canEdit = role === 'proprietaire' || role === 'coproprietaire'
  const deja = typeof query.deja === 'string' && isSlot(query.deja, slots) ? alreadyGiven(entries, query.deja) : null
  const noted = typeof query.note === 'string' ? NOTED[query.note] : undefined
  const next = occurrences(reminders, today, addMonths(today, 3)).filter((o) => o.date >= today).slice(0, 2)

  return (
    <>
      <PageHeading
        title={`Carnet de ${dog.name}`}
        back={{ href: `/compte/chien/${dog.id}`, label: dog.name }}
        lead={<p>{longDate(today)}</p>}
        action={<a href="#noter" className={btnPrimary}>Noter un repas</a>}
      />
      {noted && !deja ? <FormNotice tone="info">{noted}</FormNotice> : null}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="grid gap-4">
          <CarnetFil
            entries={entries}
            todo={left.todo}
            perMeal={left.perMeal}
            giveNow={(slot) => (
              <form action={giveMealAction.bind(null, dog.id, slot, left.perMeal)}>
                <button type="submit" className="inline-flex min-h-10 items-center whitespace-nowrap rounded-control bg-green px-3.5 text-[15px] font-semibold text-paper hover:underline">
                  Je le donne maintenant
                </button>
              </form>
            )}
            remove={(entryId) =>
              entries.find((e) => e.id === entryId)?.userId === user.id ? (
                <form action={deleteLogAction.bind(null, dog.id, entryId)}>
                  <button type="submit" className="min-h-10 whitespace-nowrap px-1 text-[13px] font-semibold text-ink-3 underline underline-offset-2">
                    Retirer
                  </button>
                </form>
              ) : null
            }
          />
          {deja ? <DejaBanner entry={deja} /> : null}
          <Panel id="noter" title="Noter dans le carnet" compact>
            <LogForm action={addLogAction.bind(null, dog.id)} slots={slots} nextSlot={left.todo[0] ?? null} perMeal={left.perMeal} />
          </Panel>
        </div>
        <div className="grid gap-4">
          <RationLeftCard r={left} dogId={dog.id} canEdit={canEdit} />
          <SoinsCard done={entries.filter((e) => e.kind === 'soin')} next={next} dogId={dog.id} canEdit={canEdit} />
          <MembersCard members={members} />
        </div>
      </div>
    </>
  )
}
