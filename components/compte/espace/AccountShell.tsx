import type { ReactNode } from 'react'
import { AccountBottomBar } from './AccountBottomBar'
import { AccountSidebar } from './AccountSidebar'
import type { AccountDog } from './nav-items'

// @cdc compte V3 — gabarit de l'espace compte (maquette toutou-v3/compte.html) : barre à gauche
// sur ordinateur (sélecteur de chien, entrées), barre du bas sur téléphone, contenu à droite.
// Plus large que les pages du site (1 400 px) : l'accueil du chien tient sa grille 2 × 2 à 1 440 px.

interface AccountShellProps {
  name: string
  email: string
  premium: boolean
  dogs: AccountDog[]
  children: ReactNode
}

export function AccountShell({ name, email, premium, dogs, children }: AccountShellProps) {
  return (
    <div className="v2 mx-auto w-full max-w-[1400px] px-4 pt-4 pb-16 md:grid md:grid-cols-[220px_minmax(0,1fr)] md:items-start md:gap-7 md:px-6 md:pt-7 lg:grid-cols-[240px_minmax(0,1fr)]">
      <AccountSidebar dogs={dogs} name={name} email={email} premium={premium} />
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
      <AccountBottomBar dogs={dogs} />
    </div>
  )
}
