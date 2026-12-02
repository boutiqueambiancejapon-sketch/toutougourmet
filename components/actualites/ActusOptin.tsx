'use client'

// @cdc actualites — encart d'inscription au mail des actus (3 par semaine), sous le hub et chaque actualité.
import { useActionState } from 'react'
import { subscribeActus } from '@/app/(fr)/actualites/actions'

export function ActusOptin() {
  const [state, action, pending] = useActionState(subscribeActus, '')
  return (
    <section aria-labelledby="actus-optin" className="flex flex-col gap-3 rounded-2xl bg-bg-surface-2 p-5">
      <h2 id="actus-optin" className="m-0 font-display text-xl font-black text-ink">Les actus du chien dans ta boîte mail</h2>
      <p className="m-0 text-ink-2">Lundi, mercredi et vendredi à 8 h 30 : l’histoire insolite du jour, les nouveautés et une offre partenaire. Désinscription en un clic.</p>
      {state === 'ok' ? (
        <p className="m-0 font-bold text-green-ink" role="status">C’est noté : ton premier mail arrive lundi, mercredi ou vendredi à 8 h 30.</p>
      ) : (
        <form action={action} className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="actus-email" className="sr-only">Ton adresse e-mail</label>
          <input id="actus-email" name="email" type="email" required autoComplete="email" placeholder="ton@email.fr" className="min-w-0 flex-1 rounded-xl border border-line bg-bg-surface px-4 py-3 text-base text-ink" />
          <input name="site" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={pending} className="whitespace-nowrap rounded-xl bg-ink px-5 py-3 font-bold text-bg-surface">Je m’inscris</button>
        </form>
      )}
      {state === 'invalid' && <p className="m-0 text-sm text-ink-2" role="alert">Cette adresse e-mail ne semble pas valide.</p>}
      {state === 'error' && <p className="m-0 text-sm text-ink-2" role="alert">L’inscription n’a pas marché. Réessaie dans un instant.</p>}
    </section>
  )
}
