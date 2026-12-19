import { ROLE, type DogRole } from '@/lib/compte/famille'
import { Panel } from '../espace/Panel'

// @cdc V3 lot 3 — « Qui a quel chien » : les chiens du même propriétaire et le rôle de chacun.

const PILL: Record<DogRole, string> = {
  proprietaire: 'bg-green-bg text-green-ink',
  coproprietaire: 'bg-green-bg text-green-ink',
  famille: 'bg-cream-2 text-ink-2',
  dogsitter: 'bg-amber text-amber-ink',
}
const SHORT: Record<DogRole, string> = { proprietaire: 'Propriétaire', coproprietaire: 'Co-propriétaire', famille: 'Famille', dogsitter: 'Garde' }

export function WhoHasWhich({ dogs, rows }: { dogs: { id: string; name: string }[]; rows: { name: string; roles: Record<string, DogRole> }[] }) {
  return (
    <Panel id="qui" title="Qui a quel chien" compact>
      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border-b border-line px-1.5 py-2 text-left text-[13px] font-semibold text-ink-3">
                <span className="sr-only">Personne</span>
              </th>
              {dogs.map((d) => (
                <th key={d.id} className="border-b border-line px-1.5 py-2 text-left text-[13px] font-semibold text-ink-3">
                  {d.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="border-b border-line px-1.5 py-2 font-semibold text-ink">{r.name}</td>
                {dogs.map((d) => (
                  <td key={d.id} className="border-b border-line px-1.5 py-2">
                    {r.roles[d.id] ? (
                      <span className={`whitespace-nowrap rounded-pill px-2.5 py-0.5 text-[12.5px] font-bold ${PILL[r.roles[d.id]]}`} title={ROLE[r.roles[d.id]].label}>
                        {SHORT[r.roles[d.id]]}
                      </span>
                    ) : (
                      <span className="text-ink-3">–</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}
