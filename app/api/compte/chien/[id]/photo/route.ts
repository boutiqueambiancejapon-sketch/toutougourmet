import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/server/auth'
import { readPhoto, savePhoto, PHOTO_MAX_BYTES } from '@/lib/server/dog-photo'

// @cdc compte V3 — photo du chien : GET la sert à son maître seulement (cache privé), POST la
// remplace (fichier « photo » d'un formulaire, réduit côté serveur).

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser()
  if (!user) return new NextResponse(null, { status: 401 })
  const { id } = await params
  const image = await readPhoto(user.id, id).catch(() => null)
  if (!image) return new NextResponse(null, { status: 404 })
  return new NextResponse(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'private, max-age=31536000, immutable' },
  })
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ ok: false }, { status: 401 })
  const { id } = await params
  const form = await req.formData().catch(() => null)
  const file = form?.get('photo')
  if (!(file instanceof File) || file.size > PHOTO_MAX_BYTES) return NextResponse.json({ ok: false, error: 'Image trop lourde ou absente.' }, { status: 400 })
  const ok = await savePhoto(user.id, id, Buffer.from(await file.arrayBuffer()))
  return NextResponse.json({ ok }, { status: ok ? 200 : 400 })
}
