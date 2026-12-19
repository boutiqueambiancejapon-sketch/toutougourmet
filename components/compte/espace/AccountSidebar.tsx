'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ACCOUNT_ITEMS, currentDogId, dogItems, type AccountDog, type AccountNavItem } from './nav-items'
import { DogSwitch } from './DogSwitch'

// @cdc compte V3 — barre de gauche de l'espace compte sur ordinateur (maquette toutou-v3/compte.html) :
// sélecteur de chien, entrées du chien dans l'ordre de la maquette, puis « Mon compte » en plus petit.
// Client seulement pour lire l'adresse (chien courant, aria-current) ; le HTML part rendu du serveur.

const itemCls = 'flex items-center gap-2.5 rounded-box px-2.5 no-underline'

function NavList({ items, path, label, small }: { items: AccountNavItem[]; path: string; label: string; small?: boolean }) {
  const size = small ? 'min-h-8 text-[13.5px] text-ink-3' : 'min-h-9 text-[14.5px] text-ink-2'
  return (
    <ul role="list" aria-label={label} className="m-0 flex list-none flex-col gap-0.5 p-0">
      {items.map(({ href, label: text, Icon, match, soon }) => (
        <li key={href} className="m-0">
          {soon ? (
            <span className={`${itemCls} ${size} font-semibold opacity-70`}>
              <Icon className="size-[18px] shrink-0" />
              <span className="truncate">{text}</span>
              <span className="ml-auto whitespace-nowrap text-[11px] font-normal text-ink-3">bientôt</span>
            </span>
          ) : (
            <Link
              href={href}
              aria-current={match(path) ? 'page' : undefined}
              className={`${itemCls} ${size} font-semibold hover:bg-cream-2 hover:text-ink aria-[current=page]:bg-amber aria-[current=page]:text-ink`}
            >
              <Icon className={small ? 'size-4 shrink-0' : 'size-[18px] shrink-0'} />
              <span className="truncate">{text}</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}

export function AccountSidebar({ dogs, name, email, premium }: { dogs: AccountDog[]; name: string; email: string; premium: boolean }) {
  const path = usePathname()
  const id = currentDogId(path, dogs)
  const dog = dogs.find((d) => d.id === id)
  return (
    <nav aria-label="Espace compte" className="hidden md:sticky md:top-24 md:flex md:flex-col md:gap-3">
      <DogSwitch key={dog?.id ?? 'aucun'} dogs={dogs} current={dog} />
      <NavList items={dogItems(dog)} path={path} label={dog ? `Pages de ${dog.name}` : 'Mon chien'} />
      <div className="mt-3 border-t border-line pt-3">
        <p className="m-0 px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-ink-3">Mon compte</p>
        <NavList items={ACCOUNT_ITEMS} path={path} label="Mon compte" small />
        <p className="m-0 truncate px-2.5 pt-2 text-xs text-ink-3" title={email}>
          {`${name} · ${premium ? 'Premium' : 'compte gratuit'}`}
        </p>
      </div>
    </nav>
  )
}
