import type { ReactNode } from 'react'
import { ans, longDay } from '@/lib/compte/anniversaire'
import { wishSearchUrl } from '@/lib/compte/santa'
import { toGo } from '@/lib/go'
import { AMAZON_TAG } from '@/lib/server/amazon'

// @cdc V3 lot 5 — page d'anniversaire vue par un copain (maquette compte.html#anniversaire, cadre
// téléphone) : invitation, liste d'envies (recherche Amazon par /go, aucun prix inventé), livre d'or.
// Servie sur /k/<adresse> et en aperçu dans le compte du maître.

export interface GuestMessage {
  id: string
  fromDog: string
  fromOwner: string | null
  body: string
}

interface Props {
  name: string
  age: number
  iso: string
  party: string | null
  wishes: string[]
  messages: GuestMessage[]
  /** Formulaire du livre d'or (page publique) ; absent dans l'aperçu */
  form?: ReactNode
  /** Aperçu dans le compte : pas de H1 ni d'ancres en double */
  preview?: boolean
}

const AV = ['bg-amber text-amber-ink', 'bg-green text-green-ink', 'bg-orange text-ink']

export function BirthdayInvite({ name, age, iso, party, wishes, messages, form, preview = false }: Props) {
  const H1 = preview ? 'p' : 'h1'
  const H2 = preview ? 'h3' : 'h2'
  const p = preview ? 'apercu-' : ''
  return (
    <div className="flex flex-col gap-4">
      <div className="relative flex flex-col items-center gap-2 overflow-hidden rounded-hero bg-ink px-5 py-6 text-center text-cream">
        <p className="m-0 text-sm text-cream/80">Tu es invité</p>
        <span className="grid size-24 place-items-center rounded-full border-4 border-amber bg-orange font-display text-[40px] font-black text-ink">{name.slice(0, 1).toUpperCase()}</span>
        <H1 className="m-0 font-display text-[28px] font-black leading-tight">{`${name} a ${ans(age)}`}</H1>
        <p className="m-0 text-[15px] text-cream/90">{party ? `${longDay(iso)} · ${party}` : longDay(iso)}</p>
      </div>

      <section aria-labelledby={`${p}envies-t`} className="flex flex-col gap-2">
        <H2 id={`${p}envies-t`} className="m-0 font-display text-xl font-black text-ink">
          Sa liste d&apos;envies
        </H2>
        {wishes.length ? (
          <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
            {wishes.map((w) => (
              <li key={w}>
                <a
                  href={toGo(wishSearchUrl(w, AMAZON_TAG))}
                  rel="sponsored nofollow noopener"
                  target="_blank"
                  data-cta="anniversaire-envie"
                  className="flex min-h-14 items-center gap-3 rounded-box border border-line bg-paper px-3 py-2 text-ink no-underline hover:border-ink"
                >
                  <span aria-hidden="true" className="size-9 flex-none rounded-tile bg-amber-bg" />
                  <span className="min-w-0 flex-1">
                    <b className="block truncate">{w}</b>
                    <small className="block text-[13px] text-ink-3">Amazon</small>
                  </span>
                  <span className="whitespace-nowrap text-sm font-semibold text-orange-ink">Voir les prix</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 text-[15px] text-ink-2">{`${name} n'a pas encore écrit sa liste.`}</p>
        )}
      </section>

      <section id={`${p}livre`} aria-labelledby={`${p}livre-t`} className="flex scroll-mt-6 flex-col gap-2">
        <H2 id={`${p}livre-t`} className="m-0 font-display text-xl font-black text-ink">
          Livre d&apos;or
        </H2>
        {messages.length ? (
          <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
            {messages.map((m, i) => (
              <li key={m.id} className="flex gap-3 rounded-box border border-line bg-paper p-3">
                <span aria-hidden="true" className={`grid size-9 flex-none place-items-center rounded-full font-display font-black ${AV[i % AV.length]}`}>
                  {m.fromDog.slice(0, 1).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <b className="text-ink">{m.fromDog}</b> {m.fromOwner ? <small className="text-ink-3">{`et ${m.fromOwner}`}</small> : null}
                  <p className="m-0 mt-0.5 break-words text-[15px] text-ink-2">{m.body}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 text-[15px] text-ink-2">Personne n&apos;a encore signé. Le premier mot fera plaisir.</p>
        )}
        {form}
      </section>
    </div>
  )
}
