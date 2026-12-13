import { NextResponse, type NextRequest } from 'next/server'

// @cdc boutique — photos produits venues des marchands (Amazon, Franklin, Ultra Premium Direct, Maxi Zoo) servies depuis
// notre domaine : la politique de sécurité (img-src 'self') bloque les images d'autres sites. Liste fermée d'hôtes, pas de
// relais ouvert ; mise en cache 1 jour chez le visiteur et 7 jours au serveur de cache.

export const runtime = 'nodejs'
const HOTES = new Set(['m.media-amazon.com', 'images-na.ssl-images-amazon.com', 'cdn.shopify.com', 'medias.ultrapremiumdirect.com', 'images2.productserve.com', 'media.os.fressnapf.com'])
const MAX = 2_000_000

export async function GET(req: NextRequest) {
  let u: URL
  try { u = new URL(req.nextUrl.searchParams.get('u') ?? '') } catch { return new NextResponse(null, { status: 400 }) }
  if (u.protocol !== 'https:' || !HOTES.has(u.hostname)) return new NextResponse(null, { status: 403 })
  const r = await fetch(u, { cache: 'no-store', signal: AbortSignal.timeout(8000) }).catch(() => null)
  const type = r?.headers.get('content-type') ?? ''
  if (!r?.ok || !type.startsWith('image/')) return new NextResponse(null, { status: 404 })
  const corps = await r.arrayBuffer()
  if (corps.byteLength > MAX) return new NextResponse(null, { status: 413 })
  return new NextResponse(corps, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable', 'X-Robots-Tag': 'noindex' } })
}
