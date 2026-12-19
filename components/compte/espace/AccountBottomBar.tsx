'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { IconClose, IconDots } from '@/components/icons'
import { TabBarViewportFix } from '@/components/layout/v2/TabBarViewportFix'
import { DogSwitch } from './DogSwitch'
import { ACCOUNT_ITEMS, currentDogId, dogItems, type AccountDog } from './nav-items'

// @cdc compte V3 — barre du bas de l'espace compte sur téléphone (maquette toutou-v3/compte.html) :
// 4 entrées du chien + « Plus », qui ouvre une feuille avec le sélecteur de chien et toutes les
// entrées. Remplace la barre d'onglets du site sur /compte (globals.css, [data-account-bar]).

const tabCls =
  'flex min-h-[52px] min-w-0 flex-col items-center justify-end gap-0.5 py-1 text-[11px] font-semibold text-ink-2 no-underline aria-[current=page]:text-ink'

export function AccountBottomBar({ dogs }: { dogs: AccountDog[] }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const id = currentDogId(path, dogs)
  const dog = dogs.find((d) => d.id === id)
  const items = dogItems(dog).filter((i) => !i.soon)
  const tabs = items.filter((i) => i.tab).sort((a, b) => (a.tab ?? 0) - (b.tab ?? 0)).slice(0, 4)
  return (
    <>
      <nav
        data-account-bar
        aria-label="Espace compte"
        className="v2 fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 items-end border-t border-line bg-paper px-2 pt-1.5 pb-[calc(8px+env(safe-area-inset-bottom))] md:hidden print:hidden"
      >
        {tabs.map(({ href, short, Icon, match }) => (
          <Link key={href} href={href} aria-current={match(path) ? 'page' : undefined} className={`group ${tabCls}`}>
            <span aria-hidden="true" className="grid h-[30px] w-11 place-items-center rounded-pill group-aria-[current=page]:bg-amber">
              <Icon className="size-[22px]" />
            </span>
            <span className="max-w-full truncate">{short}</span>
          </Link>
        ))}
        <button type="button" aria-expanded={open} aria-controls="compte-plus" onClick={() => setOpen(true)} className={`col-start-5 border-0 bg-transparent ${tabCls}`}>
          <span aria-hidden="true" className="grid h-[30px] w-11 place-items-center rounded-pill">
            <IconDots className="size-[22px]" />
          </span>
          <span>Plus</span>
        </button>
      </nav>
      <TabBarViewportFix selector="[data-account-bar]" />
      {open ? (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-labelledby="compte-plus-titre">
          <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="absolute inset-0 border-0 bg-ink/40" />
          <div
            id="compte-plus"
            className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col gap-4 overflow-y-auto rounded-t-card bg-cream p-4 pb-[calc(16px+env(safe-area-inset-bottom))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex items-center justify-between">
              <p id="compte-plus-titre" className="m-0 font-display text-xl font-black text-ink">
                {dog ? `Tout pour ${dog.name}` : 'Mon compte'}
              </p>
              <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-pill border-0 bg-paper text-ink">
                <IconClose className="size-5" />
                <span className="sr-only">Fermer</span>
              </button>
            </div>
            <DogSwitch dogs={dogs} current={dog} />
            <ul role="list" className="m-0 grid list-none grid-cols-3 gap-2 p-0">
              {[...items, ...ACCOUNT_ITEMS].map(({ href, short, Icon }) => (
                <li key={href} className="m-0">
                  <Link href={href} onClick={() => setOpen(false)} className="flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-box border border-line bg-paper px-1 text-center text-sm font-semibold text-ink no-underline">
                    <Icon className="size-6" />
                    <span className="max-w-full truncate">{short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  )
}
