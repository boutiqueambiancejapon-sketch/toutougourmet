'use client'

import { useState, useTransition } from 'react'
import type { ReactNode } from 'react'

// @cdc V3 lot 5 — tirage par le chien (maquette index.html#santa) : le maître touche la patte et
// découvre le chien à gâter, puis sa liste d'envies. Le résultat vient du serveur (déjà tiré) ;
// la patte le dévoile seulement. Animation courte, coupée si l'utilisateur réduit les animations.

interface SantaPawProps {
  turn: string
  target: string
  wishes: ReactNode
  revealed: boolean
  onReveal?: () => Promise<void>
}

export function PawShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <ellipse cx="32" cy="42" rx="14" ry="11" />
      <ellipse cx="16" cy="26" rx="6" ry="8" />
      <ellipse cx="27" cy="17" rx="6" ry="8" />
      <ellipse cx="38" cy="17" rx="6" ry="8" />
      <ellipse cx="49" cy="26" rx="6" ry="8" />
    </svg>
  )
}

export function SantaPaw({ turn, target, wishes, revealed, onReveal }: SantaPawProps) {
  const [open, setOpen] = useState(revealed)
  const [, start] = useTransition()
  const reveal = () => {
    setOpen(true)
    if (!revealed && onReveal) start(() => onReveal())
  }
  return (
    <div className="flex flex-col items-center gap-2 rounded-hero bg-ink p-6 text-center text-cream">
      <p className="m-0 text-cream/80">{turn}</p>
      <button
        type="button"
        onClick={reveal}
        aria-expanded={open}
        aria-label="Toucher la patte pour découvrir le chien tiré"
        className="my-2 grid size-[120px] cursor-pointer place-items-center rounded-full border-0 bg-orange fill-ink motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-rotate-6 motion-safe:hover:scale-105"
      >
        <PawShape className="size-16" />
      </button>
      <p className="m-0 text-sm text-cream/80">{open ? 'Tirage gardé secret' : 'Touche la patte'}</p>
      <p className="m-0 min-h-[34px] font-display text-[26px] font-black" aria-live="polite">
        {open ? target : ''}
      </p>
      {open ? <div className="w-full rounded-box bg-ink-2 p-3.5 text-left text-sm motion-safe:animate-[fadeInUp_.4s_ease-out]">{wishes}</div> : null}
    </div>
  )
}
