import type { MonthlyGuide } from '@/data/guides-du-mois'
import { OG_COLORS as C } from '../tokens'
import { u } from '../fiche/scale'
import { H2, Lead, Page, monthName } from './parts'

// @cdc V3 lot 5 — page 3 du guide : la recette du mois (ingrédients, étapes numérotées, repères).
export function GuideRecipe({ g }: { g: MonthlyGuide }) {
  const r = g.recipe
  return (
    <Page title={g.title} n={3}>
      <div style={{ display: 'flex', alignSelf: 'flex-start', background: C.greenBg, color: C.greenInk, borderRadius: u(20), padding: `${u(5)}px ${u(12)}px`, fontSize: u(10.5), fontWeight: 700, marginBottom: u(12) }}>{`Recette de ${monthName(g.month)}`}</div>
      <H2>{r.title}</H2>
      <Lead>{r.lead}</Lead>
      <div style={{ display: 'flex', gap: u(24) }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: u(270), background: C.amberBg, borderRadius: u(12), padding: `${u(18)}px ${u(18)}px`, gap: u(12) }}>
          <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(18) }}>Ingrédients</span>
          {r.ingredients.map((i) => (
            <span key={i} style={{ display: 'flex', fontSize: u(13.5), lineHeight: 1.35, borderBottom: `${u(1)}px solid ${C.line}`, paddingBottom: u(7) }}>{i}</span>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: u(20) }}>
          {r.steps.map((s, i) => (
            <div key={s} style={{ display: 'flex', gap: u(12), alignItems: 'flex-start' }}>
              <span style={{ display: 'flex', width: u(28), height: u(28), borderRadius: u(14), background: C.ink, color: C.white, alignItems: 'center', justifyContent: 'center', fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(13), flexShrink: 0 }}>{i + 1}</span>
              <span style={{ fontSize: u(14), lineHeight: 1.5, paddingTop: u(3) }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: u(8), marginTop: u(30), flexWrap: 'wrap' }}>
        {r.tags.map((t) => (
          <span key={t} style={{ display: 'flex', background: C.white, border: `${u(1)}px solid ${C.line}`, borderRadius: u(20), padding: `${u(6)}px ${u(12)}px`, fontSize: u(10.5), fontWeight: 700 }}>{t}</span>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', background: C.ink, color: C.white, borderRadius: u(12), padding: `${u(16)}px ${u(20)}px`, marginTop: u(26) }}>
        <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(16), marginBottom: u(6) }}>{`Combien de mini-os pour un ${g.breedName.toLowerCase()} ?`}</span>
        <span style={{ fontSize: u(12.5), lineHeight: 1.5 }}>{r.treat}</span>
      </div>
    </Page>
  )
}
