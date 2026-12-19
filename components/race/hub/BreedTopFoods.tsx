import Link from 'next/link'
import { ProductPhoto } from '@/components/scanner/ProductPhoto'
import { ScoreBadge } from '@/components/scanner/ScoreBadge'
import type { Breed } from '@/data/breeds'
import { euros } from '@/lib/scanner/prix'
import type { BreedFoods } from '@/lib/server/breed-hub'
import { HubSection } from './HubSection'

// @cdc V3 hub de race — « Quelles croquettes pour un {race} ? » : top 5 réel du classement de son gabarit (note, prix au kilo
// relevé), puis le lien vers le classement complet. Pas assez de recettes notées : le bloc disparaît.

export const BREED_FOODS_ID = 'alimentation'

export function BreedTopFoods({ breed, data, children }: { breed: Breed; data: BreedFoods | null; children?: React.ReactNode }) {
  if (!data) return children ? <HubSection id={BREED_FOODS_ID} title={`Que donner à manger à un ${breed.name} ?`}>{children}</HubSection> : null
  const [min, max] = breed.weightKg
  return (
    <HubSection
      id={BREED_FOODS_ID}
      title={`Quelles croquettes pour un ${breed.name} ?`}
      intro={`Les ${data.foods.length} recettes les mieux notées du classement ${data.segment.audience}, le gabarit d'un ${breed.name} adulte (${min} à ${max} kg). Note de composition sur 100.`}
    >
      <ol role="list" className="m-0 flex list-none flex-col gap-2 p-0">
        {data.foods.map(({ recipe: r, prixKg, store }, i) => (
          <li key={r.key}>
            <Link href={r.href} className="grid grid-cols-[20px_44px_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-box border border-line bg-paper px-3 py-2.5 text-ink no-underline hover:border-line-2">
              <span className="text-center font-display font-black text-ink-2">{i + 1}</span>
              <ProductPhoto src={r.image} />
              <span className="min-w-0">
                <b className="block text-[15px] leading-snug">{`${r.brand} ${r.name}`}</b>
                <small className="block truncate text-[13px] text-ink-3">{r.ingredients[0] ? `${r.ingredients[0]} en premier ingrédient` : 'Croquettes'}</small>
              </span>
              {prixKg ? (
                <span className="hidden text-right sm:block">
                  <b className="block font-display text-[17px] font-black leading-none">{euros(prixKg)}</b>
                  <small className="text-xs text-ink-3">{`le kg, ${store}`}</small>
                </span>
              ) : <span className="hidden sm:block" />}
              <ScoreBadge score={r.score} />
            </Link>
          </li>
        ))}
      </ol>
      <p className="m-0">
        <Link href={data.segment.path} className="inline-flex min-h-10 items-center whitespace-nowrap rounded-control border-[1.5px] border-ink bg-paper px-3 text-sm font-bold text-ink no-underline hover:underline">
          Voir le classement complet
        </Link>
      </p>
      {children}
    </HubSection>
  )
}
