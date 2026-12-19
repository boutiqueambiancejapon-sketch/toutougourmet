import Link from 'next/link'
import { ProductPhoto } from '@/components/scanner/ProductPhoto'
import { ScoreBadge } from '@/components/scanner/ScoreBadge'
import type { Gamelle, DailyRation } from '@/lib/server/gamelle'
import { Panel } from '../espace/Panel'
import { btnPrimaryBlock, linkBloc, linkInline } from '../espace/ui'

// @cdc compte V3 — « Ce que mange [chien] » (maquette : « Sa gamelle ») : aliment du profil avec sa note et sa photo, ration du jour en
// trois chiffres (grammes, repas, coût par jour au prix Maxi Zoo relevé). Ration estimée tant que
// l'étiquette ne donne pas ses calories : on le dit sous les chiffres.

interface GamelleCardProps {
  dogId: string
  name: string
  food: string | null
  gamelle: Gamelle | null
  ration: DailyRation | null
  allergies: string[]
}

const euros = (n: number) => `${n.toFixed(2).replace('.', ',')} €`
const dateCourte = (d: Date) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'Europe/Paris' })

function Tile({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-box bg-cream-2 px-1 py-2.5 text-center">
      <span className="whitespace-nowrap font-display text-[21px] font-black leading-tight text-ink">{value}</span>
      <span className="text-xs text-ink-3">{label}</span>
    </div>
  )
}

export function GamelleCard({ dogId, name, food, gamelle, ration, allergies }: GamelleCardProps) {
  const edit = `/compte/chien/${dogId}/modifier`
  return (
    <Panel id="gamelle" title={`Ce que mange ${name}`} compact action={gamelle || food ? <Link href={edit} className={linkBloc}>Changer</Link> : null}>
      {gamelle ? (
        <div className="flex items-center gap-3">
          <ProductPhoto src={gamelle.imageUrl} size="lg" />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <Link href={`/croquettes/${gamelle.slug}`} className="text-base font-bold leading-snug text-ink no-underline hover:underline">
              {gamelle.name}
            </Link>
            <span className="text-sm text-ink-2">{gamelle.wet ? 'Pâtée' : 'Croquettes'}</span>
          </div>
          {gamelle.score !== null ? <ScoreBadge score={gamelle.score} size="lg" /> : null}
        </div>
      ) : food ? (
        <p className="m-0 text-base text-ink">
          {food}
          <span className="block text-sm text-ink-2">
            Pas encore de fiche liée.{' '}
            <Link href={edit} className={linkInline}>
              Choisir sa fiche
            </Link>{' '}
            pour voir sa note.
          </span>
        </p>
      ) : (
        <>
          <p className="m-0 text-[15px] text-ink-2">{`Rien de noté pour l’instant. Scanne le paquet de ${name} : on le note sur 100 et on calcule sa ration.`}</p>
          <Link href="/scanner" className={btnPrimaryBlock}>
            Scanner son paquet
          </Link>
        </>
      )}
      {ration && (gamelle || food) ? (
        <>
          <div className={`grid gap-2 ${ration.costPerDay !== null ? 'grid-cols-3' : 'grid-cols-2'}`}>
            <Tile value={`${ration.grams} g`} label="par jour" />
            <Tile value={String(ration.meals)} label="repas" />
            {ration.costPerDay !== null ? <Tile value={euros(ration.costPerDay)} label="par jour" /> : null}
          </div>
          <p className="m-0 text-[13px] text-ink-3">
            {ration.estimated ? 'Ration estimée sur une valeur moyenne de calories, à ajuster avec l’étiquette du sac.' : 'Ration calculée avec les calories de l’étiquette.'}
            {gamelle?.prixLe && ration.costPerDay !== null ? ` Coût au prix Maxi Zoo du ${dateCourte(gamelle.prixLe)}.` : ''}
          </p>
        </>
      ) : gamelle || food ? (
        <p className="m-0 text-sm text-ink-2">
          <Link href={edit} className={linkInline}>
            Ajoute son poids
          </Link>{' '}
          pour voir sa ration du jour.
        </p>
      ) : null}
      {allergies.length > 0 ? (
        <ul role="list" aria-label="Allergies" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {allergies.map((a) => (
            <li key={a} className="rounded-pill bg-rose-bg px-2.5 py-0.5 text-sm font-semibold text-rose-ink">
              {`Allergie : ${a}`}
            </li>
          ))}
        </ul>
      ) : null}
    </Panel>
  )
}
