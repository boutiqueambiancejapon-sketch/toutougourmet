import type { MonthlyGuide } from '@/data/guides-du-mois'
import { OG_COLORS as C } from '../tokens'
import { A4_PX, u } from '../fiche/scale'
import { Logo, monthName } from './parts'

// @cdc V3 lot 5 — couverture magazine du guide du mois : photo pleine page, titre géant, trois
// lignes d'appel, pastille d'alerte, « Préparé pour » le chien du lecteur.

export function GuideCover({ g, photo, dog }: { g: MonthlyGuide; photo: string | null; dog: { name: string; facts: string } | null }) {
  return (
    <div style={{ position: 'relative', display: 'flex', width: A4_PX.width, height: A4_PX.height, background: C.ink, fontFamily: 'DM Sans', color: C.white }}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} width={A4_PX.width} height={A4_PX.height} alt="" style={{ position: 'absolute', left: 0, top: 0, width: A4_PX.width, height: A4_PX.height, objectFit: 'cover' }} />
      ) : null}
      <div style={{ position: 'absolute', left: 0, top: 0, width: A4_PX.width, height: A4_PX.height, display: 'flex', backgroundImage: 'linear-gradient(180deg, rgba(26,17,9,0.6) 0%, rgba(26,17,9,0) 38%, rgba(26,17,9,0) 58%, rgba(26,17,9,0.78) 100%)' }} />
      <div style={{ position: 'absolute', left: u(42), right: u(42), top: u(36), display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `${u(1)}px solid rgba(255,255,255,0.5)`, paddingBottom: u(9) }}>
          <Logo light size={16} />
          <span style={{ fontSize: u(10), fontWeight: 700, letterSpacing: u(0.5) }}>{`Le guide du mois · ${monthName(g.month)} · n° ${g.issue}`}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: u(18), fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(66), lineHeight: 0.95 }}>
          <span>{g.coverTitle[0]}</span>
          <span>{g.coverTitle[1]}</span>
        </div>
      </div>
      <div style={{ position: 'absolute', right: u(42), top: u(250), display: 'flex', background: C.orange, color: C.ink, fontSize: u(11), fontWeight: 700, padding: `${u(7)}px ${u(12)}px`, borderRadius: u(6), transform: 'rotate(4deg)', boxShadow: `${u(4)}px ${u(4)}px 0 ${C.ink}` }}>{g.sticker}</div>
      <div style={{ position: 'absolute', left: u(42), bottom: u(46), width: u(300), display: 'flex', flexDirection: 'column', gap: u(12) }}>
        {g.coverLines.map((l) => (
          <div key={l.big} style={{ display: 'flex', flexDirection: 'column', borderLeft: `${u(3)}px solid ${C.orange}`, paddingLeft: u(11) }}>
            <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(21), lineHeight: 1 }}>{l.big}</span>
            <span style={{ fontSize: u(11.5), marginTop: u(3) }}>{l.text}</span>
          </div>
        ))}
      </div>
      {dog ? (
        <div style={{ position: 'absolute', right: u(42), bottom: u(46), display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.93)', color: C.ink, borderRadius: u(30), padding: `${u(8)}px ${u(16)}px`, fontSize: u(10.5), lineHeight: 1.3 }}>
          <span>Préparé pour</span>
          <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: u(15) }}>{dog.name}</span>
          {dog.facts ? <span>{dog.facts}</span> : null}
        </div>
      ) : null}
    </div>
  )
}
