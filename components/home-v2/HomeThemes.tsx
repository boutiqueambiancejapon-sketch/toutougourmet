import Link from 'next/link'
import { categories } from '@/data/categories'
import { getAllArticles } from '@/lib/mdx'
import { articleHref } from '@/components/article/ArticleTile'

// @cdc accueil — « Les guides par thème » : 4 rubriques et leurs 3 guides les plus récents (maillage depuis l'accueil).

const THEMES = ['alimentation-quotidienne', 'urgences', 'sante', 'comportement-alimentaire']
// Une couleur de puce par rubrique (demande du propriétaire, 19/12/2026 : liste à puces colorées plutôt que des liens en vrac).
const PUCES = ['bg-orange', 'bg-[#E0565B]', 'bg-green-strong', 'bg-[#6FA3D9]']

export function HomeThemes() {
  const articles = getAllArticles()
  const blocs = THEMES.map((slug) => {
    const c = categories.find((x) => x.slug === slug)
    const liste = articles.filter((a) => a.frontmatter.categorySlug === slug).sort((a, b) => (b.frontmatter.updatedAt || b.frontmatter.date).localeCompare(a.frontmatter.updatedAt || a.frontmatter.date)).slice(0, 3)
    return c && liste.length ? { c, liste } : null
  }).filter((b) => b !== null)
  return (
    <section aria-labelledby="themes" className="flex flex-col gap-3">
      <h2 id="themes" className="m-0 font-display text-2xl font-black text-ink">Les guides par thème</h2>
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {blocs.map(({ c, liste }, i) => (
          <li key={c.slug} className="flex flex-col gap-2.5 rounded-card border border-line bg-paper px-4 py-3.5">
            <Link href={`/chien/${c.slug}`} className="font-semibold !text-ink !no-underline hover:!underline">{c.label}</Link>
            <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
              {liste.map((a) => (
                <li key={a.slug} className="flex gap-2.5">
                  <span aria-hidden="true" className={`mt-[7px] size-2 shrink-0 rounded-full ${PUCES[i % PUCES.length]}`} />
                  <Link href={articleHref(a)} className="text-sm leading-snug !text-ink-2 no-underline hover:!text-orange-ink hover:underline">{a.frontmatter.title}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
