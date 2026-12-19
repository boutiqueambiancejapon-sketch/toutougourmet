import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { CopainsSide } from '@/components/compte/copains/CopainsSide'
import { InviteFriendForm } from '@/components/compte/copains/CopainsForms'
import { FriendGrid } from '@/components/compte/copains/FriendGrid'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { Panel } from '@/components/compte/espace/Panel'
import { FormNotice } from '@/components/compte/fields'
import { ShareLinks } from '@/components/compte/famille/ShareLinks'
import { byNextBirthday, friendInviteText } from '@/lib/compte/copains'
import { SITE_URL } from '@/lib/i18n/config'
import { getSessionUser } from '@/lib/server/auth'
import { todayIso } from '@/lib/server/dog-form'
import { getDog } from '@/lib/server/dogs'
import { friendsOf } from '@/lib/server/friends'
import { birthdaySlugs } from '@/lib/server/birthday'
import { inviteFriendAction, removeFriendAction } from '@/app/(fr)/compte/copains-actions'

export const metadata: Metadata = { title: 'Copains du chien', robots: { index: false } }

// @cdc V3 lot 5 — copains du chien (maquette toutou-v3/compte.html#copains) : la liste des chiens qu'il
// connaît, réutilisée pour le secret santa, les anniversaires et la garde. Invitation par lien WhatsApp ;
// le copain qui accepte crée son compte et le profil de son chien.
export default async function CopainsPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}/copains`)
  const dog = await getDog(user.id, id)
  if (!dog) notFound()
  const query = await searchParams
  const { friends, pending } = await friendsOf(dog.id)
  const sorted = byNextBirthday(friends, todayIso())
  const nextFriend = sorted.find((f) => f.next)
  const nextSlug = nextFriend ? (await birthdaySlugs([nextFriend.dogId])).get(nextFriend.dogId) : undefined
  const url = (token: string) => `${SITE_URL}/copains/${token}`
  const fresh = typeof query.lien === 'string' ? pending.find((p) => p.id === query.lien) : undefined
  const count = `${friends.length} copain${friends.length > 1 ? 's' : ''}${pending.length ? ` · ${pending.length} invitation${pending.length > 1 ? 's' : ''} en attente` : ''}`
  const remove = removeFriendAction.bind(null, dog.id)

  return (
    <>
      <PageHeading
        title={`Les copains de ${dog.name}`}
        lead={<p>{count}</p>}
        action={
          <a href="#inviter" className="inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-control bg-green-ink px-[18px] text-[15px] font-bold text-paper no-underline hover:underline sm:w-auto">
            Ajouter un copain par WhatsApp
          </a>
        }
      />
      {query.nouveau ? <FormNotice tone="info">C&apos;est fait : vous êtes copains. Ton copain te voit aussi dans sa liste.</FormNotice> : null}
      {friends.length || pending.length ? (
        <FriendGrid friends={sorted} pending={pending} dogName={dog.name} url={url} remove={remove} />
      ) : (
        <p id="copains" className="m-0 rounded-card border border-dashed border-line-2 bg-cream p-5 text-ink-2">
          {`${dog.name} n'a pas encore de copain ici. Invite le maître d'un chien du parc : il reçoit un lien, crée le profil de son chien, et vous voilà dans la liste l'un de l'autre.`}
        </p>
      )}
      <Panel id="inviter" title="Inviter un copain">
        <p className="m-0 text-[14.5px] text-ink-2">Tu crées un lien, tu l&apos;envoies sur WhatsApp. Ton copain voit le prénom, la race et le jour d&apos;anniversaire de {dog.name}, rien d&apos;autre.</p>
        <InviteFriendForm action={inviteFriendAction.bind(null, dog.id)} />
        {fresh ? <ShareLinks text={friendInviteText(dog.name, url(fresh.token))} subject={`${dog.name} t'ajoute à ses copains`} url={url(fresh.token)} /> : null}
      </Panel>
      <CopainsSide dogId={dog.id} dogName={dog.name} next={nextFriend} nextSlug={nextSlug} />
    </>
  )
}
