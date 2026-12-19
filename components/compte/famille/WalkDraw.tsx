'use client'

import { useEffect, useRef, useState } from 'react'
import { waHref } from '@/lib/compte/famille'

// @cdc V3 lot 3 — « Qui sort [chien] ce soir ? » : tirage au sort parmi les personnes cochées
// (à la maison ce soir). Les noms défilent une seconde, sauf si le visiteur réduit les animations.

export function WalkDraw({ dogName, names }: { dogName: string; names: string[] }) {
  const [home, setHome] = useState<string[]>(names)
  const [lit, setLit] = useState<string | null>(null)
  const [winner, setWinner] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => () => (timer.current ? clearInterval(timer.current) : undefined), [])

  function draw() {
    if (!home.length) return
    const pick = home[Math.floor(Math.random() * home.length)]
    setWinner(null)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || home.length === 1) {
      setLit(pick)
      setWinner(pick)
      return
    }
    let i = 0
    timer.current = setInterval(() => {
      i += 1
      setLit(home[i % home.length])
      if (i >= 12) {
        if (timer.current) clearInterval(timer.current)
        setLit(pick)
        setWinner(pick)
      }
    }, 90)
  }

  const toggle = (n: string) => setHome((h) => (h.includes(n) ? h.filter((x) => x !== n) : [...h, n]))
  const btn = 'inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-control px-4 text-[15px] font-semibold no-underline hover:underline'
  return (
    <div className="flex flex-col gap-3">
      <p className="m-0 text-sm text-ink-2">{`${dogName} tire au sort parmi ceux qui sont à la maison ce soir. Touche un prénom pour le retirer.`}</p>
      <div className="flex flex-wrap gap-2">
        {names.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={home.includes(n)}
            onClick={() => toggle(n)}
            className={`min-h-12 min-w-[72px] flex-1 whitespace-nowrap rounded-box px-2 text-[15px] font-bold transition-transform motion-reduce:transition-none ${lit === n ? 'scale-105 bg-orange text-ink' : home.includes(n) ? 'bg-cream-2 text-ink' : 'bg-paper text-ink-3 line-through'}`}
          >
            {n}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="m-0 min-h-7 font-display text-[22px] font-black text-ink">
        {winner ? `Ce soir, c'est ${winner}.` : ' '}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={draw} disabled={!home.length} className={`${btn} bg-orange text-ink disabled:opacity-50`}>
          Lancer le tirage
        </button>
        {winner ? (
          <a href={waHref(`${dogName} a tiré au sort : ${winner} le sort ce soir.`)} target="_blank" rel="noopener noreferrer" className={`${btn} border-2 border-ink bg-paper text-ink`}>
            Prévenir sur WhatsApp
          </a>
        ) : null}
      </div>
    </div>
  )
}
