import type { ReactNode } from 'react'
import type { Breed } from '@/data/breeds'
import { BreadcrumbNav, type BreadcrumbItem } from '@/components/ui/BreadcrumbNav'
import { Illustration } from '@/components/ui/Illustration'
import { titleTypo } from '@/lib/title-typo'

// @cdc V3 hub de race (maquette public.html#race) : photo à gauche, H1 de l'article (gardé tel quel, la page a des
// impressions Google), réponse courte (la description de l'article) et 4 repères de data/breeds.ts. Repère absent : pas de tuile.

function range([min, max]: [number, number], unit: string): string | null {
  if (!min && !max) return null
  return min === max ? `${min.toLocaleString('fr-FR')} ${unit}` : `${min.toLocaleString('fr-FR')} à ${max.toLocaleString('fr-FR')} ${unit}`
}

export function breedFacts(breed: Breed): { label: string; value: string }[] {
  return [
    { label: 'Poids adulte', value: range(breed.weightKg, 'kg') },
    { label: 'Espérance de vie', value: range(breed.lifeYears, 'ans') },
    { label: 'Activité', value: breed.activity ?? null },
    { label: 'À surveiller', value: breed.watch || null },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value))
}

interface BreedHeroProps {
  breed: Breed
  breadcrumb: BreadcrumbItem[]
  title: string
  answer: string
  coverSlot: string
  meta: ReactNode
}

export function BreedHero({ breed, breadcrumb, title, answer, coverSlot, meta }: BreedHeroProps) {
  const facts = breedFacts(breed)
  return (
    <header className="v2 flex flex-col gap-3">
      <BreadcrumbNav items={breadcrumb} />
      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-hero md:aspect-[600/510]">
          <Illustration slot={coverSlot} alt={`Photo : ${breed.name}`} fill priority sizes="(max-width: 768px) 100vw, 300px" className="!rounded-none" />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <h1 className="m-0 font-display text-[clamp(1.7rem,3.4vw,2.25rem)] font-black leading-[1.1] tracking-tight text-ink [text-wrap:balance]">{titleTypo(title)}</h1>
          <p className="m-0 rounded-box border border-line bg-paper px-4 py-3 text-base leading-relaxed text-ink-2">{answer}</p>
          {facts.length ? (
            <dl aria-label={`Repères, ${breed.name}`} className="m-0 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col rounded-box border border-line bg-paper px-3 py-2">
                  <dt className="text-xs text-ink-3">{f.label}</dt>
                  <dd className="m-0 font-display text-[15px] font-black leading-tight text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {meta}
        </div>
      </div>
    </header>
  )
}
