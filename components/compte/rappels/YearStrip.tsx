import { KIND_DOT, KIND_LABEL, monthShort, REMINDER_KINDS, type Occurrence } from '@/lib/compte/rappels'

// @cdc V3 lot 3 — « L'année de <chien> » : douze mois à partir du mois en cours, un point par soin.
export function YearStrip({ start, occ }: { start: string; occ: Occurrence[] }) {
  const y0 = Number(start.slice(0, 4))
  const m0 = Number(start.slice(5, 7)) - 1
  const months = Array.from({ length: 12 }, (_, i) => {
    const t = y0 * 12 + m0 + i
    const key = `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`
    return { key, label: monthShort(t % 12), items: occ.filter((o) => o.date.startsWith(key)) }
  })
  const used = REMINDER_KINDS.filter((k) => occ.some((o) => o.reminder.kind === k))
  return (
    <div>
      <ol role="list" className="m-0 grid list-none grid-cols-12 gap-0.5 p-0 sm:gap-1" aria-label="Soins prévus sur douze mois">
        {months.map((m, i) => (
          <li key={m.key} className="m-0 text-center text-[10.5px] text-ink-3 sm:text-xs">
            <span className={`mb-1 flex h-9 flex-col flex-wrap content-center items-center justify-center gap-0.5 rounded-box bg-cream-2 ${i === 0 ? 'outline-2 -outline-offset-2 outline-ink' : ''}`}>
              {m.items.slice(0, 4).map((o) => (
                <span key={`${o.reminder.id}-${o.date}`} className={`size-2 rounded-full ${KIND_DOT[o.reminder.kind]}`} />
              ))}
            </span>
            <span aria-hidden="true">{m.label}</span>
            <span className="sr-only">{`${m.label} : ${m.items.length ? m.items.map((o) => o.reminder.label).join(', ') : 'rien'}`}</span>
          </li>
        ))}
      </ol>
      {used.length ? (
        <ul role="list" className="m-0 mt-3 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-sm text-ink-3">
          {used.map((k) => (
            <li key={k} className="m-0 flex items-center gap-1.5">
              <span aria-hidden="true" className={`size-2 rounded-full ${KIND_DOT[k]}`} />
              {KIND_LABEL[k]}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
