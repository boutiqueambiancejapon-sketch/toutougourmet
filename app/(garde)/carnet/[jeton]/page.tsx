import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CarnetView } from '@/components/compte/carnet/CarnetView'
import { FormNotice } from '@/components/compte/fields'
import { dayNum } from '@/lib/compte/famille'
import { carnetData, longDate, NOTED } from '@/lib/server/carnet-page'
import { tokenAccess } from '@/lib/server/dog-access'
import { todayIso } from '@/lib/server/dog-form'
import { addLogByTokenAction, giveMealByTokenAction, linkTokenAction } from '@/app/(fr)/compte/carnet-actions'

export const metadata: Metadata = { title: { absolute: 'Carnet partagé — Toutou Gourmet' } }
export const dynamic = 'force-dynamic'

// @cdc V3 lot 3 — lien d'invitation au carnet partagé, sans compte ni mot de passe. Même carnet que
// dans le compte, au nom de la personne invitée ; aucune adresse ni donnée du propriétaire. Dog
// sitter : ouvert seulement pendant la garde. Noindex, sans cache ni mesure (groupe (garde), proxy.ts).
export default async function InviteCarnetPage({
  params,
  searchParams,
}: {
  params: Promise<{ jeton: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { jeton } = await params
  const t = await tokenAccess(jeton)
  if (!t) notFound()
  const query = await searchParams
  const today = todayIso()
  const head = (
    <header className="flex flex-col gap-1">
      <p className="m-0 text-sm font-semibold text-ink-3">{`Bonjour ${t.member.name}`}</p>
      <h1 className="m-0 font-display text-3xl font-black leading-tight text-ink">{`Carnet de ${t.dogName}`}</h1>
    </header>
  )
  if (!t.access) {
    const when = t.window === 'pas-encore' && t.member.startsOn ? `Ton accès ouvre le ${dayNum(t.member.startsOn)}, premier jour de la garde.` : `La garde s'est terminée${t.member.endsOn ? ` le ${dayNum(t.member.endsOn)}` : ''} : ton accès s'est arrêté.`
    return (
      <main className="mx-auto flex max-w-md flex-col gap-4 px-3 py-6">
        {head}
        <p className="m-0 text-base text-ink-2">{when}</p>
      </main>
    )
  }
  const d = await carnetData(t.access, today, query.deja)
  const noted = typeof query.note === 'string' ? NOTED[query.note] : undefined
  return (
    <main className="mx-auto flex max-w-[1100px] flex-col gap-4 px-3 py-6 md:px-6">
      {head}
      <p className="m-0 text-base text-ink-2">{`${longDate(today)}. Tout ce que tu notes apparaît chez les autres maîtres de ${t.dogName}.`}</p>
      {noted && !d.already ? <FormNotice tone="info">{noted}</FormNotice> : null}
      {query['deja-lie'] ? <FormNotice tone="error">Ce lien est déjà rattaché à un autre compte.</FormNotice> : null}
      <CarnetView
        d={d}
        dogId={t.access.dog.id}
        canEdit={false}
        give={(slot, grams) => giveMealByTokenAction.bind(null, jeton, slot, grams)}
        add={addLogByTokenAction.bind(null, jeton)}
        remove={null}
        membersFooter={
          t.member.userId ? null : (
            <form action={linkTokenAction.bind(null, jeton)}>
              <button type="submit" className="min-h-11 whitespace-nowrap text-left text-[15px] font-semibold text-orange-ink underline underline-offset-2">
                {`Retrouver ${t.dogName} dans mon compte`}
              </button>
            </form>
          )
        }
      />
    </main>
  )
}
