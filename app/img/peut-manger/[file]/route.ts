import { getAllArticles } from '@/lib/mdx'
import { answerCardFor, type AnswerCard } from '@/lib/answer-card'
import { renderAnswerCard } from '@/lib/og/answer-card-render'

// @cdc 06-seo — carte réponse de chaque page « Le chien peut-il manger… ? », à une adresse stable
// (/img/peut-manger/<aliment>.webp), générée au build (aucun appel payant). Même image : sous le H1,
// JSON-LD (ImageObject), plan du site des images et partage (opengraph-image de l'article).

export const dynamic = 'force-static'
export const dynamicParams = false

function allCards(): AnswerCard[] {
  return getAllArticles().map(answerCardFor).filter((c): c is AnswerCard => c !== null)
}

export function generateStaticParams(): { file: string }[] {
  return allCards().map((c) => ({ file: `${c.file}.webp` }))
}

export async function GET(_req: Request, ctx: { params: Promise<{ file: string }> }): Promise<Response> {
  const file = (await ctx.params).file
  const card = allCards().find((c) => `${c.file}.webp` === file)
  if (!card) return new Response('Not found', { status: 404 })
  return renderAnswerCard(card, 'webp')
}
