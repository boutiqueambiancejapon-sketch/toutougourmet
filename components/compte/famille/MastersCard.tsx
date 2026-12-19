import { memberDetail, ROLE, type DogRole } from '@/lib/compte/famille'
import { Panel } from '../espace/Panel'
import { Avatar } from '../carnet/Avatar'

// @cdc V3 lot 3 — maîtres du chien avec leur rôle et leurs droits (pastilles), lien d'invitation
// pas encore utilisé, et « Retirer » pour le propriétaire et le co-propriétaire.

export interface MasterLine {
  id: string
  name: string
  role: DogRole
  startsOn: string | null
  endsOn: string | null
  place: string | null
  linked: boolean
}

interface Props {
  dogName: string
  masters: MasterLine[]
  showPlaces: boolean
  revoke: ((id: string) => React.ReactNode) | null
}

export function MastersCard({ dogName, masters, showPlaces, revoke }: Props) {
  const sitter = masters.find((m) => m.role === 'dogsitter')
  return (
    <Panel id="maitres" title={`Maîtres de ${dogName}`} compact>
      <ul className="m-0 list-none p-0">
        {masters.map((m) => (
          <li key={m.id} className="flex gap-3 border-t border-line py-3 first:border-t-0">
            <Avatar name={m.name} />
            <div className="min-w-0 flex-1">
              <b className="block text-base text-ink">{m.name}</b>
              <small className="block text-[13px] text-ink-3">
                {memberDetail(m, showPlaces)}
                {m.linked ? '' : ' · lien pas encore ouvert depuis un compte'}
              </small>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {ROLE[m.role].rights.map((r) => (
                  <span key={r} className="whitespace-nowrap rounded-pill bg-cream-2 px-2.5 py-0.5 text-[12.5px] font-bold text-ink-2">
                    {r}
                  </span>
                ))}
              </div>
            </div>
            {revoke && m.role !== 'proprietaire' ? revoke(m.id) : null}
          </li>
        ))}
      </ul>
      {sitter ? <p className="m-0 text-sm text-ink-2">{`L'accès de ${sitter.name} s'arrête seul à la fin de la garde.`}</p> : null}
    </Panel>
  )
}
