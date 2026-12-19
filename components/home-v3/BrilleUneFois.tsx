'use client'

import { useEffect, useRef, type ReactNode } from 'react'

// @cdc V3 accueil — le bandeau du temps fort brille une seule fois quand il entre à l'écran (animation CSS
// .tg-brille dans globals.css, coupée par prefers-reduced-motion).
export function BrilleUneFois({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add('go')
        io.disconnect()
      }
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className="tg-brille rounded-card">{children}</div>
}
