'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ACCOUNT_ITEMS, currentDogId, dogItems, type AccountDog, type AccountNavItem } from './nav-items'
import { DogSwitch } from './DogSwitch'

// @cdc compte V3 — barre de gauche de l'espace compte sur ordinateur (maquette toutou-v3/compte.html) :
// sélecteur de chien, entrées du chien, puis entrées du compte. Client seulement pour lire l'adresse
// (chien courant, aria-current) ; le HTML part rendu du serveur.

function NavList({ items, path, label }: { items: AccountNavItem[]; path: string; label: string }) {
  return (
    <ul role="list" aria-label={label} className="m-0 flex list-none flex-col gap-0.5 p-0">
      {items.map(({ href, label: text, Icon, match }) => (
        <li key={href} className="m-0">
          <Link
            href={href}
            aria-current={match(path) ? 'page' : undefined}
            className="flex min-h-10 items-center gap-3 rounded-box px-3 text-[15px] font-semibold text-ink-2 no-underline hover:bg-cream-2 hover:text-ink aria-[current=page]:bg-amber-bg aria-[current=page]:text-ink"
          >
            <Icon className="size-[18px]" />
            <span className="truncate">{text}</span>
          </Link>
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
    <nav aria-label="Espace compte" className="hidden md:sticky md:top-24 md:flex md:flex-col md:gap-4">
      <DogSwitch key={dog?.id ?? "aucun"} dogs={dogs} current={dog} />
      <NavList items={dogItems(dog)} path={path} label={dog ? `Pages de ${dog.name}` : 'Mon chien'} />
      <div className="border-t border-line pt-3">
        <p className="m-0 px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-3">Mon compte</p>
        <NavList items={ACCOUNT_ITEMS} path={path} label="Mon compte" />
      </div>
      <div className="flex flex-col gap-0.5 border-t border-line px-3 pt-3 text-sm">
        <span className="truncate font-semibold text-ink">{name}</span>
        <span className="truncate text-ink-2">{email}</span>
        <span className="text-ink-2">{premium ? 'Formule Premium' : 'Compte gratuit'}</span>
      </div>
    </nav>
  )
}
