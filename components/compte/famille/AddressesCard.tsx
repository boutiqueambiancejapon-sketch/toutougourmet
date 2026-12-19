import { Panel } from '../espace/Panel'

// @cdc V3 lot 3 — adresses des maîtres (ville, quartier et une note pratique). Montrées seulement
// aux maîtres du chien ; jamais au dog sitter ni sur la page du lien d'invitation.

export function AddressesCard({ dogName, places, form }: { dogName: string; places: { id: string; name: string; place: string; note: string | null }[]; form: React.ReactNode }) {
  return (
    <Panel id="adresses" title="Adresses" compact>
      {places.length ? (
        <ul className="m-0 list-none p-0">
          {places.map((p) => (
            <li key={p.id} className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
              <span className="min-w-[66px] whitespace-nowrap rounded-pill bg-cream-2 px-2.5 py-0.5 text-center text-[12.5px] font-bold text-ink-2">{p.name}</span>
              <div className="min-w-0 flex-1">
                <b className="block text-base text-ink">{p.place}</b>
                {p.note ? <small className="block text-[13px] text-ink-3">{p.note}</small> : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 text-base text-ink-2">{`Aucune adresse notée. Chaque maître peut indiquer où vit ${dogName} chez lui.`}</p>
      )}
      <p className="m-0 text-sm text-ink-2">{`Chaque adresse est visible seulement par les maîtres de ${dogName}, pas par le dog sitter.`}</p>
      {form}
    </Panel>
  )
}
