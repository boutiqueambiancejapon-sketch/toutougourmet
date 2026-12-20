import type { ComponentType } from 'react'
import {
  IconBook,
  IconBowl,
  IconCake,
  IconCalendar,
  IconChat,
  IconDog,
  IconGear,
  IconHome,
  IconScale,
  IconScan,
  IconShare,
  IconHeart,
  IconNotebook,
  IconPaw,
  IconTag,
  IconUsers,
  type IconProps,
} from '@/components/icons'

// @cdc compte V3 — entrées de l'espace compte, communes à la barre de gauche (ordinateur) et à la
// barre du bas + feuille « Plus » (téléphone). Ordre de la maquette. Une entrée pas encore ouverte
// reste visible dans la barre de gauche, sans lien, marquée « bientôt ».

export interface AccountNavItem {
  href: string
  label: string
  /** Libellé court de la barre du bas */
  short: string
  Icon: ComponentType<IconProps>
  /** Place dans la barre du bas (4 au plus, dans l'ordre) */
  tab?: number
  match: (path: string, hash?: string) => boolean
  /** Page pas encore en ligne : entrée affichée sans lien, marquée « bientôt » (barre de gauche seulement) */
  soon?: boolean
}

export interface AccountDog {
  id: string
  name: string
  /** Nom de la race, lisible (null si inconnue) */
  breed: string | null
  /** Chien confié par un autre maître (famille, co-propriétaire, dog sitter) : carnet et famille seulement */
  shared?: boolean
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
  const famille: AccountNavItem = { href: `${base}/famille`, label: 'Famille et maîtres', short: 'Famille', Icon: IconUsers, match: (p) => p.startsWith(`${base}/famille`) }
  if (dog.shared) {
    return [
      { href: `${base}/carnet`, label: `Carnet de ${dog.name}`, short: dog.name, Icon: IconNotebook, tab: 1, match: (p) => p.startsWith(`${base}/carnet`) },
      { ...famille, tab: 2 },
      { href: '/scanner', label: 'Scanner', short: 'Scanner', Icon: IconScan, tab: 3, match: (p) => p.startsWith('/scanner') },
      { href: '/assistant', label: 'Milo', short: 'Milo', Icon: IconChat, match: (p) => p.startsWith('/assistant') },
    ]
  }
  return [
    { href: base, label: `Accueil de ${dog.name}`, short: dog.name, Icon: IconHome, tab: 1, match: (p) => p === base },
    { href: `${base}#gamelle`, label: 'Ration', short: 'Ration', Icon: IconBowl, match: () => false },
    { href: '/scanner', label: 'Scanner', short: 'Scanner', Icon: IconScan, tab: 2, match: (p) => p.startsWith('/scanner') },
    { href: `${base}/rappels`, label: 'Rappels et soins', short: 'Rappels', Icon: IconCalendar, tab: 3, match: (p) => p.startsWith(`${base}/rappels`) },
    { href: `${base}#poids`, label: 'Poids', short: 'Poids', Icon: IconScale, match: () => false },
    { href: `${base}/carnet`, label: 'Carnet partagé', short: 'Carnet', Icon: IconNotebook, match: (p) => p.startsWith(`${base}/carnet`) },
    famille,
    { href: `${base}/copains`, label: 'Copains', short: 'Copains', Icon: IconPaw, match: (p) => p.startsWith(`${base}/copains`) },
    { href: `${base}/anniversaire`, label: 'Anniversaire', short: 'Anniversaire', Icon: IconCake, match: (p) => p.startsWith(`${base}/anniversaire`) },
    { href: `${base}/carte`, label: "Carte d'identité", short: 'Carte', Icon: IconShare, match: (p) => p.startsWith(`${base}/carte`) },
    { href: `${base}/garde`, label: 'Garde', short: 'Garde', Icon: IconHeart, tab: 4, match: (p) => p.startsWith(`${base}/garde`) },
    { href: '/assistant', label: 'Milo', short: 'Milo', Icon: IconChat, match: (p) => p.startsWith('/assistant') },
  ]
}

export const ACCOUNT_ITEMS: AccountNavItem[] = [
  { href: '/compte', label: "Vue d'ensemble", short: 'Compte', Icon: IconHome, match: (p) => p === '/compte' },
  { href: '/compte/chiens', label: 'Mes chiens', short: 'Chiens', Icon: IconDog, match: (p) => p === '/compte/chiens' || p === '/compte/chien/nouveau' },
  { href: '/compte/scans', label: 'Mes scans', short: 'Scans', Icon: IconScan, match: (p) => p.startsWith('/compte/scans') },
  { href: '/compte/bibliotheque', label: 'Bibliothèque', short: 'Guides', Icon: IconBook, match: (p) => p.startsWith('/compte/bibliotheque') },
  { href: '/compte/secret-santa', label: 'Secret santa', short: 'Santa', Icon: IconPaw, match: (p) => p.startsWith('/compte/secret-santa') },
  { href: '/compte/offres', label: 'Offres', short: 'Offres', Icon: IconTag, match: (p) => p.startsWith('/compte/offres') },
  { href: '/compte/reglages', label: 'Réglages', short: 'Réglages', Icon: IconGear, match: (p) => p.startsWith('/compte/reglages') || p.startsWith('/compte/supprimer') },
]
