'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import { authClient } from '@/lib/auth-client'
import { track } from '@/lib/analytics'
import { authErrorMessage } from './auth-errors'
import { FormNotice, SubmitButton, TextField } from './fields'

// @cdc lot 4 — inscription : prénom, e-mail, mot de passe. Le compte s'ouvre tout de suite ; le lien
// reçu par e-mail confirme l'adresse (décision du 2026-11-06).
// @cdc lettre — case « Recevoir la lettre et le guide du mois », décochée par défaut (RGPD, mission du
// 20/12/2026) : cochée, l'adresse rejoint la liste de la lettre (/api/contact, source « compte »).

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
    if (data.get('lettre') === 'oui') await joinNewsletter(email)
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
      <label className="flex min-h-11 items-start gap-3 text-[15px] leading-snug text-ink">
        <input type="checkbox" name="lettre" value="oui" className="mt-0.5 size-5 shrink-0 accent-[var(--color-ink)]" />
        Recevoir la lettre et le guide du mois (un e-mail par mois, désinscription en un clic)
      </label>
      <SubmitButton pending={pending}>
        <span className="xs:hidden">Créer mon compte</span>
        <span className="hidden xs:inline">Créer mon compte gratuit</span>
      </SubmitButton>
      <p className="m-0 text-sm text-ink-2">
        Déjà un compte ?{' '}
        <Link href={`/compte/connexion?retour=${encodeURIComponent(returnTo)}`} className="font-semibold text-orange-ink underline underline-offset-2">
          Se connecter
        </Link>
      </p>
    </form>
  )
}

/** Inscription à la lettre après la création du compte ; un échec ne bloque pas l'arrivée dans le compte. */
async function joinNewsletter(email: string): Promise<void> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source: 'compte' }),
      keepalive: true,
    })
    if (res.ok) track('Newsletter Signup', { place: 'compte' })
  } catch {
    // Réseau coupé : le compte est créé quand même, l'adresse reste hors de la lettre.
  }
}
