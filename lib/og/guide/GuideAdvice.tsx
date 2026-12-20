import type { MonthlyGuide } from '@/data/guides-du-mois'
import { OG_COLORS as C } from '../tokens'
import { u } from '../fiche/scale'
import { H2, Lead, Page } from './parts'

// @cdc V3 lot 5 — page 2 du guide : la question du mois, la réponse encadrée, le tableau de ration,
// quatre conseils en tuiles, l'alerte de sécurité.

const TILE_BG = [C.roseBg, C.greenBg, C.amberBg, '#E6F0FB']

export function GuideAdvice({ g }: { g: MonthlyGuide }) {
  const a = g.advice
  return (
    <Page title={g.title} n={2}>
      <H2>{a.question}</H2>
      <Lead>{a.lead}</Lead>
      <div style={{ display: 'flex', background: C.white, border: `${u(1.5)}px solid ${C.ink}`, borderRadius: u(12), padding: `${u(14)}px ${u(18)}px`, boxShadow: `${u(5)}px ${u(5)}px 0 ${C.ink}`, fontSize: u(13.5), lineHeight: 1.5, marginBottom: u(24) }}>{a.answer}</div>
      <div style={{ display: 'flex', flexDirection: 'column', background: C.white, borderRadius: u(12), overflow: 'hidden' }}>
        <div style={{ display: 'flex', background: C.amber, fontSize: u(10), fontWeight: 700, padding: `${u(8)}px ${u(12)}px` }}>
          <span style={{ flex: 2 }}>{a.table.head[0]}</span>
          <span style={{ flex: 1 }}>{a.table.head[1]}</span>
          <span style={{ flex: 1 }}>{a.table.head[2]}</span>
        </div>
        {a.table.rows.map((r) => (
          <div key={r[0]} style={{ display: 'flex', alignItems: 'center', borderTop: `${u(1)}px solid ${C.line}`, fontSize: u(12.5), padding: `${u(10)}px ${u(14)}px` }}>
            <span style={{ flex: 2 }}>{r[0]}</span>
            <span style={{ flex: 1, fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(14) }}>{r[1]}</span>
            <span style={{ flex: 1 }}>{r[2]}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', fontSize: u(9.5), color: C.ink2, marginTop: u(6), marginBottom: u(20) }}>{a.table.note}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(12) }}>
        {a.tiles.map((t, i) => (
          <div key={t.title} style={{ display: 'flex', flexDirection: 'column', width: u(359), background: TILE_BG[i % 4], borderRadius: u(12), padding: `${u(16)}px ${u(16)}px` }}>
            <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(15.5), marginBottom: u(4) }}>{t.title}</span>
            <span style={{ fontSize: u(12), lineHeight: 1.5, color: C.ink2 }}>{t.text}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: u(12), alignItems: 'flex-start', background: C.ink, color: C.white, borderRadius: u(12), padding: `${u(14)}px ${u(18)}px`, marginTop: u(26) }}>
        <span style={{ display: 'flex', width: u(26), height: u(26), borderRadius: u(13), background: C.orange, color: C.ink, alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: u(15), flexShrink: 0 }}>!</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(15), marginBottom: u(4) }}>{a.alert.title}</span>
          <span style={{ fontSize: u(12.5), lineHeight: 1.5 }}>{a.alert.text}</span>
        </div>
      </div>
    </Page>
  )
}
