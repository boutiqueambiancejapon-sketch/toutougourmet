'use client'

import { useState, useSyncExternalStore } from 'react'
import { SantaPaw } from '@/components/compte/santa/SantaPaw'
import { drawCircle, SANTA_BUDGETS, SANTA_MAX, SANTA_MIN } from '@/lib/compte/santa'
import { decodeTicket, encodeTicket, type SantaTicket } from '@/lib/outils/santa-link'
import { waHref } from '@/lib/compte/famille'

// @cdc V3 lot 5 — tirage du secret santa sans compte : les noms des chiens, un budget, puis un lien
// secret par maître à envoyer sur WhatsApp. Le lien ouvre la patte qui dévoile le chien à gâter.

const PAGE = 'https://www.toutou-gourmet.com/outils/secret-santa-chien'
const input = 'h-12 w-full min-w-0 rounded-control border-2 border-ink bg-paper px-4 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-amber'
const noop = () => () => {}
const btn = 'inline-flex min-h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-control px-4 font-semibold no-underline hover:underline'

export function QuickDraw() {
  const [names, setNames] = useState(['', '', ''])
  const [budget, setBudget] = useState(20)
  const [pairs, setPairs] = useState<[string, string][]>([])
  const [error, setError] = useState('')

  const search = useSyncExternalStore(noop, () => window.location.search, () => '')
  const ticket: SantaTicket | null = search ? decodeTicket(new URLSearchParams(search).get('t')) : null

  if (ticket) {
    return (
      <div className="flex flex-col gap-3">
        <SantaPaw turn={`C'est au tour de ${ticket.g} de tirer`} target={ticket.r} revealed={false} wishes={<p className="m-0">{`${ticket.g} offre un cadeau à ${ticket.r}, budget ${ticket.b} €. Des idées plus bas sur cette page.`}</p>} />
        <a href="#idees" className={`${btn} border-2 border-ink bg-paper text-ink`}>Voir les idées de cadeaux</a>
      </div>
    )
  }

  const draw = () => {
    const list = names.map((n) => n.trim().slice(0, 30)).filter(Boolean)
    if (list.length < SANTA_MIN) return setError(`Il faut ${SANTA_MIN} chiens au moins.`)
    if (new Set(list.map((n) => n.toLowerCase())).size !== list.length) return setError('Deux chiens portent le même nom : ajoute une initiale.')
    setError('')
    setPairs(drawCircle(list))
  }

  return (
    <div className="flex flex-col gap-4 rounded-card border border-line bg-paper p-4 md:p-6">
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 font-semibold text-ink">Les chiens du groupe</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {names.map((n, i) => (
            <input key={i} value={n} maxLength={30} aria-label={`Chien ${i + 1}`} placeholder={`Chien ${i + 1}`} className={input} onChange={(e) => { setNames(names.map((x, j) => (j === i ? e.target.value : x))); setPairs([]) }} />
          ))}
        </div>
        {names.length < SANTA_MAX ? (
          <button type="button" onClick={() => setNames([...names, ''])} className={`${btn} self-start border-0 bg-transparent px-0 text-orange-ink underline`}>
            + Ajouter un chien
          </button>
        ) : null}
      </fieldset>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
        Budget par chien
        <select value={budget} onChange={(e) => { setBudget(Number(e.target.value)); setPairs([]) }} className={`${input} appearance-none`}>
          {SANTA_BUDGETS.map((b) => <option key={b} value={b}>{`${b} €`}</option>)}
        </select>
      </label>
      {error ? <p role="alert" className="m-0 font-semibold text-orange-ink">{error}</p> : null}
      <button type="button" onClick={draw} className={`${btn} border-0 bg-orange text-ink`}>Tirer au sort</button>
      {pairs.length ? (
        <div className="flex flex-col gap-2 border-t border-line pt-4" aria-live="polite">
          <p className="m-0 text-[15px] text-ink-2">Tirage fait. Envoie à chaque maître son lien : il découvre seul le chien à gâter, les autres restent secrets.</p>
          <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
            {pairs.map(([g, r]) => {
              const url = `${PAGE}?t=${encodeTicket({ g, r, b: budget })}`
              return (
                <li key={g} className="flex flex-wrap items-center justify-between gap-2 rounded-box bg-cream-2 px-3 py-2">
                  <b className="text-ink">{`Lien de ${g}`}</b>
                  <a href={waHref(`Secret santa des chiens : touche la patte pour savoir à qui ${g} offre un cadeau (budget ${budget} €). ${url}`)} target="_blank" rel="noopener noreferrer" className={`${btn} bg-green-ink text-paper`}>
                    Envoyer sur WhatsApp
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
