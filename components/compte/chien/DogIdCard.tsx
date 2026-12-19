import Link from 'next/link'
import { getArticleSlot } from '@/components/blog/blog-categories'
import { Illustration } from '@/components/ui/Illustration'
import type { DogProgress } from '@/lib/compte/progress'
import { btnOutlineBlock } from '../espace/ui'

// @cdc compte V3 — carte d'identité du chien sur son accueil (maquette toutou-v3/compte.html) :
// portrait de sa race (illustration du site, aucune photo stockée), niveau, prénom en H1, profil,
// barre de points et badges. Badge non gagné : grisé avec « ? ».

interface DogIdCardProps {
  dog: { id: string; name: string; breedSlug: string | null }
  facts: string[]
  progress: DogProgress
}

export function DogIdCard({ dog, facts, progress }: DogIdCardProps) {
  const slot = getArticleSlot(`nourriture-${dog.breedSlug ?? 'generic'}`, 'Race')
  return (
    <section aria-labelledby="chien-nom" className="flex flex-col gap-4 rounded-card border border-line bg-paper p-4 md:p-5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-box bg-cream-2">
        <Illustration slot={slot} alt="" fill priority sizes="(max-width: 768px) 92vw, 320px" className="!rounded-none" />
        <span className="absolute bottom-2 left-2 rounded-box bg-paper px-2.5 py-1 text-sm font-bold text-ink">{`Niveau ${progress.level} · ${progress.title}`}</span>
      </div>
      <div className="flex flex-col gap-1">
        <h1 id="chien-nom" className="m-0 font-display text-4xl font-black leading-none tracking-tight text-ink">
          {dog.name}
        </h1>
        <p className="m-0 text-base text-ink-2">{facts.join(' · ')}</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="m-0 text-sm text-ink-2">{`${progress.points} points · niveau ${progress.level + 1} dans ${progress.toNext} points`}</p>
        <div
          role="progressbar"
          aria-label="Points vers le niveau suivant"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress.pct}
          className="h-2.5 overflow-hidden rounded-pill bg-cream-2"
        >
          <div className="h-full rounded-pill bg-orange" style={{ width: `${Math.max(progress.pct, 4)}%` }} />
        </div>
      </div>
      <ul role="list" aria-label="Badges" className="m-0 grid list-none grid-cols-4 gap-2 p-0">
        {progress.badges.map((b) => (
          <li key={b.key} className="m-0 flex flex-col items-center gap-1 text-center">
            <span
              aria-hidden="true"
              className={`grid size-11 place-items-center rounded-pill border-2 font-display text-lg font-black ${
                b.earned ? 'border-amber-ink/40 bg-amber text-amber-ink' : 'border-dashed border-line-2 bg-cream-2 text-ink-3'
              }`}
            >
              {b.earned ? b.mark : '?'}
            </span>
            <span className={`text-xs leading-tight ${b.earned ? 'text-ink' : 'text-ink-3'}`}>
              {b.label}
              <span className="sr-only">{b.earned ? ' : obtenu' : ' : pas encore'}</span>
            </span>
          </li>
        ))}
      </ul>
      <Link href={`/compte/chien/${dog.id}/modifier`} className={btnOutlineBlock}>
        Modifier son profil
      </Link>
    </section>
  )
}
