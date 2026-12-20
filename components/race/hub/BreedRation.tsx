import Link from 'next/link'
import type { Breed } from '@/data/breeds'
import { breedMidWeight } from '../breed-size'
import { activityRows, ageRows, ACTIVITY_OF, KIBBLE_KCAL_KG, type RationRow } from './breed-ration'
import { BreedRationSlider } from './BreedRationSlider'
import { HubSection } from './HubSection'
import { PartnerLink } from '@/components/outils/partners'
import { computeRation } from '@/lib/calculators'
import { rationOffer } from '@/lib/ration-offer'

// @cdc V3 hub de race — « Combien de croquettes pour un {race} ? » : curseur, puis tableaux par âge et par activité,
// tous calculés avec lib/calculators.ts (rendu serveur, indexable). Pas de fourchette de poids : bloc masqué.

export const BREED_RATION_ID = 'ration'

function Table({ head, rows }: { head: string; rows: RationRow[] }) {
  return (
    <div className="overflow-hidden rounded-box border border-line bg-paper">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-cream-2 text-left text-xs uppercase tracking-wide text-ink-3">
            <th className="px-3 py-2 font-semibold">{head}</th>
            <th className="px-3 py-2 text-right font-semibold">Par jour</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className={`border-t border-line ${r.hl ? 'bg-green-bg font-bold text-ink' : 'text-ink-2'}`}>
              <td className="px-3 py-2">{r.label}</td>
              <td className="whitespace-nowrap px-3 py-2 text-right">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** « Sa ration en repas frais » (20/12/2026) : Dog Chef, calculé pour le poids moyen de la race, prix publié par la marque. */
function FreshOffer({ breed, mid }: { breed: Breed; mid: number }) {
  const activityLevel = breed.activity ? ACTIVITY_OF[breed.activity] : 'normal'
  const { gFresh } = computeRation({ animal: 'chien', weightKg: mid, ageGroup: 'adulte', activityLevel, sterilized: false })
  const offer = rationOffer({ grams: gFresh, fresh: true, dogName: `un ${breed.name} adulte de ${mid.toLocaleString("fr-FR")} kg` })
  if (!offer) return null
  return (
    <div className="flex flex-col gap-2">
      <h3 className="m-0 font-display text-lg font-black text-ink">Sa ration en repas frais</h3>
      <PartnerLink partner={{ ...offer, label: `Voir l'offre ${offer.brand}` }} tool="race-ration" />
    </div>
  )
}

export function BreedRation({ breed, prixKg }: { breed: Breed; prixKg: number | null }) {
  const [min, max] = breed.weightKg
  const mid = breedMidWeight(breed)
  if (!min || !max || !mid) return null
  return (
    <HubSection
      id={BREED_RATION_ID}
      title={`Combien de croquettes pour un ${breed.name} ?`}
      intro={`Pour une croquette d'environ ${KIBBLE_KCAL_KG.toLocaleString('fr-FR')} kcal par kilo, de ${min} à ${max} kg. Le tableau du paquet reste la base : pèse ton chien chaque mois et ajuste.`}
    >
      <BreedRationSlider name={breed.name} min={min} max={max} start={mid} activity={breed.activity ? ACTIVITY_OF[breed.activity] : 'normal'} prixKg={prixKg} />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Table head="Âge" rows={ageRows(breed)} />
        <Table head="Activité, adulte" rows={activityRows(breed)} />
      </div>
      <FreshOffer breed={breed} mid={mid} />
      <p className="m-0 text-sm text-ink-2">
        {'Chiot : sa ration dépend de son poids du moment, pas de son poids adulte. '}
        <Link href={`/outils/ration?poids=${mid}`} className="font-semibold text-orange-ink underline underline-offset-2">Calculer sa ration au gramme</Link>
      </p>
    </HubSection>
  )
}
