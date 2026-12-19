'use client'

import { forwardRef, type ReactNode } from 'react'

// @cdc boutique — tiroir « Filtrer » du téléphone, ouvert par le bas (maquette scanner-boutique.html#boutique) :
// les mêmes filtres que la colonne de gauche, un bouton pour tout effacer et un pour voir le résultat.

interface Props { children: ReactNode; n: number; nom: string; onClear: () => void }

export const BoutiqueFeuille = forwardRef<HTMLDialogElement, Props>(function BoutiqueFeuille({ children, n, nom, onClear }, ref) {
  const fermer = () => (ref && 'current' in ref ? ref.current?.close() : undefined)
  return (
    <dialog
      ref={ref}
      aria-label="Filtrer"
      onClick={(e) => { if (e.target === e.currentTarget) fermer() }}
      className="m-0 mt-auto max-h-[85dvh] w-full max-w-none rounded-t-[18px] bg-cream p-0 backdrop:bg-ink/40 open:flex open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="font-display text-xl font-black text-ink">Filtrer</span>
        <button type="button" onClick={fermer} className="min-h-11 whitespace-nowrap px-2 font-semibold text-ink">Fermer</button>
      </div>
      <div className="min-h-0 grow overflow-y-auto px-4 py-3">{children}</div>
      <div className="flex gap-3 border-t border-line px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))]">
        <button type="button" onClick={onClear} className="min-h-11 whitespace-nowrap rounded-control border border-line-2 bg-paper px-4 font-semibold text-ink">Effacer</button>
        <button type="button" onClick={fermer} className="min-h-11 grow whitespace-nowrap rounded-control bg-orange px-4 font-semibold text-ink shadow-[3px_3px_0_var(--ink)]">{`Voir ${n} ${nom}`}</button>
      </div>
    </dialog>
  )
})
