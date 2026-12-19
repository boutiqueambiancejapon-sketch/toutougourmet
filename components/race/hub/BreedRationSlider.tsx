'use client'

import { useId, useState } from 'react'
import { calculateDailyCalories, caloriesToGramsKibble, type ActivityLevel } from '@/lib/calculators'

// @cdc outils — curseur du hub de race : poids du chien dans la fourchette de la race, ration du jour avec la formule
// unique du site, et coût par jour au prix au kilo médian relevé (affiché seulement s'il existe).

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

interface Props { name: string; min: number; max: number; start: number; activity: ActivityLevel; prixKg: number | null }

export function BreedRationSlider({ name, min, max, start, activity, prixKg }: Props) {
  const id = useId()
  const [kg, setKg] = useState(start)
  const g = caloriesToGramsKibble(calculateDailyCalories({ animal: 'chien', weightKg: kg, ageGroup: 'adulte', activityLevel: activity, sterilized: false }))
  const step = max - min > 12 ? 1 : 0.5
  return (
    <div className="flex flex-col gap-3 rounded-card border border-line bg-paper p-4">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor={id} className="whitespace-nowrap text-sm font-semibold text-ink">{`Poids de ton ${name.toLowerCase()}`}</label>
        <input id={id} type="range" min={min} max={max} step={step} value={kg} onChange={(e) => setKg(Number(e.target.value))} className="min-w-0 flex-1 accent-orange" />
        <b className="whitespace-nowrap font-display text-xl font-black text-ink">{`${kg.toLocaleString('fr-FR')} kg`}</b>
      </div>
      <div className={`grid gap-2 ${prixKg ? 'grid-cols-2' : 'grid-cols-1'}`}>
        <div className="rounded-box bg-amber-bg p-2.5 text-center">
          <b className="block font-display text-[22px] font-black text-ink">{`${g} g`}</b>
          <small className="text-xs text-ink-3">de croquettes par jour</small>
        </div>
        {prixKg ? (
          <div className="rounded-box bg-cream-2 p-2.5 text-center">
            <b className="block font-display text-[22px] font-black text-ink">{eur.format((g / 1000) * prixKg)}</b>
            <small className="text-xs text-ink-3">{`par jour à ${eur.format(prixKg)}/kg`}</small>
          </div>
        ) : null}
      </div>
    </div>
  )
}
