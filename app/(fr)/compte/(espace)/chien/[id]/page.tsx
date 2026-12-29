import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { dogFacts } from '@/components/compte/DogCard'
import { DogIdCard } from '@/components/compte/chien/DogIdCard'
import { GamelleCard } from '@/components/compte/chien/GamelleCard'
import { GuideDuMois } from '@/components/compte/chien/GuideDuMois'
import { OptinSlot } from '@/components/compte/optin/OptinSlot'
import { QuestsCard } from '@/components/compte/chien/QuestsCard'
import { TodayCard } from '@/components/compte/chien/TodayCard'
import { TrendCards } from '@/components/compte/chien/TrendCards'
import { WeightCard } from '@/components/compte/chien/WeightCard'
import { CareSlot } from '@/components/compte/rappels/CareSlot'
import { RemindersCard } from '@/components/compte/rappels/RemindersCard'
import { FormNotice } from '@/components/compte/fields'
import { WeightAlert } from '@/components/compte/WeightAlert'
import { getBreedBySlug } from '@/data/breeds'
import { computeProgress } from '@/lib/compte/progress'
import { mealSlots, rationLeft } from '@/lib/compte/carnet'
import { addMonths, occurrences } from '@/lib/compte/rappels'
import { planOf } from '@/lib/server/membership'
import { weightTrend } from '@/lib/weight-trend'
import { getSessionUser } from '@/lib/server/auth'
import { todayIso } from '@/lib/server/dog-form'
import { listDay } from '@/lib/server/carnet'
import { costHistory } from '@/lib/server/cost-history'
import { photoStamp } from '@/lib/server/dog-photo'
import { getDog, listWeights } from '@/lib/server/dogs'
import { dogAccess } from '@/lib/server/dog-access'
import { dailyRation, getGamelle } from '@/lib/server/gamelle'
import { listUserScans } from '@/lib/server/scanner'
import { listReminders } from '@/lib/server/rappels'
import { addWeightAction } from '@/app/(fr)/compte/actions'

export const metadata: Metadata = { title: 'Accueil du chien', robots: { index: false } }

// @cdc compte V3 — accueil du chien, fidèle à la maquette toutou-v3/compte.html#accueil : fiche du
// chien à gauche (290 px), grille 2 × 2 à droite (aujourd'hui, rappels, ce qu'il mange, quêtes), le
// poids en largeur dessous, bandeau du guide du mois, puis trois graphiques. Sous 1 180 px la fiche passe au-dessus, en largeur.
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
  if (!dog) {
    // Chien confié par un autre maître : son espace commence au carnet partagé.
    if (await dogAccess(user.id, id)) redirect(`/compte/chien/${id}/carnet`)
    notFound()
  }
  const today = todayIso()
  const [weights, query, plan, gamelle, scans, reminders, photo, dayLog] = await Promise.all([
    listWeights(dog.id),
    searchParams,
    planOf(user.id),
    getGamelle(dog.foodSlug),
    listUserScans(user.id, 200).catch(() => []),
    listReminders(user.id, dog.id),
    photoStamp(user.id, dog.id),
    listDay(dog.id, today),
  ])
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
  const left = rationLeft(ration?.grams ?? null, mealSlots(ration?.meals), dayLog)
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
  const cost = await costHistory(gamelle?.slug ?? null, ration?.grams ?? null)

  return (
    <>
      {query.pesee ? <FormNotice tone="info">Pesée enregistrée.</FormNotice> : null}
      {trend ? <WeightAlert dog={dog} trend={trend} /> : null}
      <CareSlot dogId={dog.id} reminders={reminders} createdAt={dog.createdAt} today={today} query={query} />
      <OptinSlot email={user.email} place="chien-accueil" />
      <div className="grid items-start gap-5 min-[1180px]:grid-cols-[290px_minmax(0,1fr)]">
        <DogIdCard dog={dog} facts={dogFacts({ ...dog, weightKg })} progress={progress} photo={photo} />
        <div className="grid gap-4 lg:grid-cols-2">
          <TodayCard dogId={dog.id} entries={dayLog} left={left} />
          <RemindersCard dogId={dog.id} occ={careDates} today={today} />
          <GamelleCard dogId={dog.id} name={dog.name} food={dog.food} gamelle={gamelle} ration={ration} allergies={dog.allergies} />
          <QuestsCard quests={progress.quests} openPoints={progress.openPoints} />
          <div className="min-w-0 lg:col-span-2">
            <WeightCard
              name={dog.name}
              weightKg={weightKg}
              points={points}
              entries={weights}
              ideal={ideal}
              premium={plan === 'premium'}
              today={today}
              action={addWeightAction.bind(null, dog.id)}
            />
          </div>
        </div>
      </div>
      <GuideDuMois />
      <TrendCards name={dog.name} cost={cost} costToday={ration?.costPerDay ?? null} scanDates={scans.map((s) => s.at)} weighDates={weights.map((w) => w.date)} />
    </>
  )
}
