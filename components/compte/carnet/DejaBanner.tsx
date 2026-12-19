import { SLOT_LABEL, type LogEntry } from '@/lib/compte/carnet'

// @cdc V3 lot 3 — alerte « déjà donné » : quelqu'un a voulu noter un repas déjà coché ce jour-là.
export function DejaBanner({ entry }: { entry: LogEntry }) {
  return (
    <p role="alert" className="m-0 flex items-center gap-3 rounded-box bg-amber-bg px-3.5 py-3 text-[14.5px] text-amber-ink">
      <span>
        <b className="text-ink">Déjà donné.</b>{' '}
        {`${entry.authorName} a donné le repas ${entry.slot ? SLOT_LABEL[entry.slot] : ''} à ${entry.time}${entry.grams ? ` (${entry.grams} g)` : ''}. Rien n'a été noté en double.`}
      </span>
    </p>
  )
}
