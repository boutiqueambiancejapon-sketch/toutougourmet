import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { btnPrimary, linkInline } from '@/components/compte/espace/ui'
import { FormNotice } from '@/components/compte/fields'
import { CarnetView } from '@/components/compte/carnet/CarnetView'
import { canManage } from '@/lib/compte/famille'
import { getSessionUser } from '@/lib/server/auth'
import { carnetData, longDate, NOTED } from '@/lib/server/carnet-page'
import { dogAccess } from '@/lib/server/dog-access'
import { todayIso } from '@/lib/server/dog-form'
import { addLogAction, deleteLogAction, giveMealAction } from '@/app/(fr)/compte/carnet-actions'

export const metadata: Metadata = { title: 'Carnet partagé', robots: { index: false } }

// @cdc V3 lot 3 — carnet partagé (maquette toutou-v3/compte.html#carnet) : qui a donné quoi
// aujourd'hui, reste de la ration friandises comprises, « déjà donné », soins, membres du carnet.
// Ouvert au propriétaire et aux maîtres invités (page Famille), dog sitter pendant ses dates.
export default async function CarnetPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}/carnet`)
  const access = await dogAccess(user.id, id)
  if (!access) notFound()
  const { dog, role } = access
  const today = todayIso()
  const query = await searchParams
  const d = await carnetData(access, today, query.deja)
  const noted = typeof query.note === 'string' ? NOTED[query.note] : undefined

  return (
    <>
      <PageHeading
        title={`Carnet de ${dog.name}`}
        back={role === 'proprietaire' ? { href: `/compte/chien/${dog.id}`, label: dog.name } : undefined}
        lead={<p>{longDate(today)}</p>}
        action={<a href="#noter" className={btnPrimary}>Noter un repas</a>}
      />
      {noted && !d.already ? <FormNotice tone="info">{noted}</FormNotice> : null}
      <CarnetView
        d={d}
        dogId={dog.id}
        canEdit={role === 'proprietaire'}
        give={(slot, grams) => giveMealAction.bind(null, dog.id, slot, grams)}
        add={addLogAction.bind(null, dog.id)}
        remove={(entryId) =>
          d.entries.find((e) => e.id === entryId)?.userId === user.id ? (
            <form action={deleteLogAction.bind(null, dog.id, entryId)}>
              <button type="submit" className="min-h-10 whitespace-nowrap px-1 text-[13px] font-semibold text-ink-3 underline underline-offset-2">
                Retirer
              </button>
            </form>
          ) : null
        }
        membersFooter={
          <p className="m-0 text-[15px]">
            <Link href={`/compte/chien/${dog.id}/famille${canManage(role) ? '#inviter' : ''}`} className={linkInline}>
              {canManage(role) ? "Inviter quelqu'un" : 'Voir la famille'}
            </Link>
          </p>
        }
      />
    </>
  )
}
