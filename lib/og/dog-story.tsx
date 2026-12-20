import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import { computeProgress } from '@/lib/compte/progress'
import { breedName, formatAge } from '@/lib/dog-profile'
import { readPhoto } from '@/lib/server/dog-photo'
import { getDog, listWeights } from '@/lib/server/dogs'
import { friendsOf } from '@/lib/server/friends'
import { getGamelle } from '@/lib/server/gamelle'
import { listUserScans } from '@/lib/server/scanner'
import { loadOgFonts } from './assets'
import { DogStoryCard, type DogStoryData } from './DogStoryCard'

// @cdc V3 lot 5 — données et rendu PNG de la carte d'identité du chien (story 1080 × 1920).
// Mêmes règles que l'accueil du chien : niveau et badges tirés de ce qui est enregistré, note de
// la gamelle notée par notre barème, poids de la dernière pesée. Le maître choisit ce qui s'affiche.

export interface StoryOptions {
  weight: boolean
  score: boolean
}

const kg = (n: number) => `${n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })}`

export async function dogStoryData(userId: string, dogId: string, opts: StoryOptions): Promise<DogStoryData | null> {
  const dog = await getDog(userId, dogId)
  if (!dog) return null
  const [weights, gamelle, scans, friends, photo] = await Promise.all([
    listWeights(dog.id),
    getGamelle(dog.foodSlug),
    listUserScans(userId, 200).catch(() => []),
    friendsOf(dog.id),
    readPhoto(userId, dog.id).catch(() => null),
  ])
  const weightKg = weights[0]?.weightKg ?? dog.weightKg
  const progress = computeProgress(
    {
      name: dog.name,
      profileComplete: Boolean(dog.breedSlug && dog.birthDate && weightKg && dog.food),
      weighDates: weights.map((w) => w.date),
      scanDates: scans.map((s) => s.at),
      foodScore: gamelle?.score ?? null,
    },
    dog.id,
  )
  const stats: DogStoryData['stats'] = []
  if (opts.score && gamelle?.score != null) stats.push({ value: String(gamelle.score), label: 'note gamelle' })
  if (opts.weight && weightKg) stats.push({ value: kg(weightKg), label: 'kg' })
  stats.push({ value: String(friends.friends.length), label: friends.friends.length > 1 ? 'copains' : 'copain' })
  const jpeg = photo ? await sharp(photo).resize(968, 1040, { fit: 'cover' }).jpeg({ quality: 82 }).toBuffer() : null
  return {
    name: dog.name,
    line: [breedName(dog.breedSlug), formatAge(dog.birthDate, dog.birthDateEstimated)].filter(Boolean).join(' · ') || 'Toutou Gourmet',
    level: `Niveau ${progress.level} · ${progress.title}`,
    photo: jpeg ? `data:image/jpeg;base64,${jpeg.toString('base64')}` : null,
    stats,
    badges: progress.badges.filter((b) => b.earned).map((b) => b.mark).slice(0, 6),
  }
}

export async function dogStoryResponse(data: DogStoryData, fileName: string | null): Promise<Response> {
  const fonts = await loadOgFonts()
  const headers: Record<string, string> = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' }
  if (fileName) headers['Content-Disposition'] = `attachment; filename="${fileName}"`
  return new ImageResponse(<DogStoryCard {...data} />, { width: 1080, height: 1920, fonts, headers })
}
