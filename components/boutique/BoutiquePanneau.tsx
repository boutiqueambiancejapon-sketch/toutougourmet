'use client'

// @cdc cluster scanner — contenu des filtres de la boutique, partagé par la colonne de gauche (ordinateur) et le tiroir (téléphone).

export interface Choix { id: string; label: string; n: number }
export interface Etat { tags: string[]; marques: string[]; budget: number | null; promo: boolean }
export interface GroupeChoix { titre: string; choix: Choix[] }
export const BUDGETS = [5, 10, 15]

const CASE = 'size-5 shrink-0 accent-[var(--orange)]'

function Groupe({ titre, choix, actifs, onToggle }: { titre: string; choix: Choix[]; actifs: string[]; onToggle: (id: string) => void }) {
  if (!choix.length) return null
  return (
    <fieldset className="m-0 flex flex-col gap-1 border-0 p-0">
      <legend className="mb-2 font-semibold text-ink">{titre}</legend>
      {choix.map((c) => (
        <label key={c.id} className="flex min-h-10 cursor-pointer items-center gap-3 text-ink">
          <input type="checkbox" checked={actifs.includes(c.id)} onChange={() => onToggle(c.id)} className={CASE} />
          <span className="grow">{c.label}</span>
          <span className="text-sm text-ink-3">{c.n}</span>
        </label>
      ))}
    </fieldset>
  )
}

export function BoutiquePanneau({ etat, set, groupes, marques, avecKg, avecPromo }: { etat: Etat; set: (e: Etat) => void; groupes: GroupeChoix[]; marques: Choix[]; avecKg: boolean; avecPromo: boolean }) {
  const bascule = (liste: string[], id: string) => (liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id])
  return (
    <div className="flex flex-col gap-6">
      {avecPromo ? (
        <label className="flex min-h-10 cursor-pointer items-center gap-3 font-semibold text-ink">
          <input type="checkbox" checked={etat.promo} onChange={() => set({ ...etat, promo: !etat.promo })} className={CASE} />
          En promo aujourd&apos;hui
        </label>
      ) : null}
      {groupes.map((g) => <Groupe key={g.titre} titre={g.titre} choix={g.choix.filter((c) => c.n)} actifs={etat.tags} onToggle={(id) => set({ ...etat, tags: bascule(etat.tags, id) })} />)}
      {avecKg ? (
        <fieldset className="m-0 flex flex-col gap-1 border-0 p-0">
          <legend className="mb-2 font-semibold text-ink">Budget au kilo</legend>
          {[null, ...BUDGETS].map((b) => (
            <label key={b ?? 'tout'} className="flex min-h-10 cursor-pointer items-center gap-3 text-ink">
              <input type="radio" name="budget" checked={etat.budget === b} onChange={() => set({ ...etat, budget: b })} className={CASE} />
              {b === null ? 'Tous les prix' : `Moins de ${b} €/kg`}
            </label>
          ))}
        </fieldset>
      ) : null}
      <Groupe titre="Marque" choix={marques} actifs={etat.marques} onToggle={(id) => set({ ...etat, marques: bascule(etat.marques, id) })} />
    </div>
  )
}
