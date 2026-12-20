'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import { authClient } from '@/lib/auth-client'
import { track } from '@/lib/analytics'
import { authErrorMessage } from './auth-errors'
import { FormNotice, SubmitButton, TextField } from './fields'

// @cdc lot 4 — inscription : prénom, e-mail, mot de passe. Le compte s'ouvre tout de suite ; le lien
// reçu par e-mail confirme l'adresse (décision du 2026-11-06).
// @cdc lettre — plus de case (propriétaire, 20/12/2026 : trop de friction). L'inscription vaut accord pour la lettre,
// annoncé en « bonus » sous le bouton ; l'ajout à la liste se fait côté serveur (lib/server/optin-compte.ts).

export function SignUpForm({ returnTo }: { returnTo: string }) {
  const id = useId()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const email = String(data.get('email') ?? '').trim()
    setPending(true)
    setError('')
    const { error: err } = await authClient.signUp.email({
      name: String(data.get('name') ?? '').trim(),
      email,
      password: String(data.get('password') ?? ''),
      callbackURL: `${returnTo}${returnTo.includes('?') ? '&' : '?'}bienvenue=1`,
    })
    if (err) {
      setPending(false)
      return setError(authErrorMessage(err))
    }
    track('Account Signup', { step: 'form' })
    window.location.assign(returnTo)
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
      {error ? <FormNotice tone="error">{error}</FormNotice> : null}
      <TextField id={`${id}-name`} name="name" label="Ton prénom" autoComplete="given-name" required maxLength={60} />
      <TextField id={`${id}-email`} name="email" label="Ton e-mail" type="email" autoComplete="email" inputMode="email" required />
      <TextField
        id={`${id}-pw`}
        name="password"
        label="Mot de passe"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        maxLength={128}
        hint="8 caractères au moins."
      />
      <SubmitButton pending={pending}>
        <span className="xs:hidden">Créer mon compte</span>
        <span className="hidden xs:inline">Créer mon compte gratuit</span>
      </SubmitButton>
      <p className="m-0 flex items-start gap-2 text-[15px] leading-snug text-ink">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-orange-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
        </svg>
        <span>
          <strong>Bonus :</strong> le guide du mois en PDF et nos bons plans, par e-mail. Désinscription en un clic.
        </span>
      </p>
      <p className="m-0 text-sm text-ink-2">
        Déjà un compte ?{' '}
        <Link href={`/compte/connexion?retour=${encodeURIComponent(returnTo)}`} className="font-semibold text-orange-ink underline underline-offset-2">
          Se connecter
        </Link>
      </p>
    </form>
  )
}
