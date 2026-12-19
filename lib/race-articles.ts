import type { Heading, Root, RootContent } from 'mdast'
import { BREEDS, type Breed } from '@/data/breeds'
import type { Article } from '@/lib/mdx'
import type { TocItem } from '@/lib/article-toc'

// @cdc 04-pages — hub de race (validation du 19/12/2026) : « Tous nos articles sur le {race} », les articles du site
// qui parlent de la race (titre, description, tags ou adresse), groupés par thème. Aucun lien inventé : sans article
// trouvé, la section n'existe pas. Elle se place juste avant la FAQ, avec son entrée dans le sommaire.

export const RACE_ARTICLES_ID = 'tous-nos-articles'

/** Noms courants en plus du nom affiché et de l'adresse (« shiba » pour Shiba Inu, « teckel » pour Dachshund). */
const ALIAS: Record<string, string[]> = {
  'shiba-inu': ['shiba'], 'labrador-retriever': ['labrador'], 'golden-retriever': ['golden'], 'husky-siberien': ['husky'],
  'yorkshire-terrier': ['yorkshire'], 'berger-belge-malinois': ['malinois'], 'jack-russell-terrier': ['jack russell'],
  'american-staffordshire-terrier': ['amstaff'], teckel: ['dachshund'], dachshund: ['teckel'], 'malamute-alaska': ['malamute'],
  'patou-montagne-pyrenees': ['patou', 'montagne des pyrenees'], 'welsh-corgi-pembroke': ['corgi'], 'spitz-nain': ['loulou de pomeranie', 'pomeranian'],
  westie: ['west highland'], 'bichon-havanais': ['havanais'], 'cavalier-king-charles': ['cavalier king charles'],
}

export interface GroupeArticles { titre: string; articles: { slug: string; title: string; href: string }[] }

const THEMES: { titre: string; cats: string[] }[] = [
  { titre: 'Alimentation', cats: ['alimentation-quotidienne', 'avis-marques', 'feculents', 'fruit', 'legumes', 'viandes', 'race'] },
  { titre: 'Santé', cats: ['sante', 'urgences'] },
  { titre: 'Éducation et comportement', cats: ['comportement-alimentaire', 'comportement', 'education'] },
  { titre: 'Vie quotidienne', cats: [] },
]
const MAX_PAR_GROUPE = 8

const norm = (s: string) => ` ${s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()} `

export function articlesDeRace(breed: Breed, all: Article[], selfSlug: string): GroupeArticles[] {
  const noms = [breed.name.replace(/\(.*\)/, ''), breed.slug.replace(/-/g, ' '), ...(ALIAS[breed.slug] ?? [])].map(norm)
  // Nom d'une autre race qui contient celui-ci (« staffordshire bull terrier » pour Bull terrier) : retiré avant de chercher.
  const plusLongs = BREEDS.filter((b) => b.slug !== breed.slug).map((b) => norm(b.name)).filter((n) => noms.some((m) => n !== m && n.includes(m)))
  const trouves = all.filter((a) => {
    if (a.slug === selfSlug || !a.frontmatter.categorySlug) return false
    const f = a.frontmatter
    // Autre fiche race : seulement si son titre ou son adresse nomme la race (Dachshund et Teckel), pas une simple comparaison.
    const champs = f.categorySlug === 'race' ? [f.title, a.slug.replace(/-/g, ' ')] : [f.title, f.description, ...(f.tags ?? []), a.slug.replace(/-/g, ' ')]
    const texte = plusLongs.reduce((t, n) => t.replaceAll(n, ' '), norm(champs.join(' ')))
    return noms.some((n) => texte.includes(n))
  })
  const theme = (cat: string) => THEMES.findIndex((t) => t.cats.includes(cat))
  return THEMES.map((t, i) => ({
    titre: t.titre,
    articles: trouves
      .filter((a) => { const k = theme(a.frontmatter.categorySlug); return k === i || (k === -1 && i === THEMES.length - 1) })
      .slice(0, MAX_PAR_GROUPE)
      .map((a) => ({ slug: a.slug, title: a.frontmatter.title, href: `/chien/${a.frontmatter.categorySlug}/${a.slug}` })),
  })).filter((g) => g.articles.length > 0)
}

const FAQ_HEADING = /questions?\s+fréquentes|faq/i

/** Entrée de sommaire placée avant celle de la FAQ, sinon à la fin. */
export function tocAvecRace(toc: TocItem[], breed: Breed): TocItem[] {
  const item = { id: RACE_ARTICLES_ID, text: `Tous nos articles sur le ${breed.name}` }
  const at = toc.findIndex((t) => FAQ_HEADING.test(t.text))
  return at < 0 ? [...toc, item] : [...toc.slice(0, at), item, ...toc.slice(at)]
}

function textOf(node: RootContent): string {
  if ('value' in node && typeof node.value === 'string') return node.value
  if ('children' in node) return (node.children as RootContent[]).map(textOf).join('')
  return ''
}

/** Plugin remark : insère <RaceArticles /> avant l'intertitre H2 de la FAQ, sinon en fin d'article. */
export function remarkRaceArticles() {
  return (tree: Root) => {
    const nodes = tree.children
    const faq = nodes.findLastIndex((n) => n.type === 'heading' && (n as Heading).depth === 2 && FAQ_HEADING.test(textOf(n)))
    const node = { type: 'mdxJsxFlowElement', name: 'RaceArticles', attributes: [], children: [] } as unknown as RootContent
    nodes.splice(faq >= 0 ? faq : nodes.length, 0, node)
  }
}
