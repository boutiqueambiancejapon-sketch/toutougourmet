import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/server/auth'
import { listDogs } from '@/lib/server/dogs'

export const metadata: Metadata = { title: 'Outils du chien', robots: { index: false } }

// @cdc e-mails — lien des e-mails « outils » (lib/emails/account-tools.ts) : l'e-mail ne connaît pas
// l'identifiant du chien, cette page renvoie vers l'outil du premier chien du compte. Sans session :
// connexion, puis retour ici. Sans chien : ajout du chien.

const TARGET: Record<string, (dogId: string) => string> = {
  rappels: (id) => `/compte/chien/${id}/rappels`,
  poids: (id) => `/compte/chien/${id}#poids`,
  anniversaire: (id) => `/compte/chien/${id}/anniversaire`,
  carnet: (id) => `/compte/chien/${id}/carnet`,
}

export default async function ToolRedirectPage({ params }: { params: Promise<{ outil: string }> }) {
  const { outil } = await params
  const target = TARGET[outil]
  if (!target) notFound()
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=${encodeURIComponent(`/compte/outil/${outil}`)}`)
  const [first] = await listDogs(user.id)
  redirect(first ? target(first.id) : '/compte/chien/nouveau')
}
