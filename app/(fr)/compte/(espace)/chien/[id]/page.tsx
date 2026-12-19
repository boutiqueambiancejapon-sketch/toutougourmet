import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { Panel } from '@/components/compte/espace/Panel'
import { btnOutline, btnPrimary } from '@/components/compte/espace/ui'
import { dogFacts } from '@/components/compte/DogCard'
import { DogIdCard } from '@/components/compte/chien/DogIdCard'
import { GamelleCard } from '@/components/compte/chien/GamelleCard'
import { QuestsCard } from '@/components/compte/chien/QuestsCard'
import { RemindersCard } from '@/components/compte/rappels/RemindersCard'
import { FormNotice } from '@/components/compte/fields'
import { WeightAlert, WeightAlertTeaser } from '@/components/compte/WeightAlert'
import { WeightChart } from '@/components/compte/WeightChart'
import { WeightForm } from '@/components/compte/WeightForm'
import { WeightList } from '@/components/compte/WeightList'
import { rationHref } from '@/components/outils/ration-params'
import { getBreedBySlug } from '@/data/breeds'
import { computeProgress } from '@/lib/compte/progress'
import { addMonths, occurrences } from '@/lib/compte/rappels'
import { ageGroupOf, formatKg } from '@/lib/dog-profile'
import { planOf } from '@/lib/server/membership'
import { weightTrend } from '@/lib/weight-trend'
import { getSessionUser } from '@/lib/server/auth'
import { todayIso } from '@/lib/server/dog-form'
import { getDog, listWeights } from '@/lib/server/dogs'
import { dailyRation, getGamelle } from '@/lib/server/gamelle'
import { listUserScans } from '@/lib/server/scanner'
import { listReminders } from '@/lib/server/rappels'
import { addWeightAction } from '@/app/(fr)/compte/actions'

export const metadata: Metadata = { title: 'Accueil du chien', robots: { index: false } }

// @cdc compte V3 — accueil du chien (maquette toutou-v3/compte.html, écran « Accueil ») : carte
// d'identité avec niveau et badges, gamelle notée et ration, quêtes de la semaine, poids et courbe.
export default async function DogPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}`)
  const dog = await getDog(user.id, id)
  if (!dog) notFound()
  const [weights, query, plan, gamelle, scans, reminders] = await Promise.all([
    listWeights(dog.id),
    searchParams,
    planOf(user.id),
    getGamelle(dog.foodSlug),
    listUserScans(user.id, 200).catch(() => []),
    listReminders(user.id, dog.id),
  ])
  const today = todayIso()
  const careDates = occurrences(reminders, today, addMonths(today, 12))
  // listWeights : plus récente en premier ; la courbe et l'alerte lisent dans l'ordre des dates.
  const points = [...weights].reverse().map((w) => ({ date: w.date, weightKg: w.weightKg }))
  const trend = plan === 'premium' ? weightTrend(points) : null
  const breed = dog.breedSlug ? getBreedBySlug(dog.breedSlug) : undefined
  const ideal = breed?.weightKg[0] && breed.weightKg[1]
    ? { min: breed.weightKg[0], max: breed.weightKg[1], label: `Poids adulte de la race : ${breed.weightKg[0]} à ${breed.weightKg[1]} kg` }
    : undefined
  const weightKg = weights[0]?.weightKg ?? dog.weightKg
  const ration = dailyRation({ ...dog, weightKg }, gamelle)
  const progress = computeProgress(
    {
      name: dog.name,
      profileComplete: Boolean(dog.breedSlug && dog.birthDate && weightKg && dog.food),
      weighDates: weights.map((w) => w.date),
      scanDates: scans.map((s) => s.at),
      foodScore: gamelle?.score ?? null,
    },
    dog.id,
  )
  const rationLink = weightKg
    ? rationHref({ weightKg, ageGroup: ageGroupOf(dog.birthDate) ?? 'adulte', activityLevel: dog.activity, sterilized: dog.sterilized, food: 'croquettes' })
    : null

  return (
    <>
      {query.pesee ? <FormNotice tone="info">Pesée enregistrée.</FormNotice> : null}
      {trend ? <WeightAlert dog={dog} trend={trend} /> : null}
      <div className="grid gap-6 lg:grid-cols-[minmax(260px,320px)_minmax(0,1fr)] lg:items-start">
        <DogIdCard dog={dog} facts={dogFacts({ ...dog, weightKg })} progress={progress} />
        <div className="grid content-start gap-6">
          <GamelleCard dogId={dog.id} name={dog.name} food={dog.food} gamelle={gamelle} ration={ration} allergies={dog.allergies} />
          <QuestsCard quests={progress.quests} openPoints={progress.openPoints} />
          <RemindersCard dogId={dog.id} occ={careDates} today={today} />
          <div className="flex flex-wrap gap-3">
            {rationLink ? (
              <Link href={rationLink} className={btnPrimary}>
                Détail de sa ration
              </Link>
            ) : null}
            <Link href={`/compte/chien/${dog.id}/garde`} className={btnOutline}>
              Fiche de garde
            </Link>
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <Panel
          id="poids"
          title="Poids"
          action={weightKg ? <span className="font-display text-2xl font-black text-ink">{formatKg(weightKg)}</span> : null}
        >
          {points.length > 0 ? (
            <WeightChart name={dog.name} points={points} ideal={ideal} />
          ) : (
            <p className="m-0 text-base text-ink-2">La courbe apparaît dès la première pesée.</p>
          )}
          {plan === 'premium' ? null : <WeightAlertTeaser />}
        </Panel>
        <Panel id="pesees" title="Ses pesées">
          <WeightForm action={addWeightAction.bind(null, dog.id)} today={today} />
          <WeightList entries={weights} />
        </Panel>
      </div>
    </>
  )
}
