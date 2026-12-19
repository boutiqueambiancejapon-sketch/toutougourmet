import Link from 'next/link'
import { dayMonth, type NextBirthday } from '@/lib/compte/copains'
import { btnOutline } from '@/components/compte/espace/ui'
import type { FriendCard } from '@/lib/server/friends'

// @cdc V3 lot 5 — sous la grille des copains : à quoi sert la liste, prochain anniversaire.
// Le prochain copain qui fête son anniversaire : lien vers sa page (liste d'envies, livre d'or) si elle existe.

const box = 'flex min-w-0 flex-col gap-3 rounded-card border border-line bg-paper p-[18px]'

function Usage({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid size-8 flex-none place-items-center rounded-full bg-amber font-display font-black text-amber-ink">{n}</span>
      <div className="min-w-0">
        <b className="block text-ink">{title}</b>
        <small className="block text-[13.5px] text-ink-2">{text}</small>
      </div>
    </div>
  )
}

export function CopainsSide({ dogId, dogName, next, nextSlug }: { dogId: string; dogName: string; next: (FriendCard & { next: NextBirthday | null }) | undefined; nextSlug?: string }) {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <div className={box}>
        <h2 className="m-0 font-display text-lg font-bold text-ink">À quoi sert la liste</h2>
        <Usage n={1} title="Secret santa" text="Tu invites les copains dans un groupe, chaque chien tire celui qu'il gâte." />
        <Usage n={2} title="Anniversaires" text="Le jour de chaque copain s'affiche sur sa carte ; sa page garde sa liste d'envies et son livre d'or." />
        <Usage n={3} title="Garde" text={`Tu envoies la fiche de ${dogName} au maître d'un copain qui le garde.`} />
      </div>
      <div className={box}>
        <h2 className="m-0 font-display text-lg font-bold text-ink">Prochain anniversaire</h2>
        {next?.next ? (
          <div className="flex items-center gap-3">
            <span className="grid size-14 flex-none place-items-center rounded-full bg-amber-bg font-display text-[22px] font-black text-ink-2">{next.name.slice(0, 1).toUpperCase()}</span>
            <div className="min-w-0">
              <b className="block text-ink">{next.next.days === 0 ? `${next.name} a ${next.next.age} an${next.next.age > 1 ? 's' : ''} aujourd'hui` : `${next.name} a ${next.next.age} an${next.next.age > 1 ? 's' : ''} le ${dayMonth(next.next.iso)}`}</b>
              <small className="block text-[13.5px] text-ink-2">{next.next.days === 0 ? 'Envoie-lui un mot sur WhatsApp.' : `Dans ${next.next.days} jour${next.next.days > 1 ? 's' : ''}.`}</small>
            </div>
          </div>
        ) : (
          <p className="m-0 text-[14.5px] text-ink-2">Aucun copain n&apos;a encore noté sa date de naissance. Elle se remplit dans le profil de chaque chien.</p>
        )}
        {nextSlug ? (
          <div className="flex flex-wrap gap-2">
            <Link href={`/k/${nextSlug}`} className={btnOutline}>
              Voir sa liste d&apos;envies
            </Link>
            <Link href={`/k/${nextSlug}#livre`} className={btnOutline}>
              Signer son livre d&apos;or
            </Link>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <Link href="/compte/secret-santa" className={btnOutline}>
            Créer un secret santa
          </Link>
          <Link href={`/compte/chien/${dogId}/garde`} className={btnOutline}>
            Fiche de garde
          </Link>
        </div>
      </div>
    </div>
  )
}
