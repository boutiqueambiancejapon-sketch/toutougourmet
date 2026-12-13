'use client'

import { useState, type ReactNode } from 'react'

// @cdc accueil — onglets du bloc boutique : tous les panneaux sont rendus par le serveur (liens lisibles par Google),
// l'onglet ne fait que montrer l'un ou l'autre.

export function HomeBoutiqueTabs({ onglets }: { onglets: { id: string; label: string; contenu: ReactNode }[] }) {
  const [actif, setActif] = useState(onglets[0]?.id)
  return (
    <>
      <div role="tablist" className="-mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0">
        {onglets.map((o) => (
          <button key={o.id} type="button" role="tab" aria-selected={o.id === actif} onClick={() => setActif(o.id)} className={`whitespace-nowrap rounded-pill px-3 py-1.5 text-[15px] font-semibold ${o.id === actif ? 'bg-cream-2 text-ink' : 'text-ink-3'}`}>
            {o.label}
          </button>
        ))}
      </div>
      {onglets.map((o) => <div key={o.id} role="tabpanel" hidden={o.id !== actif}>{o.contenu}</div>)}
    </>
  )
}
