import type { ReactElement } from 'react'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import { getSlotPath, resolveSlot } from '@/data/image-utils'
import type { MonthlyGuide } from '@/data/guides-du-mois'
import type { Dog } from '@/db/schema'
import { ans, longDay } from '@/lib/compte/anniversaire'
import { dayMonth, nextBirthday } from '@/lib/compte/copains'
import { addMonths, occurrences } from '@/lib/compte/rappels'
import { breedName, formatAge } from '@/lib/dog-profile'
import { todayIso } from '@/lib/server/dog-form'
import { listWeights } from '@/lib/server/dogs'
import { dailyRation, getGamelle } from '@/lib/server/gamelle'
import { listReminders } from '@/lib/server/rappels'
import { loadOgFonts, loadOgPhoto } from './assets'
import { A4_PX } from './fiche/scale'
import { GuideAdvice } from './guide/GuideAdvice'
import { GuideCover } from './guide/GuideCover'
import { GuideDog, type GuideDogSheet } from './guide/GuideDog'
import { GuideRecipe } from './guide/GuideRecipe'
import { jpegPagesToPdf } from './pdf-pages'
import { qrDataUri } from './qr'
import { OG_COLORS } from './tokens'

// @cdc V3 lot 5 — PDF du guide du mois (modèle validé guide-shiba-hiver.pdf) : couverture magazine,
// conseils, recette, page du chien du lecteur. Chaque page est rendue par next/og puis enveloppée
// dans un PDF de 3 ou 4 pages A4 (lib/og/pdf-pages.ts). Photo de couverture : manifeste d'images.

const kg = (n: number) => `${n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} kg`

async function dogSheet(userId: string, dog: Dog): Promise<{ sheet: GuideDogSheet; facts: string }> {
  const today = todayIso()
  const [weights, gamelle, reminders] = await Promise.all([listWeights(dog.id), getGamelle(dog.foodSlug), listReminders(userId, dog.id).catch(() => [])])
  const weightKg = weights[0]?.weightKg ?? dog.weightKg
  const ration = dailyRation({ ...dog, weightKg }, gamelle)
  const care = occurrences(reminders, today, addMonths(today, 12)).find((o) => o.date >= today)
  const birthday = dog.birthDate && !dog.birthDateEstimated ? nextBirthday(dog.birthDate, today) : null
  const rows: [string, string][] = []
  if (weightKg) rows.push(['Dernier poids noté', kg(weightKg)])
  if (ration) rows.push(['Ration conseillée', `${ration.grams} g / jour`])
  if (gamelle?.score != null) rows.push(['Note de sa gamelle', `${gamelle.score} / 100`])
  if (care) rows.push([care.reminder.label, dayMonth(care.date)])
  if (birthday) rows.push(['Anniversaire', `${longDay(birthday.iso)} · ${ans(birthday.age)}`])
  if (!rows.length) rows.push(['Profil', 'à compléter'])
  return {
    sheet: { name: dog.name, rows, qr: qrDataUri(`https://www.toutou-gourmet.com/compte/chien/${dog.id}`) },
    facts: [formatAge(dog.birthDate, dog.birthDateEstimated), weightKg ? kg(weightKg) : null].filter(Boolean).join(' · ') || (breedName(dog.breedSlug) ?? ''),
  }
}

async function pageJpeg(page: ReactElement, fonts: Awaited<ReturnType<typeof loadOgFonts>>) {
  const png = Buffer.from(await new ImageResponse(page, { ...A4_PX, fonts }).arrayBuffer())
  const jpeg = await sharp(png).flatten({ background: OG_COLORS.cream }).jpeg({ quality: 80, mozjpeg: true, progressive: false }).toBuffer()
  return { jpeg: new Uint8Array(jpeg), ...A4_PX }
}

export async function guidePdf(g: MonthlyGuide, userId: string, dog: Dog | null, part: 'tout' | 'recette' = 'tout'): Promise<Uint8Array<ArrayBuffer>> {
  if (part === 'recette') {
    const fonts = await loadOgFonts()
    return jpegPagesToPdf([await pageJpeg(<GuideRecipe g={g} />, fonts)], `${g.recipe.title} · Toutou Gourmet`)
  }
  const slot = resolveSlot(g.coverSlot)
  const [fonts, photo, mine] = await Promise.all([
    loadOgFonts(),
    slot?.imageReady ? loadOgPhoto(getSlotPath(slot), A4_PX.width / 2, A4_PX.height / 2) : Promise.resolve(null),
    dog ? dogSheet(userId, dog) : Promise.resolve(null),
  ])
  const pages: ReactElement[] = [
    <GuideCover key="c" g={g} photo={photo} dog={mine && dog ? { name: dog.name, facts: mine.facts } : null} />,
    <GuideAdvice key="a" g={g} />,
    <GuideRecipe key="r" g={g} />,
  ]
  if (mine) pages.push(<GuideDog key="d" g={g} dog={mine.sheet} />)
  const jpegs = []
  for (const p of pages) jpegs.push(await pageJpeg(p, fonts))
  return jpegPagesToPdf(jpegs, `${g.title} · Toutou Gourmet`)
}
