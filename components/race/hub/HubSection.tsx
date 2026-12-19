import type { ReactNode } from 'react'

// @cdc V3 hub de race — bloc de section commun (maquette public.html#race) : H2 en question, chapô gris, contenu.

export function HubSection({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="v2 flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <h2 id={id} className="m-0 scroll-mt-32 font-display text-[clamp(21px,2.3vw,25px)] font-black leading-tight text-ink">{title}</h2>
        {intro ? <p className="m-0 text-[15px] leading-relaxed text-ink-3">{intro}</p> : null}
      </div>
      {children}
    </section>
  )
}
