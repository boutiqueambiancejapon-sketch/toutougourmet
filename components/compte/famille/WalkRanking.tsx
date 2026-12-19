import type { WalkStat } from '@/lib/server/carnet'
import { Panel } from '../espace/Panel'

// @cdc V3 lot 3 — classement des promenades du foyer ce mois-ci, à partir du carnet partagé.

function duration(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  return h ? (m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`) : `${m} min`
}

export function WalkRanking({ stats, dogName, carnetHref }: { stats: WalkStat[]; dogName: string; carnetHref: string }) {
  return (
    <Panel id="classement" title="Le foyer ce mois-ci" compact>
      {stats.length ? (
        <ol className="m-0 list-none p-0">
          {stats.slice(0, 5).map((s, i) => (
            <li key={s.name} className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
              <span className={`min-w-[48px] whitespace-nowrap rounded-pill px-2.5 py-0.5 text-center text-[12.5px] font-bold ${i === 0 ? 'bg-green-bg text-green-ink' : 'bg-cream-2 text-ink-2'}`}>
                {i === 0 ? '1er' : `${i + 1}e`}
              </span>
              <div className="min-w-0 flex-1">
                <b className="block text-base text-ink">{`${s.name} · ${s.walks} promenade${s.walks > 1 ? 's' : ''}`}</b>
                <small className="block text-[13px] text-ink-3">{`${duration(s.minutes)} en tout · la plus longue : ${duration(s.longest)}`}</small>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="m-0 text-base text-ink-2">
          {`Aucune promenade notée ce mois-ci. Chaque sortie notée au carnet de ${dogName} compte pour le classement.`}{' '}
          <a href={`${carnetHref}#noter`} className="font-semibold text-orange-ink underline underline-offset-2">
            Noter une promenade
          </a>
        </p>
      )}
    </Panel>
  )
}
