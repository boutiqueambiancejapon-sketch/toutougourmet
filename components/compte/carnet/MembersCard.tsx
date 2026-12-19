import type { ReactNode } from 'react'
import { Panel } from '../espace/Panel'
import { Avatar } from './Avatar'

// @cdc V3 lot 3 — membres du carnet : chaque personne qui peut noter, avec son rôle.

export interface MemberLine {
  key: string
  name: string
  detail: string
}

export function MembersCard({ members, footer }: { members: MemberLine[]; footer?: ReactNode }) {
  return (
    <Panel id="membres" title="Membres du carnet" compact>
      <ul className="m-0 list-none p-0">
        {members.map((m) => (
          <li key={m.key} className="flex items-center gap-3 border-t border-line py-2 first:border-t-0">
            <Avatar name={m.name} />
            <div className="min-w-0 flex-1">
              <b className="block text-base text-ink">{m.name}</b>
              <small className="block text-[13px] text-ink-3">{m.detail}</small>
            </div>
          </li>
        ))}
      </ul>
      {footer}
    </Panel>
  )
}
