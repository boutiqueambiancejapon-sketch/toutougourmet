import type { ReactNode } from 'react'
import { OG_COLORS as C } from '../tokens'
import { A4_PX, u } from '../fiche/scale'

// @cdc V3 lot 5 — briques des pages du guide du mois (A4 rendu à 2× par next/og), modèle validé
// toutou-v3/guide-pdf.html : en-tête, pied de page, titre de section.

export const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
export const monthName = (yyyymm: string) => MONTHS[Number(yyyymm.slice(5, 7)) - 1]

export function Logo({ light = false, size = 13 }: { light?: boolean; size?: number }) {
  return (
    <span style={{ display: 'flex', fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(size), color: light ? C.white : C.ink }}>
      Toutou<span style={{ color: C.orange, marginLeft: u(4) }}>Gourmet</span>
    </span>
  )
}

export function Page({ title, n, children }: { title: string; n: number; children: ReactNode }) {
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: A4_PX.width, height: A4_PX.height, background: C.cream, padding: `${u(52)}px ${u(48)}px ${u(70)}px`, fontFamily: 'DM Sans', color: C.ink }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: u(26) }}>
        <Logo />
        <span style={{ fontSize: u(9.5), fontWeight: 700, letterSpacing: u(0.8), color: C.orange }}>{`${title.toUpperCase()} · ${n}`}</span>
      </div>
      {children}
      <div style={{ position: 'absolute', left: u(48), right: u(48), bottom: u(28), display: 'flex', justifyContent: 'space-between', borderTop: `${u(1)}px solid ${C.line}`, paddingTop: u(8), fontSize: u(9), color: C.ink2 }}>
        <span>toutou-gourmet.com</span>
        <span>{n}</span>
      </div>
    </div>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(30), lineHeight: 1.05, marginBottom: u(10) }}>{children}</div>
}

export function Lead({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', fontSize: u(13.5), lineHeight: 1.45, color: C.ink2, marginBottom: u(20) }}>{children}</div>
}
