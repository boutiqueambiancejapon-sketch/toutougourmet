'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { track } from '@/lib/analytics'
import { profilHref } from '@/components/rail/rail-links'

// @cdc V3 — dernier bloc de /carnet-de-sante-chien : le prénom du chien suit le visiteur jusqu'au formulaire du
// chien, après l'inscription (e-mail et mot de passe sur la page suivante).
export function CarnetCta() {
  const router = useRouter()
  const [nom, setNom] = useState('')
  return (
    <section aria-labelledby="carnet-cta" className="relative mt-16 rounded-[24px] bg-amber-bg px-5 pt-16 pb-10 text-center md:px-10">
      <Image src="/images/hero/tete-shiba.webp" alt="" width={140} height={140} className="absolute -top-[86px] left-1/2 h-[140px] w-[140px] -translate-x-1/2" />
      <h2 id="carnet-cta" className="m-0 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-black leading-tight text-ink">Crée le profil de ton chien</h2>
      <p className="m-0 mt-2 text-ink-2">Son prénom maintenant, ton e-mail juste après.</p>
      <form
        className="mx-auto mt-6 flex max-w-[560px] flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault()
          track('Account Invite Click', { place: 'page-carnet' })
          router.push(profilHref('page-carnet', { nom }))
        }}
      >
        <label htmlFor="carnet-nom" className="sr-only">Prénom de ton chien</label>
        <input
          id="carnet-nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          maxLength={40}
          autoComplete="off"
          placeholder="Son prénom"
          className="min-h-12 flex-1 rounded-control border-[1.5px] border-ink bg-paper px-4 text-base text-ink"
        />
        <button type="submit" className="min-h-12 cursor-pointer whitespace-nowrap rounded-control border-0 bg-orange px-6 font-bold text-ink shadow-[3px_3px_0_var(--ink)]">
          Créer son profil
        </button>
      </form>
    </section>
  )
}
