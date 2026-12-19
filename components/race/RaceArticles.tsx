import Link from 'next/link'
import type { Breed } from '@/data/breeds'
import { RACE_ARTICLES_ID, type GroupeArticles } from '@/lib/race-articles'

// @cdc 04-pages — hub de race : « Tous nos articles sur le {race} » (validation du 19/12/2026), liste à puces groupée par
// thème, une couleur de puce par groupe comme « Les guides par thème » de l'accueil (components/home-v2/HomeThemes.tsx).

const PUCES: Record<string, string> = {
  Alimentation: 'bg-orange',
  Santé: 'bg-[#E0565B]',
  'Éducation et comportement': 'bg-[#6FA3D9]',
  'Vie quotidienne': 'bg-green-strong',
}

export function RaceArticles({ breed, groupes }: { breed: Breed; groupes: GroupeArticles[] }) {
  if (!groupes.length) return null
  return (
    <section aria-labelledby={RACE_ARTICLES_ID} className="v2 mt-12 mb-10 flex flex-col gap-3">
      <h2 id={RACE_ARTICLES_ID} className="m-0 scroll-mt-24 font-display text-2xl font-black text-ink">{`Tous nos articles sur le ${breed.name}`}</h2>
      <div className={`grid grid-cols-1 gap-2.5 ${groupes.length > 1 ? 'sm:grid-cols-2' : ''}`}>
        {groupes.map((g) => (
          <div key={g.titre} className="flex flex-col gap-2.5 rounded-card border border-line bg-paper px-4 py-3.5">
            <h3 className="m-0 text-base font-semibold text-ink">{g.titre}</h3>
            <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
              {g.articles.map((a) => (
                <li key={a.slug} className="flex gap-2.5">
                  <span aria-hidden="true" className={`mt-[7px] size-2 shrink-0 rounded-full ${PUCES[g.titre] ?? 'bg-orange'}`} />
                  <Link href={a.href} className="text-[15px] leading-snug !text-ink-2 no-underline hover:!text-orange-ink hover:underline">{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
