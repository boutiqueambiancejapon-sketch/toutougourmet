import Link from 'next/link'
import type { RationLeft } from '@/lib/compte/carnet'
import { Panel } from '../espace/Panel'
import { linkInline } from '../espace/ui'

// @cdc V3 lot 3 — reste de la ration du jour, friandises comprises : ration calculée comme sur
// l'accueil du chien, moins les repas et les friandises notés au carnet.
export function RationLeftCard({ r, dogId, canEdit }: { r: RationLeft; dogId: string; canEdit: boolean }) {
  const given = r.meals + r.treats
  const pct = r.total ? Math.min(100, Math.round((given / r.total) * 100)) : 0
  return (
    <Panel id="reste" title="Reste de la ration" compact>
      {r.total == null ? (
        <p className="m-0 text-base text-ink-2">
          Sans son poids, pas de ration à suivre.{' '}
          {canEdit ? (
            <Link href={`/compte/chien/${dogId}#poids`} className={linkInline}>
              Noter son poids
            </Link>
          ) : null}
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <span className="font-display text-[34px] font-black leading-none text-ink">{r.left} g</span>{' '}
              <span className="text-ink-3">{`sur ${r.total} g`}</span>
            </span>
            <span className="whitespace-nowrap rounded-pill bg-amber px-2.5 py-0.5 text-[12.5px] font-bold text-amber-ink">
              {r.todo.length ? `${r.todo.length} repas restant${r.todo.length > 1 ? 's' : ''}` : 'Journée bouclée'}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-pill bg-cream-2" role="img" aria-label={`${pct} % de la ration déjà donnée`}>
            <i className="block h-full rounded-pill bg-orange" style={{ width: `${pct}%` }} />
          </div>
          <p className="m-0 text-sm text-ink-2">
            {given ? `Déjà donné : ${r.meals} g de repas et ${r.treats} g de friandises.` : "Rien de donné pour l'instant."}
          </p>
        </>
      )}
    </Panel>
  )
}
