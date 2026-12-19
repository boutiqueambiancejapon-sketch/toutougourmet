'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'
import { profilHref } from '@/components/rail/rail-links'
import type { SignupPlace } from '@/lib/signup-places'
import { useInviteTracking, useSignedIn } from './useSignupInvite'

// @cdc CRO compte (mission 127, 19/12/2026) — invitation par le prénom du chien, sur le modèle de la carte
// « Ton chien ? » des maquettes hub race et classement : un champ, un bouton « Calculer sa ration ».
// Le prénom (et la race) suit le visiteur jusqu'au formulaire du chien, après l'inscription.
// Masquée quand un compte est connecté. Vue et clic mesurés avec variant='prenom'.

interface PrenomInviteProps {
  place: SignupPlace
  title: string
  text: string
  race?: { slug: string; name: string }
  className?: string
}

export function PrenomInvite({ place, title, text, race, className = '' }: PrenomInviteProps) {
  const router = useRouter()
  const id = useId()
  const [nom, setNom] = useState('')
  const signedIn = useSignedIn()
  const { ref, onClick } = useInviteTracking<HTMLFormElement>(place, !signedIn, 'prenom')
  if (signedIn) return null
  return (
    <form
      ref={ref}
      aria-labelledby={`${id}-t`}
      data-cta={`prenom-${place}`}
      onSubmit={(e) => {
        e.preventDefault()
        onClick()
        router.push(profilHref(place, { nom, race: race?.slug }))
      }}
      className={`v2 flex flex-col gap-3 rounded-card border-2 border-ink bg-paper p-4 shadow-[5px_5px_0_var(--orange)] sm:p-5 ${className}`}
    >
      <div className="flex items-center gap-3">
        <Image src="/images/hero/tete-shiba.webp" alt="" width={44} height={44} className="size-11 shrink-0 rounded-full bg-amber-bg object-cover" />
        <p id={`${id}-t`} className="m-0 font-display text-xl font-black leading-tight text-ink">{title}</p>
      </div>
      <p className="m-0 text-[15px] leading-relaxed text-ink-2">{text}</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${id}-nom`} className="sr-only">Prénom de ton chien</label>
        <input
          id={`${id}-nom`}
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          maxLength={40}
          autoComplete="off"
          placeholder={race ? `Prénom de ton ${race.name.toLowerCase()}` : 'Prénom de ton chien'}
          className="min-h-12 w-full min-w-0 flex-1 rounded-control border border-line bg-cream px-3 text-[16px] text-ink"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-control border-0 bg-orange px-5 text-[15px] font-semibold text-ink shadow-[0_3px_0_var(--orange-ink)] hover:brightness-105"
        >
          Calculer sa ration
        </button>
      </div>
      <p className="m-0 text-[13px] text-ink-3">Gratuit, sans application. Compte supprimable à tout moment.</p>
    </form>
  )
}
