import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { btnOutlineBlock, btnPrimaryBlock } from '@/components/compte/espace/ui'
import { JoinForm } from '@/components/compte/santa/SantaForms'
import { PawShape } from '@/components/compte/santa/SantaPaw'
import { dayNum } from '@/lib/compte/famille'
import { getSessionUser } from '@/lib/server/auth'
import { listDogs } from '@/lib/server/dogs'
import { inviteByToken } from '@/lib/server/santa'
import { joinAction } from '@/app/(fr)/compte/santa-actions'

export const metadata: Metadata = { title: { absolute: 'Invitation au secret santa des chiens — Toutou Gourmet' } }
export const dynamic = 'force-dynamic'

// @cdc V3 lot 5 — lien d'invitation au secret santa, reçu par WhatsApp ou e-mail. Le copain voit le
// groupe, crée son compte gratuit (ou se connecte) puis inscrit son chien : si le chien n'a pas
// encore de profil, il est créé avec son prénom. Noindex, sans cache ni mesure (groupe (garde), proxy.ts).
export default async function SantaInvitePage({ params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params
  const invite = await inviteByToken(jeton)
  if (!invite) notFound()
  const { group, member, members } = invite
  const user = await getSessionUser()
  if (user && member.userId === user.id) redirect(`/compte/secret-santa/${group.id}`)
  const retour = encodeURIComponent(`/secret-santa/${jeton}`)
  const others = members.filter((m) => m.id !== member.id).map((m) => m.dogName)
  const dogs = user ? (await listDogs(user.id)).map((d) => ({ id: d.id, name: d.name })) : []
  const closed = Boolean(group.drawnAt) || (member.userId !== null && member.userId !== user?.id)

  return (
    <main className="mx-auto flex max-w-md flex-col gap-5 px-4 py-8">
      <Link href="/" className="self-start text-sm font-semibold text-orange-ink no-underline">
        Toutou Gourmet
      </Link>
      <div className="flex flex-col items-center gap-3 rounded-hero bg-ink p-6 text-center text-cream">
        <span className="grid size-20 place-items-center rounded-full bg-orange fill-ink">
          <PawShape className="size-11" />
        </span>
        <p className="m-0 text-sm text-cream/80">{`Bonjour ${member.ownerName}`}</p>
        <h1 className="m-0 font-display text-[28px] font-black leading-tight">{`${member.dogName} est invité au secret santa des chiens`}</h1>
        <p className="m-0 text-cream/80">{`Groupe « ${group.name} » · budget ${group.budget} €${group.exchangeOn ? ` · remise le ${dayNum(group.exchangeOn)}` : ''}`}</p>
      </div>
      <p className="m-0 text-base leading-relaxed text-ink-2">
        {others.length ? `Avec ${others.join(', ')}. ` : ''}Chaque chien tire au sort un copain du groupe et lui offre un cadeau. Tu écris la liste d&apos;envies de {member.dogName}, et tu découvres son copain à gâter le jour du tirage.
      </p>
      {closed ? (
        <p className="m-0 rounded-card border border-line bg-paper p-4 text-ink-2">Ce lien a déjà servi ou le tirage est fait. Demande un nouveau lien à l&apos;organisateur.</p>
      ) : user ? (
        <div className="rounded-card border border-line bg-paper p-4">
          <JoinForm action={joinAction.bind(null, jeton)} dogs={dogs} dogName={member.dogName} />
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <Link href={`/compte/inscription?retour=${retour}`} className={btnPrimaryBlock}>
            Créer mon compte gratuit
          </Link>
          <Link href={`/compte/connexion?retour=${retour}`} className={btnOutlineBlock}>
            J&apos;ai déjà un compte
          </Link>
          <p className="m-0 text-center text-sm text-ink-3">{`Le compte garde la liste d'envies et le tirage de ${member.dogName}.`}</p>
        </div>
      )}
    </main>
  )
}
