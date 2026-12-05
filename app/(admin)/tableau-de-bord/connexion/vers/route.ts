import { cookies } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'
import { ROOT, SESSION_COOKIE } from '@/lib/dashboard/login/policy'
import { readSession } from '@/lib/server/dashboard-login/sessions'
import { ssoTarget, ssoUrl } from '@/lib/server/dashboard-login/sso'

// @cdc tableau de bord — départ de la connexion unique (lib/server/dashboard-login/sso.ts). Route publique pour le
// proxy : elle vérifie la session elle-même. Venant d'un autre site, le cookie SameSite=Strict n'est pas envoyé à la
// première requête : une page qui se recharge une fois (b=1) le récupère ; toujours rien, passage par /tableau-de-bord/vers
// (protégé), qui renvoie à la connexion puis revient ici.

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const HEADERS = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' }
const html = (to: string) =>
  new NextResponse(`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${to}"><title>Connexion</title><body style="font:16px system-ui;margin:15vh auto;max-width:480px;padding:0 20px"><p><a href="${to}">Continuer</a></p></body></html>`, {
    status: 200,
    headers: { ...HEADERS, 'Content-Type': 'text/html; charset=utf-8' },
  })

export async function GET(request: NextRequest) {
  const target = ssoTarget(request.nextUrl.searchParams.get('site'))
  if (!target) return html(ROOT)
  const session = await readSession((await cookies()).get(SESSION_COOKIE)?.value).catch(() => null)
  if (session?.stage === 'full') {
    const url = ssoUrl(target)
    return url ? NextResponse.redirect(url, { status: 303, headers: HEADERS }) : html(ROOT)
  }
  const bounced = request.nextUrl.searchParams.get('b') === '1'
  return html(bounced ? `${ROOT}/vers?site=${target.key}` : `${ROOT}/connexion/vers?site=${target.key}&b=1`)
}
