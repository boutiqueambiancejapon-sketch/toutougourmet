import type { DogFriend } from '@/db/schema'
import { dayMonth, friendInviteText, type NextBirthday } from '@/lib/compte/copains'
import { waHref } from '@/lib/compte/famille'
import type { FriendCard } from '@/lib/server/friends'

// @cdc V3 lot 5 — grille des copains (maquette toutou-v3/compte.html#copains) : pastille à l'initiale,
// race et maître, jour d'anniversaire (orangé sous 30 jours) ; invitations en attente en pointillé
// avec « Relancer » (WhatsApp) et « Retirer ».

const TINTS = ['bg-amber-bg', 'bg-blue-bg', 'bg-cream-2', 'bg-rose-bg', 'bg-green-bg text-green-ink']
const card = 'flex min-w-0 flex-col items-center rounded-card border border-line bg-paper p-3.5 text-center'
const pill = 'mt-2 inline-block whitespace-nowrap rounded-pill px-2.5 py-0.5 text-[12.5px] font-bold'
const small = 'block text-[13px] text-ink-3'
const sinceFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'Europe/Paris' })

interface FriendGridProps {
  friends: (FriendCard & { next: NextBirthday | null })[]
  pending: DogFriend[]
  dogName: string
  url: (token: string) => string
  remove: (linkId: string) => Promise<void>
}

function RemoveButton({ action, label }: { action: () => Promise<void>; label: string }) {
  return (
    <form action={action}>
      <button type="submit" aria-label={label} className="mt-1 min-h-9 cursor-pointer whitespace-nowrap border-0 bg-transparent text-[13px] font-semibold text-ink-3 underline">
        Retirer
      </button>
    </form>
  )
}

export function FriendGrid({ friends, pending, dogName, url, remove }: FriendGridProps) {
  return (
    <ul role="list" id="copains" className="m-0 grid scroll-mt-24 list-none grid-cols-2 gap-3.5 p-0 md:grid-cols-3 xl:grid-cols-4">
      {friends.map((f, i) => (
        <li key={f.linkId} className={card}>
          <span className={`mb-2 grid size-[68px] place-items-center rounded-full font-display text-[26px] font-black text-ink-2 ${TINTS[i % TINTS.length]}`}>{f.name.slice(0, 1).toUpperCase()}</span>
          <b className="block max-w-full truncate font-display text-lg font-black text-ink">{f.name}</b>
          <small className={small}>{[f.breed, f.owner].filter(Boolean).join(' · ')}</small>
          {f.next ? (
            <span className={`${pill} ${f.next.days <= 30 ? 'bg-amber text-amber-ink' : 'bg-cream-2 text-ink-2'}`}>{f.next.days === 0 ? "Anniv. aujourd'hui" : `Anniv. le ${dayMonth(f.next.iso)}`}</span>
          ) : (
            <span className={`${pill} bg-cream-2 text-ink-3`}>Anniv. pas encore noté</span>
          )}
          <RemoveButton action={remove.bind(null, f.linkId)} label={`Retirer ${f.name} des copains`} />
        </li>
      ))}
      {pending.map((p) => (
        <li key={p.id} className={`${card} border-dashed bg-cream`}>
          <span className="mb-2 grid size-[68px] place-items-center rounded-full border-2 border-dashed border-line-2 bg-paper font-display text-[26px] font-black text-ink-3">{p.invitedName ? p.invitedName.slice(0, 1).toUpperCase() : '?'}</span>
          <b className="block max-w-full truncate font-display text-lg font-black text-ink">{p.invitedName ?? 'Un copain'}</b>
          <small className={small}>{`Invité le ${sinceFmt.format(p.createdAt)}`}</small>
          <span className={`${pill} bg-cream-2 text-ink-2`}>En attente</span>
          <a href={waHref(friendInviteText(dogName, url(p.token)))} target="_blank" rel="noopener noreferrer" className="mt-2.5 inline-flex min-h-10 items-center whitespace-nowrap rounded-control border-2 border-ink bg-paper px-3.5 text-sm font-bold text-ink no-underline hover:underline">
            Relancer
          </a>
          <RemoveButton action={remove.bind(null, p.id)} label="Retirer cette invitation" />
        </li>
      ))}
    </ul>
  )
}
