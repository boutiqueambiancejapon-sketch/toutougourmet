import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { Panel } from '@/components/compte/espace/Panel'
import { FormNotice } from '@/components/compte/fields'
import { ReminderAgenda } from '@/components/compte/rappels/ReminderAgenda'
import { ReminderForm } from '@/components/compte/rappels/ReminderForm'
import { VetNote } from '@/components/compte/rappels/VetNote'
import { YearStrip } from '@/components/compte/rappels/YearStrip'
import { addMonths, occurrences } from '@/lib/compte/rappels'
import { getSessionUser } from '@/lib/server/auth'
import { todayIso } from '@/lib/server/dog-form'
import { getDog } from '@/lib/server/dogs'
import { listReminders } from '@/lib/server/rappels'
import { addReminderAction } from '@/app/(fr)/compte/rappels-actions'

export const metadata: Metadata = { title: 'Rappels et soins', robots: { index: false } }

// @cdc V3 lot 3 — rappels et soins (maquette toutou-v3/compte.html, écran « Rappels ») : l'année du
// chien, les échéances par mois, un e-mail la veille. Les dates viennent du maître, jamais de nous.
export default async function RemindersPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}/rappels`)
  const dog = await getDog(user.id, id)
  if (!dog) notFound()
  const [rows, query] = await Promise.all([listReminders(user.id, dog.id), searchParams])
  const today = todayIso()
  const start = `${today.slice(0, 7)}-01`
  const occ = occurrences(rows, today, addMonths(start, 12))

  return (
    <>
      <PageHeading
        title="Rappels et soins"
        back={{ href: `/compte/chien/${dog.id}`, label: dog.name }}
        lead={<p>{`Les dates que tu as notées pour ${dog.name}. Un e-mail part la veille, vers 18 h.`}</p>}
      />
      {query.ajoute ? <FormNotice tone="info">Rappel ajouté.</FormNotice> : null}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <Panel id="annee" title={`L'année de ${dog.name}`}>
          <YearStrip start={start} occ={occ.filter((o) => o.date >= start)} />
          {occ.length ? (
            <ReminderAgenda dogId={dog.id} occ={occ} today={today} />
          ) : (
            <p className="m-0 text-base text-ink-2">
              Aucun rappel pour l&apos;instant. Ouvre son carnet de santé à la page des vaccins et note la prochaine date de chaque soin.
            </p>
          )}
        </Panel>
        <div className="grid gap-6">
          <Panel id="ajouter" title="Ajouter un rappel">
            <ReminderForm action={addReminderAction.bind(null, dog.id)} today={today} />
          </Panel>
          <VetNote name={dog.name} />
        </div>
      </div>
    </>
  )
}
