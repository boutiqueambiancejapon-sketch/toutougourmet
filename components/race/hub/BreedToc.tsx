import type { TocItem } from '@/lib/article-toc'

// @cdc V3 hub de race — sommaire en pastilles, collé sous le menu en défilant (maquette public.html#race).
// Défilement horizontal sans barre grise sur mobile (règle du 19/12/2026).

export function BreedToc({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null
  return (
    <nav aria-label="Sommaire" className="v2 sticky top-[64px] z-20 -mx-4 bg-cream/95 px-4 py-2.5 backdrop-blur md:top-[72px] md:mx-0 md:px-0">
      <ul role="list" className="m-0 flex list-none gap-1.5 overflow-x-auto p-0 [scrollbar-width:none] md:flex-wrap [&::-webkit-scrollbar]:hidden">
        {items.map((t) => (
          <li key={t.id} className="shrink-0">
            <a href={`#${t.id}`} className="inline-flex min-h-9 items-center whitespace-nowrap rounded-pill border border-line bg-paper px-3 text-sm font-semibold text-ink no-underline hover:bg-amber-bg">
              {t.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
