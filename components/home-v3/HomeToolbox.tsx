'use client'

import Image from 'next/image'
import { useId, useState, type ReactNode } from 'react'

// @cdc V3 accueil — boîte à outils à trois onglets sous les chiens détourés (maquette da-home.html) : Sa ration,
// Scanner, Peut-il manger ? Les trois panneaux sont rendus côté serveur et restent dans la page (texte indexable) ;
// l'onglet choisi s'affiche en fondu, les autres sont masqués.

export interface ToolTab {
  id: string
  label: string
  pane: ReactNode
}

export function HomeToolbox({ tabs }: { tabs: ToolTab[] }) {
  const base = useId()
  const [on, setOn] = useState(0)
  return (
    <div className="relative mt-[150px] rounded-card border border-line bg-paper p-4 sm:mt-[190px] sm:p-6">
      <Image
        src="/images/hero/home-trio.webp"
        alt="Deux Cavaliers King Charles et un Shiba penchés sur la boîte à outils"
        width={1100}
        height={469}
        priority
        sizes="(max-width: 1024px) min(92vw, 440px), 440px"
        className="tg-trio pointer-events-none absolute bottom-[calc(100%-6px)] right-[4%] h-auto w-[92%] max-w-[440px]"
      />
      <div role="tablist" aria-label="Outils" className="mb-4 flex gap-1.5 rounded-[14px] bg-cream-2 p-1.5">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${base}-t-${t.id}`}
            aria-selected={on === i}
            aria-controls={`${base}-p-${t.id}`}
            onClick={() => setOn(i)}
            className={`min-h-11 flex-1 cursor-pointer whitespace-nowrap rounded-[10px] border-0 px-1.5 text-[14.5px] font-semibold ${on === i ? 'bg-paper text-ink shadow-[0_1px_3px_rgba(26,17,9,.12)]' : 'bg-transparent text-ink-2'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-p-${t.id}`}
          aria-labelledby={`${base}-t-${t.id}`}
          className={on === i ? 'tg-fondu' : 'hidden'}
        >
          {t.pane}
        </div>
      ))}
    </div>
  )
}
