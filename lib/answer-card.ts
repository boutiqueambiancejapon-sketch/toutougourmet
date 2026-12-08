import type { Article } from '@/lib/mdx'

// @cdc 06-seo — carte réponse indexable des pages « Le chien peut-il manger… ? » (règle du propriétaire
// du 08/12/2026, ~/docs/regles-usine.md « Carte réponse indexable »). Une image par page, à une adresse
// stable : /img/peut-manger/<aliment>.webp (sous le H1, JSON-LD, plan du site des images) et la même
// image en JPEG pour le partage (opengraph-image de l'article). Le verdict vient du frontmatter (verdict + verdictNote),
// jamais d'ailleurs : une page sans verdict n'a pas de carte.

export const ANSWER_CARD_DIR = '/img/peut-manger'
export const ANSWER_CARD_SIZE = { width: 1200, height: 630 } as const

const PREFIX = 'chien-peut-manger-'

type Verdict = NonNullable<Article['frontmatter']['verdict']>

/** Mot du verdict, tel qu'affiché sur la carte et dans le texte alternatif. */
export const ANSWER_WORDS: Record<Verdict, string> = {
  oui: 'Oui',
  moderation: 'Avec modération',
  danger: 'Non',
}

/** Titres qui ne posent pas la question « manger du… » : l'aliment est écrit ici. */
const FOOD_OVERRIDES: Record<string, string> = {
  'chien-peut-manger-cornichons': 'des cornichons',
  'chien-peut-manger-oignons': "de l'oignon",
}

/** « Mon chien peut-il manger du canard ? Cou, peau » → « du canard » ; « Peut-on donner de la betterave à son chien ? » → « de la betterave ». */
const FOOD_IN_TITLE = /(?:manger|donner)\s+((?:du|des|de la|de l['’]|d['’])\s*[^?]+?)(?:\s+à son chien)?\s*\?/i

export function foodPhrase(article: Article): string | null {
  const override = FOOD_OVERRIDES[article.slug]
  if (override) return override
  const m = FOOD_IN_TITLE.exec(article.frontmatter.title)
  return m ? m[1].replace(/’/g, "'").trim() : null
}

export interface AnswerCard {
  slug: string
  /** Nom de fichier sans extension : « abricots », « beurre-de-cacahuete » */
  file: string
  question: string
  verdict: Verdict
  word: string
  note: string
  alt: string
  category: string
  categorySlug: string
  title: string
}

export function answerCardFor(article: Article): AnswerCard | null {
  const { slug, frontmatter } = article
  const { verdict, verdictNote } = frontmatter
  if (!slug.startsWith(PREFIX) || !verdict || !verdictNote?.trim() || !frontmatter.categorySlug) return null
  const food = foodPhrase(article)
  if (!food) return null
  const question = `Le chien peut-il manger ${food} ?`
  const word = ANSWER_WORDS[verdict]
  const note = verdictNote.trim()
  return {
    slug,
    file: slug.slice(PREFIX.length),
    question,
    verdict,
    word,
    note,
    alt: `${question} ${word} : ${note}`,
    category: frontmatter.category,
    categorySlug: frontmatter.categorySlug,
    title: frontmatter.title,
  }
}

export const answerCardPath = (card: AnswerCard): string => `${ANSWER_CARD_DIR}/${card.file}.webp`
