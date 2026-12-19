import Link from 'next/link'
import { ScoreBadge } from '@/components/scanner/ScoreBadge'
import type { Breed } from '@/data/breeds'
import { NOMS, RACES_NOMS, STYLES } from '@/lib/outils/noms'
import { euros } from '@/lib/scanner/prix'
import type { RankedRecipe } from '@/lib/server/rankings'
import { breedMidWeight } from '../breed-size'
import { ACTIVITY_OF, grams } from './breed-ration'
import { HubSection } from './HubSection'

// @cdc V3 hub de race — blocs courts de la maquette public.html#race : compléments (notes réelles), santé (data/breeds.ts),
// budget nourriture (ration × prix relevés) et noms (données du générateur). Donnée absente : bloc masqué, jamais inventé.

export const HUB_IDS = { complements: 'complements', sante: 'sante', budget: 'budget', noms: 'noms' } as const
const BTN = 'inline-flex min-h-10 items-center whitespace-nowrap rounded-control border-[1.5px] border-ink bg-paper px-3 text-sm font-bold text-ink no-underline hover:underline'

export function BreedSupplements({ breed, items }: { breed: Breed; items: RankedRecipe[] }) {
  const top = [...items].sort((a, b) => b.score - a.score).slice(0, 3)
  if (top.length === 0) return null
  return (
    <HubSection id={HUB_IDS.complements} title={`Quels compléments pour un ${breed.name} ?`} intro={`Un ${breed.name} nourri avec un aliment complet n'en a souvent pas besoin. Demande à ton vétérinaire avant d'en ajouter. Les mieux notés de notre rayon :`}>
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-2 p-0 md:grid-cols-3">
        {top.map((r) => (
          <li key={r.key}>
            <Link href={r.href} className="flex h-full items-center gap-3 rounded-box border border-line bg-paper p-3 text-ink no-underline hover:border-line-2">
              <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug">{`${r.brand} ${r.name}`}</span>
              <ScoreBadge score={r.score} />
            </Link>
          </li>
        ))}
      </ul>
      <p className="m-0"><Link href="/complements-alimentaires-chien" className={BTN}>Voir les compléments notés</Link></p>
    </HubSection>
  )
}

export function BreedHealth({ breed }: { breed: Breed }) {
  if (breed.health.length === 0) return null
  return (
    <HubSection id={HUB_IDS.sante} title={`Quels problèmes de santé chez le ${breed.name} ?`} intro="Points à surveiller dans la race, du côté de la gamelle. Au moindre doute, ton vétérinaire.">
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 md:grid-cols-2">
        {breed.health.map((h) => (
          <li key={h.title} className="rounded-box border border-line bg-paper p-3.5">
            <h3 className="m-0 font-display text-base font-black text-ink">{h.title}</h3>
            <p className="m-0 mt-1 text-sm leading-relaxed text-ink-2">{h.text}</p>
          </li>
        ))}
      </ul>
    </HubSection>
  )
}

export function BreedBudget({ breed, range }: { breed: Breed; range: [number, number] | null }) {
  const mid = breedMidWeight(breed)
  if (!range || !mid) return null
  const g = grams(mid, 'adulte', breed.activity ? ACTIVITY_OF[breed.activity] : 'normal')
  const [lo, hi] = range.map((p) => Math.round((g / 1000) * p * 30))
  return (
    <HubSection id={HUB_IDS.budget} title={`Combien coûtent les croquettes d'un ${breed.name} par mois ?`} intro={`Pour un adulte de ${mid.toLocaleString('fr-FR')} kg (${g} g par jour), aux prix au kilo relevés pour les croquettes du classement ci-dessus.`}>
      <div className="grid grid-cols-2 gap-2 sm:max-w-md">
        <div className="rounded-box bg-green-bg p-3">
          <small className="text-xs text-ink-3">{`À ${euros(range[0])}/kg`}</small>
          <b className="block font-display text-[22px] font-black text-ink">{`${lo} € par mois`}</b>
        </div>
        <div className="rounded-box bg-cream-2 p-3">
          <small className="text-xs text-ink-3">{`À ${euros(range[1])}/kg`}</small>
          <b className="block font-display text-[22px] font-black text-ink">{`${hi} € par mois`}</b>
        </div>
      </div>
    </HubSection>
  )
}

export function BreedNames({ breed }: { breed: Breed }) {
  const race = RACES_NOMS.find((r) => r.id === breed.slug)
  const style = race ? STYLES.find((s) => s.id === race.style) : undefined
  const noms = race ? NOMS.filter((n) => n.style === race.style).slice(0, 8) : []
  return (
    <HubSection id={HUB_IDS.noms} title={`Quel nom pour un ${breed.name} ?`} intro={style ? `Des noms de style ${style.label.toLowerCase()}, celui que notre générateur propose pour le ${breed.name}.` : 'Par style, par lettre du LOF, mâle ou femelle : notre générateur de noms, gratuit et sans compte.'}>
      {noms.length ? (
        <ul role="list" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {noms.map((n) => (
            <li key={n.nom} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3 py-1.5 text-sm font-semibold text-ink">
              {n.nom}
              {n.sens ? <small className="ml-1 font-normal text-ink-3">{n.sens}</small> : null}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="m-0"><Link href="/outils/noms-de-chien" className={BTN}>Ouvrir le générateur de noms</Link></p>
    </HubSection>
  )
}
