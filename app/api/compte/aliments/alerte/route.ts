import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/server/auth'
import { basculerAlerteCompte } from '@/lib/server/alertes-prix/compte'

// @cdc compte — interrupteur « Alerte prix » de « Mes aliments » (POST, même origine, membre connecté seulement).

export const dynamic = 'force-dynamic'

const headers = { 'Cache-Control': 'private, no-store' }
const STATUT = { ok: 200, inconnu: 404, 'sans-prix': 409, 'non-verifie': 403, indispo: 503 } as const

export async function POST(req: NextRequest): Promise<NextResponse> {
  const origin = req.headers.get('origin')
  if (!origin || new URL(origin).host !== req.headers.get('host')) return NextResponse.json({ ok: false }, { status: 403, headers })
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ ok: false }, { status: 401, headers })
  const body = (await req.json().catch(() => null)) as { slug?: unknown; on?: unknown } | null
  if (!body || typeof body.slug !== 'string' || !/^[a-z0-9-]{1,100}$/.test(body.slug) || typeof body.on !== 'boolean') {
    return NextResponse.json({ ok: false }, { status: 400, headers })
  }
  const r = await basculerAlerteCompte(user, body.slug, body.on)
  return NextResponse.json({ ok: r === 'ok', raison: r }, { status: STATUT[r], headers })
}
