'use client'

import { useEffect, useRef } from 'react'

// @cdc V3 accueil — chiffres réels du site sous le bouton du test (maquette da-home.html). Rendus serveur avec leur
// vraie valeur (lisibles sans JavaScript), puis ils défilent de 0 à cette valeur une fois, sauf si le visiteur
// a demandé moins d'animations.

export interface Chiffre {
  n: number
  label: string
}

const fr = (n: number) => n.toLocaleString('fr-FR')

export function HomeChiffres({ chiffres }: { chiffres: Chiffre[] }) {
  const ref = useRef<HTMLDListElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = [...root.querySelectorAll<HTMLElement>('[data-n]')]
    const frames: number[] = []
    const timers = els.map((el, i) => {
      const n = Number(el.dataset.n)
      el.textContent = '0'
      return window.setTimeout(() => {
        const t0 = performance.now()
        const step = (t: number) => {
          const q = Math.min(1, (t - t0) / 1300)
          el.textContent = fr(Math.round(n * (1 - Math.pow(1 - q, 3))))
          if (q < 1) frames[i] = requestAnimationFrame(step)
        }
        frames[i] = requestAnimationFrame(step)
      }, 400 + i * 120)
    })
    return () => {
      timers.forEach((t) => clearTimeout(t))
      frames.forEach((f) => cancelAnimationFrame(f))
      els.forEach((el) => { el.textContent = fr(Number(el.dataset.n)) })
    }
  }, [])
  return (
    <dl ref={ref} className="m-0 flex max-w-[520px] gap-6 border-t border-line pt-5 sm:gap-9">
      {chiffres.map((c) => (
        <div key={c.label} className="flex flex-col-reverse gap-1.5">
          <dt className="max-w-[150px] text-[13.5px] leading-snug text-ink-2">{c.label}</dt>
          <dd className="m-0 font-display text-[34px] font-black leading-none tabular-nums text-ink" data-n={c.n}>{fr(c.n)}</dd>
        </div>
      ))}
    </dl>
  )
}
