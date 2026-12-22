import { FicheLien } from '../FicheLien'
import { isPublicFiche, isRealScan, latestPool } from '@/lib/scanner/fiche-lists'
import { recipeName } from '@/lib/scanner/rankings'
import { timeAgo } from '@/lib/scanner/time'
import { listFiches } from '@/lib/server/scanner-lists'
import { ScoreBadge } from '../ScoreBadge'

// @cdc V3 scanner — « Derniers scans des membres » dans la colonne de /scanner : vrais scans datés, produit et note
// seulement, rien sur la personne ni sur son chien. Moins de 3 scans : les dernières fiches notées à la place.

const SHOWN = 4

export async function RailScans() {
  const all = await listFiches()
  const scans = all.filter((f) => f.lastScanAt && isRealScan(f) && isPublicFiche(f) && f.score !== null).sort((a, b) => (b.lastScanAt?.getTime() ?? 0) - (a.lastScanAt?.getTime() ?? 0))
  const real = scans.length >= 3
  const items = (real ? scans : latestPool(all).filter((f) => f.score !== null)).slice(0, SHOWN)
  if (items.length === 0) return null
  const now = new Date()
  return (
    <div className="flex flex-col rounded-card border border-line bg-paper p-4">
      <p className="m-0 font-display text-[17px] font-bold text-ink">{real ? 'Derniers scans des membres' : 'Dernières fiches notées'}</p>
      <ul role="list" className="m-0 mt-2 flex list-none flex-col p-0">
        {items.map((f) => (
          <li key={f.slug} className="border-t border-line first:border-t-0">
            <FicheLien slug={f.slug} className="grid grid-cols-[1fr_auto] items-center gap-2.5 py-2 text-sm text-ink no-underline hover:underline">
              <span className="min-w-0">
                <span className="block truncate font-semibold">{f.brand ?? 'Marque illisible'}</span>
                <small className="block truncate text-[12.5px] text-ink-3">
                  {`${f.product ? recipeName(f.product) : 'Produit'} · ${f.lastScanAt ? timeAgo(f.lastScanAt, now) : timeAgo(f.createdAt, now)}`}
                </small>
              </span>
              <ScoreBadge score={f.score} />
            </FicheLien>
          </li>
        ))}
      </ul>
    </div>
  )
}
