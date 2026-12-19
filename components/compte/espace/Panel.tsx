import type { ReactNode } from 'react'

// @cdc compte — carte de section de l'espace compte : titre H2, action à droite, contenu.

interface PanelProps {
  id: string
  title: string
  action?: ReactNode
  tone?: 'default' | 'danger'
  /** Bloc serré de l'accueil du chien (maquette : 18 px de marge, titre de 18 px) */
  compact?: boolean
  children: ReactNode
}

const TONES = {
  default: 'border border-line bg-paper',
  danger: 'border-2 border-orange-ink bg-paper',
}

export function Panel({ id, title, action, tone = 'default', compact = false, children }: PanelProps) {
  const pad = compact ? 'gap-2.5 p-[18px]' : 'gap-4 p-4 md:p-6'
  const size = compact ? 'text-lg font-bold' : 'text-xl font-black'
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={`flex min-w-0 scroll-mt-24 flex-col rounded-card ${pad} ${TONES[tone]}`}>
      <div className={`flex flex-wrap justify-between gap-x-3 gap-y-1 ${compact ? 'items-baseline' : 'items-center'}`}>
        <h2 id={`${id}-titre`} className={`m-0 font-display leading-tight ${size} ${tone === 'danger' ? 'text-orange-ink' : 'text-ink'}`}>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}
