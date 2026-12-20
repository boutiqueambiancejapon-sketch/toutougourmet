import type { MonthlyGuide } from '@/data/guides-du-mois'
import { OG_COLORS as C } from '../tokens'
import { u } from '../fiche/scale'
import { H2, Lead, Page } from './parts'

// @cdc V3 lot 5 — page 4 du guide : « Le point sur » le chien du lecteur (chiffres de son profil,
// rien d'inventé : une ligne absente est un champ vide), QR vers son profil.

export interface GuideDogSheet {
  name: string
  rows: [string, string][]
  qr: string
}

export function GuideDog({ g, dog }: { g: MonthlyGuide; dog: GuideDogSheet }) {
  return (
    <Page title={g.title} n={4}>
      <H2>{`Le point sur ${dog.name}`}</H2>
      <Lead>Les chiffres de son profil le jour où tu as ouvert ce guide.</Lead>
      <div style={{ display: 'flex', flexDirection: 'column', background: C.white, borderRadius: u(12), border: `${u(1)}px solid ${C.line}` }}>
        {dog.rows.map(([k, v], i) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${u(16)}px ${u(20)}px`, borderTop: i ? `${u(1)}px solid ${C.line}` : 'none' }}>
            <span style={{ fontSize: u(14), color: C.ink2 }}>{k}</span>
            <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(20) }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: u(20), alignItems: 'center', background: C.amberBg, borderRadius: u(12), padding: `${u(16)}px ${u(18)}px`, marginTop: u(26) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dog.qr} width={u(96)} height={u(96)} alt="" style={{ width: u(96), height: u(96), background: C.white, borderRadius: u(8) }} />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(16), marginBottom: u(4) }}>{`Ouvrir le profil de ${dog.name}`}</span>
          <span style={{ fontSize: u(11.5), lineHeight: 1.45, color: C.ink2 }}>Scanne ce code pour noter sa pesée du mois et retrouver tes guides dans ta bibliothèque.</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: u(10), marginTop: u(26) }}>
        <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(18) }}>{`Ce mois-ci pour ${dog.name}`}</span>
        {g.checklist.map((c) => (
          <div key={c} style={{ display: 'flex', alignItems: 'center', gap: u(12), fontSize: u(13.5) }}>
            <span style={{ display: 'flex', width: u(20), height: u(20), borderRadius: u(5), border: `${u(2)}px solid ${C.ink}`, flexShrink: 0 }} />
            {c}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', marginTop: u(26), fontSize: u(11.5), color: C.ink2 }}>Le prochain guide arrive le mois prochain, dans ta bibliothèque et par e-mail.</div>
    </Page>
  )
}
