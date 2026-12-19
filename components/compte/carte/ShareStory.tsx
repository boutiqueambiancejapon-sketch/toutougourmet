'use client'

import { useState, useSyncExternalStore } from 'react'
import { btnOutline } from '@/components/compte/espace/ui'

// @cdc V3 lot 5 — partage de la carte d'identité par la feuille de partage du téléphone (image en
// pièce jointe). Bouton masqué si le navigateur ne sait pas partager un fichier.
const noop = () => () => {}
function canShareFiles(): boolean {
  if (typeof navigator === 'undefined' || !navigator.canShare) return false
  return navigator.canShare({ files: [new File([''], 'carte.png', { type: 'image/png' })] })
}

export function ShareStory({ src, dogName }: { src: string; dogName: string }) {
  const can = useSyncExternalStore(noop, canShareFiles, () => false)
  const [busy, setBusy] = useState(false)
  if (!can) return null
  async function share() {
    setBusy(true)
    try {
      const blob = await (await fetch(src, { cache: 'no-store' })).blob()
      const file = new File([blob], `carte-${dogName.toLowerCase()}.png`, { type: 'image/png' })
      await navigator.share({ files: [file], title: `Carte d'identité de ${dogName}`, text: `${dogName} sur toutou-gourmet.com` })
    } catch {
      // Partage annulé : rien à faire.
    } finally {
      setBusy(false)
    }
  }
  return (
    <button type="button" onClick={share} disabled={busy} className={btnOutline}>
      {busy ? 'Préparation…' : 'Partager'}
    </button>
  )
}
