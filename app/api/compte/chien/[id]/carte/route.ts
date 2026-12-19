import { dogStoryData, dogStoryResponse } from '@/lib/og/dog-story'
import { getSessionUser } from '@/lib/server/auth'

export const dynamic = 'force-dynamic'

// @cdc V3 lot 5 — image de la carte d'identité du chien, réservée à son maître.
// ?poids=0 et ?note=0 masquent ces chiffres ; ?dl=1 propose le téléchargement.
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response(null, { status: 404 })
  const user = await getSessionUser()
  if (!user) return new Response(null, { status: 401 })
  const q = new URL(request.url).searchParams
  const data = await dogStoryData(user.id, id, { weight: q.get('poids') !== '0', score: q.get('note') !== '0' })
  if (!data) return new Response(null, { status: 404 })
  const file = q.get('dl') === '1' ? `carte-${data.name.normalize('NFD').replace(/[^A-Za-z0-9]+/g, '-').toLowerCase()}.png` : null
  return dogStoryResponse(data, file)
}
