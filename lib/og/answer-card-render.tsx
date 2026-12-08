import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import { getArticleSlot, getCategoryVisual } from '@/components/blog/blog-categories'
import { getSlotPath, resolveSlot } from '@/data/image-utils'
import { ANSWER_CARD_SIZE, type AnswerCard } from '@/lib/answer-card'
import { AnswerCardImage, ANSWER_PHOTO } from './AnswerCard'
import { loadOgFonts, loadOgPhoto } from './assets'
import { getCategoryPill } from './tokens'

// @cdc 06-seo — rendu de la carte réponse : WebP pour la page (/img/peut-manger/<aliment>.webp),
// JPEG pour le partage (opengraph-image de l'article, même image).

const FALLBACK_SLOT = 'cat-nutrition'

/** Photo propre à l'aliment (slot art-…) si elle existe, sinon l'illustration de la rubrique (jamais l'image neutre tirée au hasard). */
function photoPath(card: AnswerCard): string {
  const own = getArticleSlot(card.slug, card.category)
  const id = own.startsWith('art-') ? own : getCategoryVisual(card.category).slot
  const slot = resolveSlot(id) ?? resolveSlot(FALLBACK_SLOT)
  return slot ? getSlotPath(slot) : `/images/articles/${FALLBACK_SLOT}.webp`
}

export async function renderAnswerCard(card: AnswerCard, format: 'webp' | 'jpeg'): Promise<Response> {
  const [fonts, photo] = await Promise.all([loadOgFonts(), loadOgPhoto(photoPath(card), ANSWER_PHOTO.width, ANSWER_PHOTO.height)])
  const png = new ImageResponse(
    (
      <AnswerCardImage
        question={card.question}
        verdict={card.verdict}
        word={card.word}
        note={card.note}
        pill={getCategoryPill(card.categorySlug)}
        photo={photo}
      />
    ),
    { ...ANSWER_CARD_SIZE, fonts },
  )
  const input = Buffer.from(await png.arrayBuffer())
  const out = format === 'webp'
    ? await sharp(input).webp({ quality: 82 }).toBuffer()
    : await sharp(input).jpeg({ quality: 85, mozjpeg: true }).toBuffer()
  return new Response(new Uint8Array(out), {
    headers: { 'Content-Type': `image/${format}`, 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
  })
}
