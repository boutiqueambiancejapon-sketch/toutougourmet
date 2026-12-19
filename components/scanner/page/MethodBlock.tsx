'use client'

import { useEffect, useRef, type ReactNode } from 'react'

// @cdc lot 6 — « Comment on calcule la note » : un seul bloc replié sous la FAQ de /scanner. Le texte reste dans le
// HTML servi (indexable). Un lien vers une ancre intérieure (#methode, #glucides…) ouvre le bloc et y descend.

export function MethodBlock({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1)
      const el = id ? document.getElementById(id) : null
      if (!ref.current || !el || !ref.current.contains(el)) return
      ref.current.open = true
      el.scrollIntoView({ block: 'start' })
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])
  return (
    <details ref={ref} id="calcul" className="group scroll-mt-24 rounded-card border border-line bg-paper">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-[18px] py-3.5 [&::-webkit-details-marker]:hidden">
        <h2 className="m-0 font-display text-xl font-black text-ink">Comment on calcule la note</h2>
        <span aria-hidden="true" className="text-xl font-bold leading-none text-orange-ink transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="flex flex-col gap-8 border-t border-line px-[18px] py-5 text-base leading-relaxed text-ink-2 [&_a]:text-orange-ink [&_a]:underline [&_a]:underline-offset-2 [&_p]:m-0 [&_strong]:font-semibold [&_strong]:text-ink">
        {children}
      </div>
    </details>
  )
}

export function MethodPart({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="flex scroll-mt-24 flex-col gap-3">
      <h3 id={`${id}-t`} className="m-0 font-display text-lg font-black text-ink">{title}</h3>
      {children}
    </section>
  )
}
