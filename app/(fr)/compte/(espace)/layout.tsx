import { AccountShell } from '@/components/compte/espace/AccountShell'
import { EmailConfirmBanner } from '@/components/compte/espace/EmailConfirmBanner'
import { getSessionUser } from '@/lib/server/auth'
import { getMembership } from '@/lib/server/membership'
import { listDogs } from '@/lib/server/dogs'
import { listSharedDogs } from '@/lib/server/dog-access'
import { breedName } from '@/lib/dog-profile'

// @cdc compte — gabarit des pages connectées de /compte (groupe sans effet sur les adresses).
// Sans session, chaque page renvoie elle-même vers la connexion avec son ?retour= : le gabarit
// se contente alors de rendre la page.
export default async function AccountSpaceLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser()
  if (!user) return children
  const [membership, dogs, shared] = await Promise.all([getMembership(user.id), listDogs(user.id), listSharedDogs(user.id)])
  return (
    <AccountShell
      name={user.name}
      email={user.email}
      premium={membership?.plan === 'premium'}
      dogs={[
        ...dogs.map((d) => ({ id: d.id, name: d.name, breed: breedName(d.breedSlug) })),
        ...shared.map(({ dog: d }) => ({ id: d.id, name: d.name, breed: breedName(d.breedSlug), shared: true })),
      ]}
    >
      {user.emailVerified ? null : <EmailConfirmBanner email={user.email} />}
      {children}
    </AccountShell>
  )
}
