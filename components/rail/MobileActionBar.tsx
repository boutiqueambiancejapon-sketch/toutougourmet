'use client'

import Link from 'next/link'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { hasSessionHint } from '@/lib/account-hint'
import { CONSENT_BANNER_EVENT, isConsentBannerOpen, isPopupOpen, POPUP_EVENT } from '@/lib/guide/popup-state'
import { profilHref } from './rail-links'

// @cdc V3 — barre du bas sur mobile (maquette public.html) : « Créer le profil de mon chien » et « Scanner ».
// Elle apparaît après un écran défilé et prend alors la place de la barre d'onglets (html[data-sticky], comme
// les bandeaux partenaires de components/blog/StickyBar.tsx) ; revenu en haut de page, les onglets reviennent.
// Une page qui a déjà un bandeau partenaire collant ne l'affiche pas (prop `enabled` à false).
// Boutique (prop `filtrer`) : « Filtrer » remplace « Scanner » et ouvre le tiroir des filtres (FILTRER_EVENT).

const noop = () => () => {}
const SECOND = 'inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control border border-ink bg-paper px-4 text-[15px] font-semibold text-ink'

function onPopupChange(cb: () => void): () => void {
  window.addEventListener(POPUP_EVENT, cb)
  window.addEventListener(CONSENT_BANNER_EVENT, cb)
  return () => {
    window.removeEventListener(POPUP_EVENT, cb)
    window.removeEventListener(CONSENT_BANNER_EVENT, cb)
  }
}

function useBelowFirstScreen(): boolean {
  const [below, setBelow] = useState(false)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const footer = document.querySelector('footer')
      const footerVisible = footer ? footer.getBoundingClientRect().top < window.innerHeight : false
      setBelow(window.scrollY > window.innerHeight * 0.8 && !footerVisible)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [])
  return below
}

export function MobileActionBar({ race, enabled = true, filtrer = false }: { race?: string; enabled?: boolean; filtrer?: boolean }) {
  const below = useBelowFirstScreen()
  const signedIn = useSyncExternalStore(noop, hasSessionHint, () => false)
  const popup = useSyncExternalStore(onPopupChange, () => isPopupOpen() || isConsentBannerOpen(), () => false)
  const shown = enabled && below && !popup
  useEffect(() => {
    if (!shown) return
    const html = document.documentElement
    if (html.dataset.sticky) return
    html.dataset.sticky = 'profil'
    return () => {
      if (html.dataset.sticky === 'profil') delete html.dataset.sticky
    }
  }, [shown])
  if (!enabled) return null
  return (
    <div
      aria-hidden={!shown}
      className={`v2 tg-barre-bas fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-paper px-3.5 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] lg:hidden ${shown ? '' : 'pointer-events-none translate-y-full opacity-0'}`}
    >
      <Link
        href={signedIn ? '/compte' : profilHref('barre-mobile', { race })}
        tabIndex={shown ? 0 : -1}
        data-cta="barre-profil"
        className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-control bg-orange px-3 text-[15px] font-semibold text-ink no-underline"
      >
        {signedIn ? 'Ouvrir mon espace' : 'Créer le profil de mon chien'}
      </Link>
      {filtrer ? (
        <button type="button" tabIndex={shown ? 0 : -1} onClick={() => window.dispatchEvent(new Event('tg:filtrer'))} className={SECOND}>Filtrer</button>
      ) : (
        <Link href="/scanner" tabIndex={shown ? 0 : -1} data-cta="barre-scanner" className={`${SECOND} no-underline`}>Scanner</Link>
      )}
    </div>
  )
}
