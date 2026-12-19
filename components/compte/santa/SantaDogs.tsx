import type { SantaMember } from '@/db/schema'
import { santaState, SANTA_MIN } from '@/lib/compte/santa'

// @cdc V3 lot 5 — chiens du groupe (maquette index.html#santa) : pastille à l'initiale, maître et
// état (prêt, liste en cours, invité) ; cases « + Inviter un chien » jusqu'à 6 cases.

function status(m: SantaMember): string {
  if (!m.userId) return 'invité'
  return m.wishes.length ? 'prêt' : 'liste en cours'
}

interface SantaDogsProps {
  title: string
  members: SantaMember[]
  drawn: boolean
  /** Lien des cases vides (formulaire d'invitation), réservé à l'organisateur */
  inviteHref?: string
  remove?: (memberId: string) => Promise<void>
}

export function SantaDogs({ title, members, drawn, inviteHref, remove }: SantaDogsProps) {
  const empty = drawn || !inviteHref ? 0 : Math.max(0, 6 - members.length, SANTA_MIN - members.length)
  const card = 'flex min-w-0 flex-col items-center rounded-card border border-line bg-paper p-3 text-center'
  return (
    <div id="chiens" className="flex scroll-mt-24 flex-col gap-3 rounded-card border border-line bg-paper p-[18px]">
      <b className="text-ink">{title}</b>
      <ul role="list" className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3">
        {members.map((m) => (
          <li key={m.id} className={card}>
            <span className="mb-1.5 grid size-16 place-items-center rounded-full bg-cream-2 font-display text-[22px] font-black text-ink">{m.dogName.slice(0, 1).toUpperCase()}</span>
            <b className="max-w-full truncate text-ink">{m.dogName}</b>
            <small className="text-[12.5px] text-ink-3">{`${m.ownerName} · ${status(m)}`}</small>
            {remove && !m.userId && !drawn ? (
              <form action={remove.bind(null, m.id)}>
                <button type="submit" className="mt-1 min-h-9 cursor-pointer whitespace-nowrap border-0 bg-transparent text-[13px] font-semibold text-orange-ink underline">
                  Retirer
                </button>
              </form>
            ) : null}
          </li>
        ))}
        {Array.from({ length: empty }, (_, i) => (
          <li key={`vide-${i}`}>
            <a href={inviteHref} className="flex h-full min-h-32 items-center justify-center rounded-card border border-dashed border-line-2 p-3 text-[13.5px] text-ink-3 no-underline hover:underline">
              + Inviter un chien
            </a>
          </li>
        ))}
      </ul>
      <p className="m-0 text-[13.5px] text-ink-2">{santaState(members.length, drawn)}</p>
    </div>
  )
}
