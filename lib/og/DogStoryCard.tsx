import { OG_COLORS as C } from './tokens'

// @cdc V3 lot 5 — carte d'identité du chien au format story (1080 × 1920), maquette
// toutou-v3/compte.html#carte : photo, niveau, prénom, race et âge, chiffres choisis par le maître,
// badges gagnés, adresse du site. Rendu par next/og (pas de variables CSS : tokens recopiés).

export interface DogStoryData {
  name: string
  line: string
  level: string
  photo: string | null
  stats: { value: string; label: string }[]
  badges: string[]
}

export function DogStoryCard({ name, line, level, photo, stats, badges }: DogStoryData) {
  return (
    <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', background: C.ink, padding: 56, fontFamily: 'DM Sans' }}>
      <div style={{ position: 'relative', display: 'flex', height: 1040, borderRadius: 56, overflow: 'hidden', background: C.amber, alignItems: 'center', justifyContent: 'center' }}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} width={968} height={1040} alt="" style={{ width: 968, height: 1040, objectFit: 'cover' }} />
        ) : (
          <div style={{ display: 'flex', fontFamily: 'Fraunces', fontWeight: 900, fontSize: 420, color: C.amberInk }}>{name.slice(0, 1).toUpperCase()}</div>
        )}
        <div style={{ position: 'absolute', left: 36, bottom: 36, display: 'flex', background: C.white, color: C.ink, borderRadius: 22, padding: '16px 28px', fontSize: 40, fontWeight: 700 }}>{level}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, paddingTop: 52, color: C.cream }}>
        <div style={{ display: 'flex', fontFamily: 'Fraunces', fontWeight: 900, fontSize: name.length > 10 ? 110 : 150, lineHeight: 1 }}>{name}</div>
        {line ? <div style={{ display: 'flex', marginTop: 18, fontSize: 46, color: C.line2 }}>{line}</div> : null}
        {stats.length ? (
          <div style={{ display: 'flex', gap: 24, marginTop: 48 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column', flex: 1, background: '#2A1F15', borderRadius: 32, padding: '26px 28px' }}>
                <div style={{ display: 'flex', fontFamily: 'Fraunces', fontWeight: 900, fontSize: 76, color: C.orange }}>{s.value}</div>
                <div style={{ display: 'flex', fontSize: 34, color: C.line2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        ) : null}
        {badges.length ? (
          <div style={{ display: 'flex', gap: 18, marginTop: 36 }}>
            {badges.map((b, i) => (
              <div key={`${b}-${i}`} style={{ display: 'flex', width: 92, height: 92, borderRadius: 46, background: C.amber, color: C.amberInk, alignItems: 'center', justifyContent: 'center', fontFamily: 'Fraunces', fontWeight: 900, fontSize: 44 }}>{b}</div>
            ))}
          </div>
        ) : null}
        <div style={{ display: 'flex', marginTop: 'auto', alignItems: 'center', gap: 18, fontSize: 42, fontWeight: 700, color: C.cream }}>
          <div style={{ display: 'flex', width: 22, height: 22, borderRadius: 11, background: C.orange }} />
          toutou-gourmet.com
        </div>
      </div>
    </div>
  )
}
