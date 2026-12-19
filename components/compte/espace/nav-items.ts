import type { ComponentType } from 'react'
import {
  IconBowl,
  IconCalendar,
  IconChat,
  IconClipboard,
  IconDog,
  IconGear,
  IconHome,
  IconScale,
  IconScan,
  IconTag,
  type IconProps,
} from '@/components/icons'

// @cdc compte V3 — entrées de l'espace compte, communes à la barre de gauche (ordinateur) et à la
// barre du bas + feuille « Plus » (téléphone). Une entrée n'apparaît que si sa page est en ligne :
// carnet partagé et famille s'ajoutent ici quand leur lot ouvre.

export interface AccountNavItem {
  href: string
  label: string
  /** Libellé court de la barre du bas */
  short: string
  Icon: ComponentType<IconProps>
  /** Place dans la barre du bas (4 au plus, dans l'ordre) */
  tab?: number
  match: (path: string, hash?: string) => boolean
}

export interface AccountDog {
  id: string
  name: string
  /** Nom de la race, lisible (null si inconnue) */
  breed: string | null
}

/** Chien courant : celui de l'adresse /compte/chien/<id>, sinon le premier du compte. */
export function currentDogId(path: string, dogs: AccountDog[]): string | null {
  const m = /^\/compte\/chien\/([0-9a-f-]{36})/.exec(path)
  if (m && dogs.some((d) => d.id === m[1])) return m[1]
  return dogs[0]?.id ?? null
}

export function dogItems(dog: AccountDog | undefined): AccountNavItem[] {
  if (!dog) {
    return [{ href: '/compte/chien/nouveau', label: 'Ajouter mon chien', short: 'Mon chien', Icon: IconDog, tab: 1, match: (p) => p === '/compte/chien/nouveau' }]
  }
  const base = `/compte/chien/${dog.id}`
  return [
    { href: base, label: `Accueil de ${dog.name}`, short: dog.name, Icon: IconDog, tab: 1, match: (p) => p === base },
    { href: `${base}#gamelle`, label: 'Ration', short: 'Ration', Icon: IconBowl, match: () => false },
    { href: '/scanner', label: 'Scanner', short: 'Scanner', Icon: IconScan, tab: 2, match: (p) => p.startsWith('/scanner') },
    { href: `${base}#poids`, label: 'Poids', short: 'Poids', Icon: IconScale, tab: 3, match: () => false },
    { href: `${base}/rappels`, label: 'Rappels et soins', short: 'Rappels', Icon: IconCalendar, match: (p) => p.startsWith(`${base}/rappels`) },
    { href: `${base}/garde`, label: 'Garde', short: 'Garde', Icon: IconClipboard, tab: 4, match: (p) => p.startsWith(`${base}/garde`) },
    { href: '/assistant', label: 'Milo', short: 'Milo', Icon: IconChat, match: (p) => p.startsWith('/assistant') },
  ]
}

export const ACCOUNT_ITEMS: AccountNavItem[] = [
  { href: '/compte', label: "Vue d'ensemble", short: 'Compte', Icon: IconHome, match: (p) => p === '/compte' },
  { href: '/compte/chiens', label: 'Mes chiens', short: 'Chiens', Icon: IconDog, match: (p) => p === '/compte/chiens' || p === '/compte/chien/nouveau' },
  { href: '/compte/scans', label: 'Mes scans', short: 'Scans', Icon: IconScan, match: (p) => p.startsWith('/compte/scans') },
  { href: '/compte/offres', label: 'Offres', short: 'Offres', Icon: IconTag, match: (p) => p.startsWith('/compte/offres') },
  { href: '/compte/reglages', label: 'Réglages', short: 'Réglages', Icon: IconGear, match: (p) => p.startsWith('/compte/reglages') || p.startsWith('/compte/supprimer') },
]
