import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { GuideShelf } from '@/components/compte/bibliotheque/GuideShelf'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { MONTHLY_GUIDES } from '@/data/guides-du-mois'
import { getSessionUser } from '@/lib/server/auth'
import { listDogs } from '@/lib/server/dogs'

export const metadata: Metadata = { title: 'Bibliothèque', robots: { index: false } }

// @cdc V3 lot 5 — bibliothèque des membres (maquette toutou-v3/index.html#biblio) : un guide PDF par
// mois, écrit pour une race, avec sa recette et la page du chien du lecteur. Réservée aux comptes.
export default async function BibliothequePage() {
  const user = await getSessionUser()
  if (!user) redirect('/compte/connexion?retour=/compte/bibliotheque')
  const dogs = await listDogs(user.id)
  const first = dogs[0]
  const lead = first ? `Les guides du mois, avec la page de ${first.name} à la fin, et les recettes qui vont avec.` : 'Les guides du mois et leurs recettes. Ajoute ton chien : chaque guide se termine par sa page.'
  const guides = [...MONTHLY_GUIDES].sort((a, b) => b.month.localeCompare(a.month))
  const items = guides.map((g) => {
    const dog = dogs.find((d) => d.breedSlug === g.breedSlug) ?? first
    return { guide: g, dogId: dog?.id ?? null, forBreed: dogs.some((d) => d.breedSlug === g.breedSlug) }
  })
  return (
    <>
      <PageHeading title={first ? `Bibliothèque de ${first.name}` : 'Bibliothèque'} lead={<p>{lead}</p>} />
      <GuideShelf items={items} />
    </>
  )
}
