import Link from 'next/link'
import type { AccountDog } from './nav-items'

// @cdc compte V3 — sélecteur de chien (barre de gauche et feuille « Plus ») : le chien courant,
// puis les autres chiens du compte et « Ajouter un chien ». <details> natif : marche sans script,
// fermé par défaut. Avatar = initiale du prénom (pas de photo stockée).

export function DogInitial({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const s = size === 'sm' ? 'size-8 text-sm' : 'size-11 text-lg'
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-pill bg-amber font-display font-black text-ink ${s}`}>
      {name.trim().charAt(0).toLocaleUpperCase('fr-FR') || '?'}
    </span>
  )
}

export function DogSwitch({ dogs, current }: { dogs: AccountDog[]; current: AccountDog | undefined }) {
  if (!current) {
    return (
      <Link href="/compte/chien/nouveau" className="flex min-h-14 items-center gap-3 rounded-card border border-dashed border-line-2 bg-paper px-3 text-base font-semibold text-ink no-underline hover:bg-cream-2">
        <DogInitial name="+" />
        Ajouter mon chien
      </Link>
    )
  }
  const others = dogs.filter((d) => d.id !== current.id)
  return (
    <details className="group rounded-card border border-line bg-paper [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-3 py-2">
        <DogInitial name={current.name} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate font-display text-lg font-black leading-tight text-ink">{current.name}</span>
          <span className="truncate text-sm text-ink-2">{current.breed ?? 'Mon chien'}</span>
        </span>
        <span aria-hidden="true" className="text-sm text-ink-2 transition-transform group-open:rotate-180">▾</span>
        <span className="sr-only">Changer de chien</span>
      </summary>
      <ul role="list" className="m-0 flex list-none flex-col gap-0.5 border-t border-line p-1.5">
        {others.map((d) => (
          <li key={d.id} className="m-0">
            <Link href={`/compte/chien/${d.id}`} className="flex min-h-11 items-center gap-3 rounded-box px-2 text-base font-semibold text-ink no-underline hover:bg-cream-2">
              <DogInitial name={d.name} size="sm" />
              <span className="truncate">{d.name}</span>
            </Link>
          </li>
        ))}
        <li className="m-0">
          <Link href="/compte/chien/nouveau" className="flex min-h-11 items-center gap-3 rounded-box px-2 text-base font-semibold text-orange-ink no-underline hover:bg-cream-2">
            <DogInitial name="+" size="sm" />
            Ajouter un chien
          </Link>
        </li>
      </ul>
    </details>
  )
}
