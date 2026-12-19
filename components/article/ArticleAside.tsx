import type { TocItem } from '@/lib/article-toc'
import { RailStack, type RailOptions } from '@/components/rail/PageRail'

// @cdc 04-pages — colonne de droite d'article et de page race (V3, maquette public.html) : sommaire collant,
// puis profil du chien, scanner, prix du jour et Dog Chef quand le sujet s'y prête (lib/rail-topic.ts).
// Page d'urgence : rien à vendre, seulement le sommaire, le profil et le scanner.
export function ArticleAside({ toc, rail }: { toc: TocItem[]; rail: RailOptions }) {
  const sommaire = toc.length > 1 ? (
    <nav aria-label="Sommaire" className="flex flex-col gap-1 rounded-card border border-line bg-paper p-5">
      <p className="m-0 mb-2 text-sm font-semibold text-ink">Sommaire</p>
      <ol role="list" className="m-0 flex list-none flex-col gap-0.5 p-0">
        {toc.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="block rounded-control px-2 py-1 text-sm leading-snug text-ink no-underline hover:bg-cream-2">
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  ) : null
  return (
    <aside aria-label="Sommaire et outils" className="v2 hidden self-stretch lg:block">
      <div className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col gap-4 overflow-y-auto pb-2">
        <RailStack options={rail} top={sommaire} />
      </div>
    </aside>
  )
}
