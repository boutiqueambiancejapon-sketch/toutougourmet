import Image from 'next/image'
import Link from 'next/link'
import type { DogProgress } from '@/lib/compte/progress'
import { btnOutlineBlock } from '../espace/ui'
import { DogPhotoButton } from './DogPhotoButton'

// @cdc compte V3 — fiche du chien sur son accueil (maquette toutou-v3/compte.html, colonne de
// gauche) : sa photo, ou à défaut son initiale sur fond crème et « Ajouter sa photo » (jamais la
// mascotte à la place du chien), niveau, prénom en H1, profil, barre de points, badges, bouton.

interface DogIdCardProps {
  dog: { id: string; name: string }
  facts: string[]
  progress: DogProgress
  /** Version de la photo (date), null sans photo */
  photo: number | null
}

const pill = 'inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-control border-[1.5px] border-ink bg-paper px-4 text-[15px] font-bold text-ink hover:underline disabled:opacity-60'

export function DogIdCard({ dog, facts, progress, photo }: DogIdCardProps) {
  const initial = dog.name.trim().charAt(0).toLocaleUpperCase('fr-FR') || '?'
  return (
    <section aria-labelledby="chien-nom" className="block rounded-card border border-line bg-paper p-[18px] md:max-[1179px]:grid md:max-[1179px]:grid-cols-[220px_minmax(0,1fr)] md:max-[1179px]:gap-[18px]">
      <div className="relative aspect-square overflow-hidden rounded-box bg-cream-2 max-md:aspect-[16/10]">
        {photo ? (
          <>
            <Image src={`/api/compte/chien/${dog.id}/photo?v=${photo}`} alt={`${dog.name}, sa photo`} width={640} height={640} unoptimized priority className="size-full object-cover" />
            <div className="absolute right-2.5 top-2.5 flex flex-col items-end gap-1">
              <DogPhotoButton dogId={dog.id} hasPhoto className={`${pill} min-h-9 px-3 text-sm`} />
            </div>
          </>
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 p-3 pb-12 text-center md:gap-3 md:pb-4">
            <span aria-hidden="true" className="grid size-16 place-items-center rounded-pill bg-amber font-display text-3xl md:size-24 md:text-5xl font-black text-ink">
              {initial}
            </span>
            <DogPhotoButton dogId={dog.id} hasPhoto={false} className={pill} />
          </div>
        )}
        <span className="absolute bottom-2.5 left-2.5 whitespace-nowrap rounded-box bg-paper px-2.5 py-1 text-[13.5px] font-bold text-ink">{`Niveau ${progress.level} · ${progress.title}`}</span>
      </div>
      <div>
        <h1 id="chien-nom" className="m-0 mt-3 font-display text-[34px] font-black leading-none tracking-tight text-ink md:max-[1179px]:mt-0">
          {dog.name}
        </h1>
        <p className="m-0 mt-1 text-[15px] text-ink-3">{facts.join(' · ')}</p>
        <div className="mt-3">
          <p className="m-0 text-[13px] text-ink-3">{`Niveau ${progress.level + 1} dans ${progress.toNext} points`}</p>
          <div
            role="progressbar"
            aria-label="Points vers le niveau suivant"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.pct}
            className="mt-1.5 h-2.5 overflow-hidden rounded-pill bg-cream-2"
          >
            <div className="h-full rounded-pill bg-orange" style={{ width: `${Math.max(progress.pct, 4)}%` }} />
          </div>
        </div>
        <ul role="list" aria-label="Badges" className="m-0 mt-3 flex list-none flex-wrap gap-1 p-0">
          {progress.badges.map((b) => (
            <li key={b.key} className="m-0 flex w-[58px] flex-col items-center text-center text-[11px] leading-tight text-ink-2">
              <span
                aria-hidden="true"
                className={`mb-1 grid size-11 place-items-center rounded-pill border-2 font-display text-[17px] font-black ${
                  b.earned ? 'border-amber-ink/30 bg-amber text-amber-ink' : 'border-line bg-cream-2 text-ink-3/60'
                }`}
              >
                {b.earned ? b.mark : '?'}
              </span>
              {b.label}
              <span className="sr-only">{b.earned ? ' : obtenu' : ' : pas encore'}</span>
            </li>
          ))}
        </ul>
        <Link href={`/compte/chien/${dog.id}/modifier`} className={`${btnOutlineBlock} mt-3.5`}>
          Modifier son profil
        </Link>
      </div>
    </section>
  )
}
