import { guideById } from '@/data/guides-du-mois'
import { guidePdf } from '@/lib/og/guide-pdf'
import { getSessionUser } from '@/lib/server/auth'
import { getDog, listDogs } from '@/lib/server/dogs'

export const dynamic = 'force-dynamic'

// @cdc V3 lot 5 — PDF du guide du mois, réservé aux comptes (la bibliothèque n'est ouverte qu'aux
// membres). ?chien=<id> : sa page à la fin (chien du compte seulement) ; ?page=recette : la recette seule.
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const guide = guideById(id)
  if (!guide) return new Response(null, { status: 404 })
  const user = await getSessionUser()
  if (!user) return Response.redirect(new URL(`/compte/connexion?retour=/compte/bibliotheque`, request.url), 303)
  const q = new URL(request.url).searchParams
  const wanted = q.get('chien')
  const dog = wanted && /^[0-9a-f-]{36}$/i.test(wanted) ? await getDog(user.id, wanted) : ((await listDogs(user.id))[0] ?? null)
  const pdf = await guidePdf(guide, user.id, dog, q.get('page') === 'recette' ? 'recette' : 'tout')
  const name = q.get('page') === 'recette' ? `recette-${guide.id}.pdf` : `${guide.id}.pdf`
  return new Response(pdf, {
    headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `inline; filename="${name}"`, 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' },
  })
}
