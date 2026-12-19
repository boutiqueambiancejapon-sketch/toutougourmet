import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { Panel } from '@/components/compte/espace/Panel'
import { btnPrimary } from '@/components/compte/espace/ui'
import { FormNotice } from '@/components/compte/fields'
import { AddressesCard } from '@/components/compte/famille/AddressesCard'
import { InviteForm } from '@/components/compte/famille/InviteForm'
import { MastersCard } from '@/components/compte/famille/MastersCard'
import { PlaceForm } from '@/components/compte/famille/PlaceForm'
import { ShareLinks } from '@/components/compte/famille/ShareLinks'
import { StayForm } from '@/components/compte/famille/StayForm'
import { WalkDraw } from '@/components/compte/famille/WalkDraw'
import { WalkRanking } from '@/components/compte/famille/WalkRanking'
import { WeekCard } from '@/components/compte/famille/WeekCard'
import { WhoHasWhich } from '@/components/compte/famille/WhoHasWhich'
import { dayNum, inviteText, ROLE } from '@/lib/compte/famille'
import { getSessionUser } from '@/lib/server/auth'
import { dogAccess } from '@/lib/server/dog-access'
import { todayIso } from '@/lib/server/dog-form'
import { famillePageData, inviteUrl } from '@/lib/server/famille-page'
import { inviteAction, placeAction, revokeAction, stayAction } from '@/app/(fr)/compte/famille-actions'

export const metadata: Metadata = { title: 'Famille et maîtres', robots: { index: false } }

// @cdc V3 lot 3 — famille et maîtres (maquette toutou-v3/compte.html#famille) : chez qui est le chien
// cette semaine, maîtres avec rôle et droits, invitation par lien (WhatsApp, e-mail) sans mot de
// passe, dog sitter limité à ses dates, adresses entre maîtres, tirage du soir, promenades du mois.
export default async function FamillePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}/famille`)
  const access = await dogAccess(user.id, id)
  if (!access) notFound()
  const { dog } = access
  const today = todayIso()
  const [d, query] = await Promise.all([famillePageData(access, user.id, today), searchParams])
  const fresh = typeof query.lien === 'string' ? d.members.find((m) => m.id === query.lien && m.token) : undefined
  const links = d.manager ? d.members.filter((m) => m.token && m.role !== 'proprietaire') : []
  const count = Math.max(1, d.members.length)
  const sitterLine = d.sitters.map((s) => `garde de ${s.name} du ${dayNum(s.startsOn as string)} au ${dayNum(s.endsOn as string)}`).join(', ')

  return (
    <>
      <PageHeading
        title={`Famille de ${dog.name}`}
        back={{ href: `/compte/chien/${dog.id}/carnet`, label: `Carnet de ${dog.name}` }}
        lead={<p>{`${count} personne${count > 1 ? 's' : ''} ${count > 1 ? "s'occupent" : "s'occupe"} de ${dog.name}${d.places3 > 1 ? `, à ${d.places3} adresses` : ''}`}</p>}
        action={d.manager ? <a href="#inviter" className={btnPrimary}>Ajouter un maître</a> : null}
      />
      {query.semaine ? <FormNotice tone="info">Semaine enregistrée.</FormNotice> : null}
      {query.adresse ? <FormNotice tone="info">Adresse enregistrée.</FormNotice> : null}
      <WeekCard
        dogName={dog.name}
        days={d.week}
        summary={`Les jours en pointillé, ${dog.name} reste chez ${d.ownerName}.${sitterLine ? ` Prévu : ${sitterLine}.` : ''}`}
      >
        {d.manager ? <StayForm action={stayAction.bind(null, dog.id)} dogName={dog.name} people={d.people} today={today} /> : null}
      </WeekCard>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <MastersCard
          dogName={dog.name}
          masters={d.members.length ? d.members.map((m) => ({ ...m, linked: m.role === 'proprietaire' || Boolean(m.userId) })) : [{ id: 'owner', name: d.ownerName, role: 'proprietaire', startsOn: null, endsOn: null, place: null, linked: true }]}
          showPlaces={d.showPlaces}
          revoke={
            d.manager
              ? (memberId) => (
                  <form action={revokeAction.bind(null, dog.id, memberId)}>
                    <button type="submit" className="min-h-10 whitespace-nowrap px-1 text-[13px] font-semibold text-ink-3 underline underline-offset-2">
                      Retirer
                    </button>
                  </form>
                )
              : null
          }
        />
        <div className="grid gap-4">
          {d.matrix ? <WhoHasWhich dogs={d.matrix.dogs} rows={d.matrix.rows} /> : null}
          {d.showPlaces ? (
            <AddressesCard
              dogName={dog.name}
              places={d.places}
              form={<PlaceForm action={placeAction.bind(null, dog.id)} place={d.mine?.place ?? null} note={d.mine?.placeNote ?? null} />}
            />
          ) : null}
        </div>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Panel id="tirage" title={`Qui sort ${dog.name} ce soir ?`} compact>
          <WalkDraw dogName={dog.name} names={d.drawNames} />
        </Panel>
        <WalkRanking stats={d.walks} dogName={dog.name} carnetHref={`/compte/chien/${dog.id}/carnet`} />
      </div>
      {d.manager ? (
        <Panel id="inviter" title="Inviter quelqu'un" compact>
          {fresh?.token && fresh.role !== 'proprietaire' ? (
            <div className="flex flex-col gap-2 rounded-box bg-green-bg p-3.5">
              <p className="m-0 text-[15px] text-green-ink">
                <b className="text-ink">{`Lien prêt pour ${fresh.name}.`}</b> {`Il ouvre le carnet de ${dog.name} sans mot de passe${fresh.role === 'dogsitter' ? ', seulement pendant la garde' : ''}.`}
              </p>
              <ShareLinks text={inviteText(dog.name, fresh.role, inviteUrl(fresh.token))} subject={`Le carnet de ${dog.name}`} url={inviteUrl(fresh.token)} />
            </div>
          ) : null}
          <InviteForm action={inviteAction.bind(null, dog.id)} today={today} />
          {links.length ? (
            <details>
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-[15px] font-semibold text-orange-ink underline underline-offset-2 [&::-webkit-details-marker]:hidden">
                {`Renvoyer un lien (${links.length})`}
              </summary>
              <ul className="m-0 mt-2 flex list-none flex-col gap-3 p-0">
                {links.map((m) => (
                  <li key={m.id} className="flex flex-col gap-1.5">
                    <b className="text-base text-ink">{`${m.name} · ${ROLE[m.role].label}`}</b>
                    <ShareLinks text={inviteText(dog.name, m.role as Exclude<typeof m.role, 'proprietaire'>, inviteUrl(m.token as string))} subject={`Le carnet de ${dog.name}`} url={inviteUrl(m.token as string)} />
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </Panel>
      ) : null}
    </>
  )
}
