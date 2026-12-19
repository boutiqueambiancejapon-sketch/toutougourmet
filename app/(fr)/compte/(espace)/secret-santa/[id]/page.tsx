import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { Panel } from '@/components/compte/espace/Panel'
import { btnDark } from '@/components/compte/espace/ui'
import { FormNotice } from '@/components/compte/fields'
import { ShareLinks } from '@/components/compte/famille/ShareLinks'
import { SantaDogs } from '@/components/compte/santa/SantaDogs'
import { InviteDogForm, WishesForm } from '@/components/compte/santa/SantaForms'
import { SantaPaw } from '@/components/compte/santa/SantaPaw'
import { WishList } from '@/components/compte/santa/WishList'
import { dayNum } from '@/lib/compte/famille'
import { santaInviteText, SANTA_MIN } from '@/lib/compte/santa'
import { SITE_URL } from '@/lib/i18n/config'
import { getSessionUser } from '@/lib/server/auth'
import { groupFor } from '@/lib/server/santa'
import { drawAction, inviteAction, removeAction, revealAction, wishesAction } from '@/app/(fr)/compte/santa-actions'

export const metadata: Metadata = { title: 'Groupe de secret santa', robots: { index: false } }

// @cdc V3 lot 5 — un groupe de secret santa (maquette toutou-v3/index.html#santa) : chiens du groupe à
// gauche, patte du tirage à droite ; ensuite liste d'envies, invitations WhatsApp et tirage.
export default async function SecretSantaGroupPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/secret-santa/${encodeURIComponent(id)}`)
  const view = await groupFor(user.id, id)
  if (!view) notFound()
  const query = await searchParams
  const { group, members, me, isOwner } = view
  const drawn = Boolean(group.drawnAt)
  const target = me?.targetId ? members.find((m) => m.id === me.targetId) : undefined
  const fresh = typeof query.lien === 'string' ? members.find((m) => m.id === query.lien && !m.userId) : undefined
  const pending = isOwner && !drawn ? members.filter((m) => !m.userId) : []
  const url = (token: string) => `${SITE_URL}/secret-santa/${token}`
  const head = `Groupe « ${group.name} » · budget ${group.budget} €${group.exchangeOn ? ` · remise le ${dayNum(group.exchangeOn)}` : ''}`

  return (
    <>
      <PageHeading title="Secret santa des chiens" back={{ href: '/compte/secret-santa', label: 'Tous les groupes' }} lead={<p>Chaque chien offre un cadeau à un autre chien du groupe. Budget fixé par l&apos;organisateur, tirage gardé secret jusqu&apos;à la remise.</p>} />
      {query.envies ? <FormNotice tone="info">Liste enregistrée.</FormNotice> : null}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <SantaDogs title={head} members={members} drawn={drawn} inviteHref={isOwner ? '#inviter' : undefined} remove={isOwner ? removeAction.bind(null, group.id) : undefined} />
        <div id="tirage" className="scroll-mt-24">
          {target && me ? (
            <SantaPaw turn={`C'est au tour de ${me.dogName} de tirer`} target={target.dogName} revealed={Boolean(me.revealedAt)} onReveal={revealAction.bind(null, group.id)} wishes={<WishList dogName={target.dogName} wishes={target.wishes} dark />} />
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-hero bg-ink p-6 text-center text-cream">
              <p className="m-0 text-cream/80">{drawn ? 'Le tirage est fait.' : `Le tirage s'ouvre à ${SANTA_MIN} chiens.`}</p>
              {isOwner && !drawn && members.length >= SANTA_MIN ? (
                <form action={drawAction.bind(null, group.id)}>
                  <button type="submit" className="inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-control border-0 bg-orange px-5 font-bold text-ink hover:underline">
                    Lancer le tirage
                  </button>
                </form>
              ) : null}
              <p className="m-0 text-sm text-cream/80">{isOwner ? "Une fois lancé, le groupe est fermé : plus d'invitation." : "L'organisateur lance le tirage quand tout le monde est là."}</p>
            </div>
          )}
        </div>
      </div>
      {me ? (
        <Panel id="envies" title={`Liste d'envies de ${me.dogName}`}>
          <WishesForm action={wishesAction.bind(null, group.id)} wishes={me.wishes} dogName={me.dogName} />
        </Panel>
      ) : null}
      {isOwner && !drawn ? (
        <Panel id="inviter" title="Inviter un chien">
          <InviteDogForm action={inviteAction.bind(null, group.id)} />
          {fresh ? <ShareLinks text={santaInviteText(me?.dogName ?? 'Un copain', group.name, group.budget, url(fresh.token))} subject={`Secret santa des chiens : ${group.name}`} url={url(fresh.token)} /> : null}
          {pending.filter((m) => m.id !== fresh?.id).map((m) => (
            <details key={m.id} className="rounded-box border border-line p-3">
              <summary className="cursor-pointer font-semibold text-ink">{`Lien de ${m.dogName} (${m.ownerName})`}</summary>
              <div className="pt-3">
                <ShareLinks text={santaInviteText(me?.dogName ?? 'Un copain', group.name, group.budget, url(m.token))} subject={`Secret santa des chiens : ${group.name}`} url={url(m.token)} />
              </div>
            </details>
          ))}
        </Panel>
      ) : null}
      {drawn && !target ? <Link href="/compte/secret-santa" className={btnDark}>Créer un autre groupe</Link> : null}
    </>
  )
}
