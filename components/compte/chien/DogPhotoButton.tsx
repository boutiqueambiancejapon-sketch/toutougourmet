'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

// @cdc compte V3 — bouton « Ajouter sa photo » de la carte du chien : l'image est réduite dans le
// navigateur (1 280 px au plus, JPEG) avant l'envoi, puis le serveur la recadre en 640 px WebP.

async function shrink(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file)
    const scale = Math.min(1, 1280 / Math.max(bmp.width, bmp.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bmp.width * scale)
    canvas.height = Math.round(bmp.height * scale)
    canvas.getContext('2d')?.drawImage(bmp, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/jpeg', 0.85))
    return blob ?? file
  } catch {
    return file
  }
}

export function DogPhotoButton({ dogId, hasPhoto, className }: { dogId: string; hasPhoto: boolean; className: string }) {
  const input = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle')

  async function send(file: File | undefined) {
    if (!file) return
    setState('busy')
    const body = new FormData()
    body.append('photo', await shrink(file), 'photo.jpg')
    const res = await fetch(`/api/compte/chien/${dogId}/photo`, { method: 'POST', body, cache: 'no-store' }).catch(() => null)
    if (res?.ok) {
      setState('idle')
      router.refresh()
    } else setState('error')
  }

  return (
    <>
      <input ref={input} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => send(e.target.files?.[0])} />
      <button type="button" disabled={state === 'busy'} onClick={() => input.current?.click()} className={className}>
        {state === 'busy' ? 'Envoi…' : hasPhoto ? 'Changer la photo' : 'Ajouter sa photo'}
      </button>
      {state === 'error' ? (
        <span role="alert" className="text-sm text-orange-ink">
          Photo non enregistrée, essaie une autre image.
        </span>
      ) : null}
    </>
  )
}
