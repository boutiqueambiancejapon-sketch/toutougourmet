import { NextResponse, type NextRequest } from 'next/server'
import { isDisposableEmail } from '@/lib/server/disposable-email'
import { getPool } from '@/lib/server/db'
import { sendTransactionalEmail } from '@/lib/server/mailer'
import { clientIp, overLimit } from '@/lib/server/rate-window'
import { confirmationAlerteEmail } from '@/lib/server/alertes-prix/emails'
import { creerAlerte, EMAIL_RE, type Cible } from '@/lib/server/alertes-prix/store'

// @cdc V3 lot 2 — demande d'alerte prix (fiche ou promos), sans compte. L'alerte reste en attente jusqu'au clic dans l'e-mail
// de confirmation. Limite de débit par adresse IP ; réponse identique que l'adresse soit connue ou non.

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'private, no-store' }
const LIMITS = [
  { windowMs: 60_000, max: 3 },
  { windowMs: 24 * 60 * 60_000, max: 20 },
] as const
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const non = (message: string, status = 400) => NextResponse.json({ ok: false, message }, { status, headers: NO_STORE })

export async function POST(request: NextRequest): Promise<NextResponse> {
  const b = (await request.json().catch(() => null)) as { email?: unknown; cible?: unknown; foodAnalysisId?: unknown; seuilKg?: unknown; source?: unknown } | null
  const email = typeof b?.email === 'string' ? b.email.trim() : ''
  const cible: Cible = b?.cible === 'promos' ? 'promos' : 'fiche'
  const food = typeof b?.foodAnalysisId === 'string' && UUID.test(b.foodAnalysisId) ? b.foodAnalysisId : null
  const seuil = typeof b?.seuilKg === 'number' && b.seuilKg > 0.2 && b.seuilKg < 200 ? Math.round(b.seuilKg * 100) / 100 : null
  if (!EMAIL_RE.test(email) || email.length > 254) return non('Cette adresse e-mail ne semble pas valide.')
  if (isDisposableEmail(email)) return non('Les adresses jetables ne sont pas acceptées.')
  if (cible === 'fiche' && (!food || !seuil)) return non('Il manque le produit ou le prix à surveiller.')
  if (overLimit(`alerte-prix:${clientIp(request.headers)}`, LIMITS)) return non('Trop de demandes : réessaie dans une minute.', 429)
  if (!getPool()) return non('Service indisponible pour le moment.', 503)
  try {
    const source = typeof b?.source === 'string' ? b.source.slice(0, 80) : null
    const token = await creerAlerte({ email, cible, foodAnalysisId: cible === 'fiche' ? food : null, seuilKg: cible === 'fiche' ? seuil : null, source })
    if (!token) return non('Service indisponible pour le moment.', 503)
    // Nom lu en base, jamais pris dans la requête : personne ne peut glisser son texte dans l'e-mail.
    const produit = cible === 'fiche' ? ((await getPool()?.query<{ n: string }>("SELECT concat_ws(' ', brand, product) AS n FROM app.food_analysis WHERE id = $1", [food]))?.rows[0]?.n ?? null) : null
    await sendTransactionalEmail(confirmationAlerteEmail(email, token, cible === 'fiche' ? produit : null, seuil))
    return NextResponse.json({ ok: true }, { headers: NO_STORE })
  } catch (err) {
    console.error('[alerte-prix]', err instanceof Error ? err.message : err)
    return non('Service indisponible pour le moment.', 503)
  }
}
