import type { MonthlyGuide } from '@/data/guides-du-mois'

// @cdc V3 lot 5 — rayon de la bibliothèque : couvertures façon livre (maquette index.html#biblio),
// guide puis recette du même mois, et le guide suivant annoncé sans titre (rien de promis).

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const month = (m: string) => MONTHS[Number(m.slice(5, 7)) - 1]
const nextMonth = (m: string) => MONTHS[Number(m.slice(5, 7)) % 12]

interface Item {
  guide: MonthlyGuide
  dogId: string | null
  forBreed: boolean
}

function Cover({ kicker, title, tone }: { kicker: string; title: string; tone: string }) {
  return (
    <div className={`flex aspect-[3/4] flex-col justify-between rounded-box p-3.5 font-display text-lg font-black leading-tight text-paper shadow-[0_10px_24px_rgba(26,17,9,.18)] ${tone}`}>
      <small className="font-body text-[11px] font-bold uppercase tracking-wider opacity-85">{kicker}</small>
      {title}
    </div>
  )
}

export function GuideShelf({ items }: { items: Item[] }) {
  const latest = items[0]?.guide
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map(({ guide: g, dogId, forBreed }) => {
        const pdf = `/api/compte/bibliotheque/${g.id}${dogId ? `?chien=${dogId}` : ''}`
        return [
          <a key={g.id} href={pdf} className="flex flex-col gap-2 text-ink no-underline hover:underline" data-cta="guide-pdf">
            <Cover kicker={month(g.month)} title={g.title} tone="bg-[linear-gradient(160deg,#E8622A,#B4441A)]" />
            <b className="text-[15px]">{g.title}</b>
            <span className="text-[13px] text-ink-3">{`PDF · ${forBreed ? 'pour ton chien' : g.breedName}`}</span>
          </a>,
          <a key={`${g.id}-r`} href={`${pdf}${dogId ? '&' : '?'}page=recette`} className="flex flex-col gap-2 text-ink no-underline hover:underline" data-cta="guide-recette">
            <Cover kicker="Recette" title={g.recipe.title} tone="bg-[linear-gradient(160deg,#1A7A47,#0f4d2c)]" />
            <b className="text-[15px]">{g.recipe.title}</b>
            <span className="text-[13px] text-ink-3">{`Recette de ${month(g.month)}`}</span>
          </a>,
        ]
      })}
      {latest ? (
        <div className="flex flex-col gap-2 text-ink opacity-80">
          <Cover kicker={nextMonth(latest.month)} title="Le guide du mois prochain" tone="bg-[linear-gradient(160deg,#8B5A0F,#4A3728)] grayscale-[.3]" />
          <b className="text-[15px]">Bientôt</b>
          <span className="text-[13px] text-ink-3">{`Arrive en ${nextMonth(latest.month)}, par e-mail`}</span>
        </div>
      ) : null}
    </div>
  )
}
