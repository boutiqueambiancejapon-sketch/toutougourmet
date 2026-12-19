import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JoinFriendForm } from '@/components/compte/copains/CopainsForms'
import { btnOutlineBlock, btnPrimaryBlock } from '@/components/compte/espace/ui'
import { PawShape } from '@/components/compte/santa/SantaPaw'
import { getSessionUser } from '@/lib/server/auth'
import { listDogs } from '@/lib/server/dogs'
import { friendInviteByToken } from '@/lib/server/friends'
import { joinFriendAction } from '@/app/(fr)/compte/copains-actions'

export const metadata: Metadata = { title: { absolute: 'Invitation entre copains — Toutou Gourmet' } }
export const dynamic = 'force-dynamic'

// @cdc V3 lot 5 — lien d'invitation des copains, reçu par WhatsApp. L'invité crée son compte gratuit
// (ou se connecte), choisit son chien ou crée son profil avec son prénom. Noindex, sans cache ni mesure
// (groupe (garde), proxy.ts).
export default async function CopainInvitePage({ params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params
  const invite = await friendInviteByToken(jeton)
  if (!invite) notFound()
  const user = await getSessionUser()
  const retour = encodeURIComponent(`/copains/${jeton}`)
  const used = Boolean(invite.link.friendDogId)
  const self = user?.id === invite.ownerId
  const dogs = user && !self ? (await listDogs(user.id)).map((d) => ({ id: d.id, name: d.name })) : []

  return (
    <main className="mx-auto flex max-w-md flex-col gap-5 px-4 py-8">
      <Link href="/" className="self-start text-sm font-semibold text-orange-ink no-underline">
        Toutou Gourmet
      </Link>
      <div className="flex flex-col items-center gap-3 rounded-hero bg-ink p-6 text-center text-cream">
        <span className="grid size-20 place-items-center rounded-full bg-orange fill-ink">
          <PawShape className="size-11" />
        </span>
        <p className="m-0 text-sm text-cream/80">{`De la part de ${invite.owner}`}</p>
        <h1 className="m-0 font-display text-[28px] font-black leading-tight">{`${invite.dogName} t'ajoute à ses copains`}</h1>
      </div>
      <p className="m-0 text-base leading-relaxed text-ink-2">
        Sur Toutou Gourmet, chaque chien a son carnet : ration, rappels, scanner des paquets. Entre copains, vous voyez vos anniversaires et vous montez un secret santa en deux minutes. Le compte est gratuit.
      </p>
      {used ? (
        <p className="m-0 rounded-card border border-line bg-paper p-4 text-ink-2">Ce lien a déjà servi. Demande-en un autre à {invite.owner}.</p>
      ) : self ? (
        <p className="m-0 rounded-card border border-line bg-paper p-4 text-ink-2">Ce lien vient de ton compte : envoie-le à un copain sur WhatsApp.</p>
      ) : user ? (
        <div className="rounded-card border border-line bg-paper p-4">
          <JoinFriendForm action={joinFriendAction.bind(null, jeton)} dogs={dogs} />
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <Link href={`/compte/inscription?retour=${retour}`} className={btnPrimaryBlock}>
            Créer mon compte gratuit
          </Link>
          <Link href={`/compte/connexion?retour=${retour}`} className={btnOutlineBlock}>
            J&apos;ai déjà un compte
          </Link>
          <p className="m-0 text-center text-sm text-ink-3">{`${invite.dogName} verra le prénom, la race et le jour d'anniversaire de ton chien.`}</p>
        </div>
      )}
    </main>
  )
}
