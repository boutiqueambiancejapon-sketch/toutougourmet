'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useState, useSyncExternalStore } from 'react'
import { hasSessionHint } from '@/lib/account-hint'
import { useInviteTracking } from '@/components/cro/useSignupInvite'
import { profilHref, RAIL_BTN, RAIL_CARD } from './rail-links'

// @cdc V3 — carte « profil du chien » de la colonne de droite (maquettes public.html et scanner-boutique.html).
// Le prénom (et le poids si demandé) suit le visiteur jusqu'au formulaire du chien, après l'inscription.
// Compte déjà ouvert sur ce navigateur (témoin tg_compte) : un lien vers son espace à la place du formulaire.

const noop = () => () => {}

interface RailProfilProps {
  titre: string
  texte: string
  bouton?: string
  race?: { slug: string; name: string }
  poids?: boolean
}

export function RailProfil({ titre, texte, bouton = 'Calculer sa ration', race, poids = false }: RailProfilProps) {
  const router = useRouter()
  const ids = useId()
  const [nom, setNom] = useState('')
  const [kg, setKg] = useState('')
  const signedIn = useSyncExternalStore(noop, hasSessionHint, () => false)
  // Vue et clic mesurés (mission 127) : avant, seule le clic l'était.
  const { ref, onClick } = useInviteTracking<HTMLFormElement>('rail-profil', !signedIn, 'prenom')

  if (signedIn) {
    return (
      <div className={RAIL_CARD}>
        <p className="m-0 font-display text-lg font-black leading-tight text-ink">Le profil de ton chien</p>
        <p className="m-0 text-sm leading-relaxed text-ink-2">Sa ration, ses pesées et ses aliments notés t’attendent dans ton espace.</p>
        <Link href="/compte" className={`${RAIL_BTN} bg-orange text-ink`}>Ouvrir mon espace</Link>
      </div>
    )
  }

  return (
    <form
      ref={ref}
      className={RAIL_CARD}
      data-cta="rail-profil"
      onSubmit={(e) => {
        e.preventDefault()
        onClick()
        router.push(profilHref('rail-profil', { nom, poids: kg, race: race?.slug }))
      }}
    >
      <div className="flex items-center gap-3">
        <Image src="/images/hero/tete-shiba.webp" alt="" width={44} height={44} className="size-11 shrink-0 rounded-full bg-amber-bg object-cover" />
        <p className="m-0 font-display text-lg font-black leading-tight text-ink">{titre}</p>
      </div>
      <p className="m-0 text-sm leading-relaxed text-ink-2">{texte}</p>
      <label htmlFor={`${ids}-nom`} className="sr-only">Prénom de ton chien</label>
      <input
        id={`${ids}-nom`}
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        maxLength={40}
        autoComplete="off"
        placeholder={race ? `Prénom de ton ${race.name.toLowerCase()}` : 'Prénom de ton chien'}
        className="min-h-11 w-full rounded-control border border-line bg-paper px-3 text-[15px] text-ink"
      />
      {poids ? (
        <>
          <label htmlFor={`${ids}-kg`} className="sr-only">Son poids en kg</label>
          <input
            id={`${ids}-kg`}
            value={kg}
            onChange={(e) => setKg(e.target.value)}
            inputMode="decimal"
            placeholder="Son poids, en kg"
            className="min-h-11 w-full rounded-control border border-line bg-paper px-3 text-[15px] text-ink"
          />
        </>
      ) : null}
      <button type="submit" className={`${RAIL_BTN} cursor-pointer border-0 bg-orange text-ink`}>{bouton}</button>
      <p className="m-0 text-[13px] text-ink-3">Gratuit, sans application.</p>
    </form>
  )
}
