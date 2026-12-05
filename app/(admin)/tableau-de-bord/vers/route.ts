import { NextResponse, type NextRequest } from 'next/server'
import { ROOT } from '@/lib/dashboard/login/policy'
import { dashboardSession } from '@/lib/dashboard/guard'
import { ssoTarget, ssoUrl } from '@/lib/server/dashboard-login/sso'

// @cdc tableau de bord — même départ que /tableau-de-bord/connexion/vers, mais protégé par le proxy : c'est l'adresse de
// retour après la connexion (safeNext refuse les chemins sous /connexion) et le lien du menu des sites, ici.

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const HEADERS = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' }

export async function GET(request: NextRequest) {
  const target = ssoTarget(request.nextUrl.searchParams.get('site'))
  const url = target && (await dashboardSession()) ? ssoUrl(target) : null
  return NextResponse.redirect(url ?? new URL(ROOT, `https://${request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? 'dashboard.toutou-gourmet.com'}`), { status: 303, headers: HEADERS })
}
