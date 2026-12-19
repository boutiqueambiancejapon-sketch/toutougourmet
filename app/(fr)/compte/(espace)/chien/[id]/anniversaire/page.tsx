import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { BirthdayInvite } from '@/components/compte/anniversaire/BirthdayInvite'
import { BirthdayManage } from '@/components/compte/anniversaire/BirthdayManage'
import { BirthdayRecipe } from '@/components/compte/anniversaire/BirthdayRecipe'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { Panel } from '@/components/compte/espace/Panel'
import { btnPrimary } from '@/components/compte/espace/ui'
import { FormNotice } from '@/components/compte/fields'
import { ans, longDay } from '@/lib/compte/anniversaire'
import { nextBirthday } from '@/lib/compte/copains'
import { SITE_URL } from '@/lib/i18n/config'
import { getSessionUser } from '@/lib/server/auth'
import { ensureBirthday, listMessages } from '@/lib/server/birthday'
import { todayIso } from '@/lib/server/dog-form'
import { getDog } from '@/lib/server/dogs'
import { friendsOf } from '@/lib/server/friends'

export const metadata: Metadata = { title: 'Anniversaire du chien', robots: { index: false } }

// @cdc V3 lot 5 — anniversaire du chien (maquette toutou-v3/compte.html#anniversaire) : compte à
// rebours, invitation WhatsApp, fête, liste d'envies, livre d'or, recette ; à droite, la page publique
// /k/<adresse> telle que la voit un copain. Date de naissance exacte exigée (pas d'âge estimé).
export default async function AnniversairePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}/anniversaire`)
  const dog = await getDog(user.id, id)
  if (!dog) notFound()
  const query = await searchParams

  if (!dog.birthDate || dog.birthDateEstimated) {
    return (
      <>
        <PageHeading title={`Anniversaire de ${dog.name}`} />
        <Panel id="date" title="Sa date de naissance manque">
          <p className="m-0 text-[15px] text-ink-2">{`Pour préparer sa page d'anniversaire et te prévenir une semaine avant, note le jour exact où ${dog.name} est né. Un âge approximatif ne suffit pas.`}</p>
          <Link href={`/compte/chien/${dog.id}/modifier`} className={btnPrimary}>
            Noter sa date de naissance
          </Link>
        </Panel>
      </>
    )
  }

  const page = await ensureBirthday(dog.id, dog.name)
  if (!page) {
    return <FormNotice tone="error">La page d&apos;anniversaire n&apos;est pas encore prête. Réessaie dans quelques minutes.</FormNotice>
  }
  const next = nextBirthday(dog.birthDate, todayIso())
  const [messages, { friends }] = await Promise.all([listMessages(dog.id), friendsOf(dog.id)])
  const url = `${SITE_URL}/k/${page.slug}`

  return (
    <>
      <PageHeading title={`Anniversaire de ${dog.name}`} lead={<p>{next.days === 0 ? `${dog.name} a ${ans(next.age)} aujourd'hui.` : `${dog.name} a ${ans(next.age)} le ${longDay(next.iso)}.`}</p>} />
      {query.ok ? <FormNotice tone="info">C&apos;est enregistré : la page de tes copains est à jour.</FormNotice> : null}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="flex min-w-0 flex-col gap-4">
          <BirthdayManage dog={{ id: dog.id, name: dog.name }} page={page} next={next} url={url} friends={friends.length} messages={messages} />
          <BirthdayRecipe dogName={dog.name} />
        </div>
        <div className="flex min-w-0 flex-col items-center gap-2">
          <p className="m-0 text-sm text-ink-3">La page publique, vue par un copain</p>
          <div className="w-full max-w-[390px] overflow-hidden rounded-[28px] border-[6px] border-ink bg-cream-2">
            <div className="truncate border-b border-line bg-paper px-4 py-2 text-center text-[12.5px] text-ink-3">{url.replace(/^https?:\/\/(www\.)?/, '')}</div>
            <div className="p-4">
              <BirthdayInvite name={dog.name} age={next.age} iso={next.iso} party={page.party} wishes={page.wishes} messages={messages.slice(0, 3)} preview />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
