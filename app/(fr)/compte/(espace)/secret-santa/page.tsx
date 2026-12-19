import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { Panel } from '@/components/compte/espace/Panel'
import { btnPrimary, linkInline } from '@/components/compte/espace/ui'
import { CreateGroupForm } from '@/components/compte/santa/SantaForms'
import { getSessionUser } from '@/lib/server/auth'
import { listDogs } from '@/lib/server/dogs'
import { todayIso } from '@/lib/server/dog-form'
import { listMyGroups } from '@/lib/server/santa'
import { createGroupAction } from '@/app/(fr)/compte/santa-actions'

export const metadata: Metadata = { title: 'Secret santa des chiens', robots: { index: false } }

// @cdc V3 lot 5 — liste des groupes de secret santa du compte et création d'un groupe.
export default async function SecretSantaListPage() {
  const user = await getSessionUser()
  if (!user) redirect('/compte/connexion?retour=/compte/secret-santa')
  const [groups, dogs] = await Promise.all([listMyGroups(user.id), listDogs(user.id)])
  return (
    <>
      <PageHeading
        title="Secret santa des chiens"
        lead={<p>Chaque chien offre un cadeau à un autre chien du groupe. Il faut 3 chiens au moins ; le tirage reste secret jusqu&apos;à la remise.</p>}
      />
      {groups.length ? (
        <Panel id="groupes" title="Tes groupes">
          <ul role="list" className="m-0 flex list-none flex-col divide-y divide-line p-0">
            {groups.map((g) => (
              <li key={g.id}>
                <Link href={`/compte/secret-santa/${g.id}`} className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-3 text-ink no-underline hover:underline">
                  <b>{g.name}</b>
                  <span className="text-sm text-ink-2">{`${g.count} chien${g.count > 1 ? 's' : ''} · ${g.budget} € · ${g.drawnAt ? 'tirage fait' : 'avant le tirage'}`}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
      <Panel id="creer" title="Créer un groupe">
        {dogs.length ? (
          <CreateGroupForm action={createGroupAction} dogs={dogs.map((d) => ({ id: d.id, name: d.name }))} today={todayIso()} />
        ) : (
          <div className="flex flex-col items-start gap-3">
            <p className="m-0 text-ink-2">Ajoute d&apos;abord ton chien : c&apos;est lui qui tire au sort.</p>
            <Link href="/compte/chien/nouveau" className={btnPrimary}>
              Ajouter mon chien
            </Link>
          </div>
        )}
      </Panel>
      <p className="m-0 text-sm text-ink-2">
        Des idées de cadeaux selon le budget : <Link href="/outils/secret-santa-chien#idees" className={linkInline}>le guide du secret santa</Link>.
      </p>
    </>
  )
}
