// @cdc compte V3 — petit graphique en barres de l'accueil du chien (maquette : coût par jour,
// friandises par semaine). SVG rendu serveur, couleurs par variables CSS, dernière barre en orange.

interface Bar {
  label: string
  value: number
  /** Texte de l'infobulle et de la lecture d'écran */
  title: string
}

interface BarsProps {
  bars: Bar[]
  label: string
  /** Valeur au-dessus de chaque barre (semaines) ; non pour 30 barres serrées */
  showValues?: boolean
  /** Ligne pointillée de la moyenne */
  average?: number
  /** Étiquettes sous l'axe : toutes, ou seulement la première et la dernière */
  axis?: 'all' | 'ends'
}

const W = 300
const H = 130
const TOP = 16
const BOTTOM = 112

export function Bars({ bars, label, showValues = false, average, axis = 'all' }: BarsProps) {
  const max = Math.max(...bars.map((b) => b.value), average ?? 0, 1)
  const step = W / bars.length
  const width = Math.max(3, step * (bars.length > 12 ? 0.62 : 0.56))
  const y = (v: number) => BOTTOM - (v / max) * (BOTTOM - TOP)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="mt-1.5 block h-auto w-full">
      {bars.map((b, i) => {
        const x = i * step + (step - width) / 2
        const last = i === bars.length - 1
        const h = Math.max(b.value > 0 ? 2 : 0, BOTTOM - y(b.value))
        return (
          <g key={`${b.label}-${i}`}>
            <rect x={x} y={BOTTOM - h} width={width} height={h} rx={2} style={{ fill: last ? 'var(--orange)' : bars.length > 12 ? 'var(--line-2)' : 'var(--amber)' }}>
              <title>{b.title}</title>
            </rect>
            {showValues ? (
              <text x={x + width / 2} y={BOTTOM - h - 4} fontSize="10" textAnchor="middle" style={{ fill: 'var(--ink-2)' }}>
                {b.value}
              </text>
            ) : null}
            {axis === 'all' || i === 0 || last ? (
              <text x={axis === 'ends' ? (last ? W : 0) : x + width / 2} y={H - 4} fontSize="10" textAnchor={axis === 'ends' ? (last ? 'end' : 'start') : 'middle'} style={{ fill: 'var(--ink-3)' }}>
                {b.label}
              </text>
            ) : null}
          </g>
        )
      })}
      {average !== undefined ? <line x1={0} x2={W} y1={y(average)} y2={y(average)} strokeDasharray="4 3" strokeWidth={1} style={{ stroke: 'var(--ink-2)' }} /> : null}
    </svg>
  )
}
