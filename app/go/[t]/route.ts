import { NextResponse, type NextRequest } from 'next/server'
import { fromGo } from '@/lib/go'
import { versAmazonBelgique } from '@/lib/amazon-be'
import { countryOf } from '@/lib/server/geo'

// @cdc affiliation — /go/<jeton> : seul passage vers les marchands (lib/go.ts). Filtre avant le vrai lien :
// robot déclaré, navigateur sans langue ou sans tête, préchargement, rafale de clics d'une même adresse (plus de 8 en
// 10 minutes, ou plus de 3 vers le même lien) : la personne reste chez nous, le marchand ne reçoit rien. Les refus
// (403, 429) restent dans les journaux du serveur pour la surveillance quotidienne (scripts/go-veille.ts).
// 05/12/2026 : filtre des sites voyage (lib/go-guard.ts du moteur Neko, 29/11) ajouté. ~340 clics de robots en 4 jours
// passaient encore vers Amazon (ordinateurs au Brésil, aux États-Unis, en Chine), presque tous arrivés sans page d'origine.
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

/** Visiteur en Belgique : Amazon France → Amazon Belgique avec le tag belge (sinon lien inchangé). */
const cible = (to: string, ip: string): string => (countryOf(ip) === 'BE' ? versAmazonBelgique(to, process.env.AMAZON_TAG_BE) : null) ?? to

const BOT = /bot|crawl|spider|slurp|curl|wget|python|httpclient|okhttp|go-http|java\/|headless|phantom|puppeteer|playwright|selenium|preview|facebookexternalhit|scrapy|axios|node-fetch|libwww|semrush|ahrefs|mj12|petal|bytespider|gptbot|claude|perplexity|ccbot/i
const WINDOW = 10 * 60_000
const hits = new Map<string, number[]>()
// Agents IA qui agissent pour une vraie personne (propriétaire, 07/12/2026 : Muse de Meta bloqué en 403 sur « Voir l'offre ») :
// ils passent vers le partenaire (limite de rafale conservée) ; seuls les robots d'exploration restent refusés.
const PERSON_AGENT = /ChatGPT-User|Claude-User|Perplexity-User|MistralAI-User|Gemini-User|Google-Agent|meta-externalfetcher|meta-externalagent|DuckAssistBot|OAI-Operator/i
const NO = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
const html = (body: string, status: number) =>
  new NextResponse(`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Lien partenaire</title><body style="font:16px system-ui;max-width:520px;margin:15vh auto;padding:0 20px">${body}</body></html>`,
    { status, headers: { ...NO, 'Content-Type': 'text/html; charset=utf-8' } })

function refuse(status: 403 | 429) {
  return html('<h1 style="font-size:20px">Lien momentanément indisponible</h1><p>Trop de clics en peu de temps depuis cette connexion. Réessaie dans quelques minutes, ou <a href="/">reviens au site</a>.</p>', status)
}

// Lien ouvert hors de nos pages (adresse copiée, autre site) : un humain clique et repart de chez nous, un robot qui suit
// les redirections s'arrête là.
function confirm(t: string) {
  return html(`<h1 style="font-size:20px">Tu quittes le site</h1><p>Ce lien mène chez notre partenaire.</p><p><a href="/go/${t}" rel="nofollow" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#111;color:#fff;text-decoration:none;white-space:nowrap">Continuer vers le partenaire</a></p><p><a href="/">Revenir au site</a></p>`, 403)
}

const bare = (x: string) => x.replace(/^www\./, '').replace(/:\d+$/, '').toLowerCase()

export async function GET(req: NextRequest, ctx: { params: Promise<{ t: string }> }) {
  const { t } = await ctx.params
  const to = fromGo(t)
  if (!to) return new NextResponse('Lien inconnu', { status: 404, headers: NO })
  const h = req.headers
  if (/prefetch/i.test(h.get('sec-purpose') ?? h.get('purpose') ?? '') || h.get('next-router-prefetch')) return new NextResponse(null, { status: 204, headers: NO })
  const ua = h.get('user-agent') ?? ''
  if (PERSON_AGENT.test(ua)) {
    const ip = (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || h.get('x-real-ip') || 'inconnu', now = Date.now()
    const mine = (hits.get(ip) ?? []).filter((x) => now - x < WINDOW)
    if (mine.length >= 8) return refuse(429)
    hits.set(ip, [...mine, now])
    return NextResponse.redirect(cible(to, ip), { status: 302, headers: NO })
  }
  if (!ua || BOT.test(ua) || !h.get('accept-language')) return refuse(403)
  // Tous les navigateurs actuels envoient Sec-Fetch-Mode ; Chrome d'avant 2022 = robot.
  if (!h.get('sec-fetch-mode')) return refuse(403)
  const chrome = /Chrome\/(\d+)/.exec(ua)?.[1]
  if (chrome && Number(chrome) < 100) return refuse(403)
  // Origine du clic : depuis nos pages (same-origin), le Referer, s'il est présent, doit être notre site (nos boutons
  // partenaires portent souvent rel="noreferrer", d'où un Referer absent). Sinon : page « Continuer vers le partenaire ».
  const site = h.get('sec-fetch-site') ?? ''
  let refHost = ''
  try { refHost = bare(new URL(h.get('referer') ?? '').host) } catch { refHost = '' }
  const host = bare(h.get('x-forwarded-host') ?? h.get('host') ?? '')
  if (site === 'same-origin' || site === 'same-site') { if (refHost && refHost !== host) return refuse(403) }
  else return confirm(t)
  const ip = (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || h.get('x-real-ip') || 'inconnu'
  const now = Date.now()
  const mine = (hits.get(ip) ?? []).filter((x) => now - x < WINDOW)
  const same = (hits.get(`${ip}|${t}`) ?? []).filter((x) => now - x < WINDOW)
  if (mine.length >= 8 || same.length >= 3) return refuse(429)
  hits.set(ip, [...mine, now]); hits.set(`${ip}|${t}`, [...same, now])
  if (hits.size > 20_000) for (const [k, v] of hits) if (now - (v[v.length - 1] ?? 0) > WINDOW) hits.delete(k)
  return NextResponse.redirect(cible(to, ip), { status: 302, headers: NO })
}
