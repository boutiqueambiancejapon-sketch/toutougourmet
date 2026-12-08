// @cdc 06-seo — carte réponse « Le chien peut-il manger… ? » (règle du propriétaire du 08/12/2026) :
// la question, le verdict en gros avec sa condition, la photo de la page, l'identité Toutou Gourmet.
// Rendu par next/og (flexbox uniquement). Sécurité : « Non » toujours en rouge plein.
import { OG_COLORS as C, OG_TONES, type OgTone, type Verdict } from './tokens'
import { ANSWER_CARD_SIZE as SIZE } from '@/lib/answer-card'

export const ANSWER_PHOTO = { width: 440, height: 582 } as const

const ICONS: Record<Verdict, string> = {
  oui: '<path d="M6 13l4 4 9-10"/>',
  moderation: '<path d="M12 6v8"/><path d="M12 18.5v.5"/>',
  danger: '<path d="M7 7l10 10M17 7L7 17"/>',
}

const TONES: Record<Verdict, { bg: string; ink: string; disc: string; stroke: string }> = {
  oui: { bg: C.green, ink: C.ink, disc: C.greenInk, stroke: C.white },
  moderation: { bg: C.amber, ink: C.ink, disc: C.orange, stroke: C.white },
  danger: { bg: C.danger, ink: C.white, disc: C.white, stroke: C.danger },
}

function iconUri(verdict: Verdict): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${TONES[verdict].stroke}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[verdict]}</svg>`
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

function questionSize(q: string): number {
  if (q.length <= 38) return 56
  if (q.length <= 50) return 50
  return 44
}

interface AnswerCardProps {
  question: string
  verdict: Verdict
  word: string
  note: string
  pill: { label: string; tone: OgTone }
  photo: string | null
}

export function AnswerCardImage({ question, verdict, word, note, pill, photo }: AnswerCardProps) {
  const tone = TONES[verdict]
  const pillTone = OG_TONES[pill.tone]
  const long = word.length > 6
  const textWidth = photo ? SIZE.width - ANSWER_PHOTO.width - 48 : SIZE.width
  return (
    <div style={{ display: 'flex', width: SIZE.width, height: SIZE.height, background: C.cream, fontFamily: 'DM Sans' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: textWidth, height: SIZE.height, padding: '44px 36px 40px 56px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <span style={{ display: 'flex', alignSelf: 'flex-start', background: pillTone.bg, color: pillTone.ink, fontWeight: 700, fontSize: 24, padding: '8px 20px', borderRadius: 999 }}>
            {pill.label}
          </span>
          <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: questionSize(question), lineHeight: 1.05, letterSpacing: -1.5, color: C.ink }}>{question}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignSelf: 'flex-start', alignItems: 'center', gap: 18, background: tone.bg, borderRadius: 24, padding: '10px 30px 10px 12px' }}>
            <div style={{ display: 'flex', width: 72, height: 72, borderRadius: 999, background: tone.disc, alignItems: 'center', justifyContent: 'center' }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- next/og : next/image indisponible */}
              <img src={iconUri(verdict)} width={48} height={48} alt="" />
            </div>
            <span style={{ fontFamily: 'Fraunces', fontWeight: 900, fontSize: long ? 50 : 76, color: tone.ink, lineHeight: 1 }}>{word}</span>
          </div>
          <span style={{ fontFamily: 'DM Sans', fontWeight: 700, fontSize: 34, color: C.ink2, lineHeight: 1.15 }}>{note}</span>
        </div>
        <div style={{ display: 'flex', gap: 10, fontFamily: 'Fraunces', fontWeight: 900, fontSize: 34, color: C.ink }}>
          <span>Toutou</span>
          <span style={{ color: C.orange }}>Gourmet</span>
        </div>
      </div>
      {photo ? (
        <div style={{ display: 'flex', padding: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og : next/image indisponible */}
          <img src={photo} width={ANSWER_PHOTO.width} height={ANSWER_PHOTO.height} alt="" style={{ objectFit: 'cover', borderRadius: 32 }} />
        </div>
      ) : null}
    </div>
  )
}
