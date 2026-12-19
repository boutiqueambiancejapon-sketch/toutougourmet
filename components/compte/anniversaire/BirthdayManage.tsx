import type { DogBirthday } from '@/db/schema'
import { Panel } from '@/components/compte/espace/Panel'
import { btnOutline } from '@/components/compte/espace/ui'
import { ShareLinks } from '@/components/compte/famille/ShareLinks'
import { WishesForm } from '@/components/compte/santa/SantaForms'
import { birthdayInviteText } from '@/lib/compte/anniversaire'
import type { NextBirthday } from '@/lib/compte/copains'
import { deleteMessageAction, savePartyAction, saveWishesAction, toggleBirthdayEmailAction } from '@/app/(fr)/compte/anniversaire-actions'
import { PartyForm } from './BirthdayForms'
import type { GuestMessage } from './BirthdayInvite'

// @cdc V3 lot 5 — colonne du maître sur la page anniversaire : compteurs et invitation WhatsApp,
// fête et e-mail J-7, liste d'envies, mots reçus (le maître peut en retirer un).

interface Props {
  dog: { id: string; name: string }
  page: DogBirthday
  next: NextBirthday
  url: string
  friends: number
  messages: GuestMessage[]
}

function Count({ n, label }: { n: number; label: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center rounded-box bg-cream-2 px-2 py-3 text-center">
      <b className="font-display text-[28px] font-black leading-none text-ink tabular-nums">{n}</b>
      <small className="mt-1 text-[13px] text-ink-2">{label}</small>
    </div>
  )
}

export function BirthdayManage({ dog, page, next, url, friends, messages }: Props) {
  const plural = (n: number, w: string) => `${w}${n > 1 ? 's' : ''}`
  const toggle = toggleBirthdayEmailAction.bind(null, dog.id, !page.email)
  return (
    <>
      <Panel id="inviter" title="Invite ses copains">
        <div className="grid grid-cols-3 gap-2">
          <Count n={next.days} label={plural(next.days, 'jour')} />
          <Count n={friends} label={plural(friends, 'copain')} />
          <Count n={messages.length} label={`${plural(messages.length, 'mot')} ${messages.length > 1 ? 'reçus' : 'reçu'}`} />
        </div>
        <ShareLinks text={birthdayInviteText(dog.name, next.age, next.iso, url)} subject={`Anniversaire de ${dog.name}`} url={url} />
        <p className="m-0 text-[13.5px] text-ink-3">La page reste hors de Google : seuls ceux qui ont le lien la voient.</p>
      </Panel>
      <Panel id="fete" title="La fête">
        <PartyForm action={savePartyAction.bind(null, dog.id)} party={page.party} />
        <form action={toggle} className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <span className="text-[15px] text-ink-2">{page.email ? 'E-mail de rappel 7 jours avant : activé' : 'E-mail de rappel 7 jours avant : coupé'}</span>
          <button type="submit" className={btnOutline}>
            {page.email ? "Couper l'e-mail" : "Activer l'e-mail"}
          </button>
        </form>
      </Panel>
      <Panel id="liste" title="Sa liste d'envies">
        <p className="m-0 text-[14.5px] text-ink-2">Chaque envie ouvre la recherche Amazon : tes copains comparent les prix eux-mêmes.</p>
        <WishesForm action={saveWishesAction.bind(null, dog.id)} wishes={page.wishes} dogName={dog.name} />
      </Panel>
      <Panel id="livre" title="Mots reçus">
        {messages.length ? (
          <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
            {messages.map((m) => (
              <li key={m.id} className="flex flex-wrap items-start justify-between gap-2 rounded-box border border-line p-3">
                <div className="min-w-0 flex-1">
                  <b className="text-ink">{m.fromDog}</b> {m.fromOwner ? <small className="text-ink-3">{`et ${m.fromOwner}`}</small> : null}
                  <p className="m-0 mt-0.5 break-words text-[15px] text-ink-2">{m.body}</p>
                </div>
                <form action={deleteMessageAction.bind(null, dog.id, m.id)}>
                  <button type="submit" className="min-h-11 whitespace-nowrap px-2 text-sm font-semibold text-orange-ink underline underline-offset-2">
                    Retirer
                  </button>
                </form>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 text-[15px] text-ink-2">{`Aucun mot pour l'instant. Les copains signent depuis le lien de ${dog.name}.`}</p>
        )}
      </Panel>
    </>
  )
}
