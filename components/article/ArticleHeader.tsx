import Image from 'next/image'
import Link from 'next/link'
import { Illustration } from '@/components/ui/Illustration'
import { getCategoryPill } from '@/lib/og/tokens'
import { CategoryIcon } from '@/components/icons'
import { BreadcrumbNav, type BreadcrumbItem } from '@/components/ui/BreadcrumbNav'
import { titleTypo } from '@/lib/title-typo'

// @cdc 04-pages — en-tête d'article V2 (prototype) : fil d'Ariane, H1, chapô,
// ligne rubrique · auteur · date de mise à jour en <time>, cover à droite.
// Pas de pastille au-dessus du titre (audit design 2026-11-02, §2.3).
// @cdc perf — lien auteur sans prefetch : la page auteur pèse ≈ 50 Ko de données + 35 Ko de JS.

export type { BreadcrumbItem }

interface ArticleHeaderProps {
  breadcrumb: BreadcrumbItem[]
  categorySlug: string
  coverSlot: string
  title: string
  description: string
  author: { name: string; url: string }
  /** Date ISO (AAAA-MM-JJ) de la dernière mise à jour */
  updatedIso: string
  updatedDisplay: string
  readTime: number
  /** Bloc affiché sous l'auteur (fiche chiffrée des pages race) */
  extra?: React.ReactNode
  /** Bloc affiché juste sous le chapô (verdict des articles « peut-il manger ») */
  lead?: React.ReactNode
  /** Urgence, aliment « danger » : pas d'image, verdict juste sous le chapô et juste avant les gestes ;
      la ligne auteur et date passe en bas d'article (ArticleLayout), le bouton d'appel reste au premier écran. */
  urgent?: boolean
  /** Actualités (Discover) : image propre à l'article à la place de la couverture de rubrique */
  coverImage?: { src: string; alt: string }
  /** Actualités : lien de rubrique vers /actualites au lieu de /chien/<rubrique> */
  categoryLink?: { href: string; label: string }
  /** Pages « peut-il manger » : carte réponse indexable sous le H1, à la place de la couverture (lib/answer-card.ts) */
  answerCard?: { src: string; alt: string; width: number; height: number }
}

type ArticleMetaProps = Pick<ArticleHeaderProps, 'categorySlug' | 'author' | 'updatedIso' | 'updatedDisplay' | 'readTime' | 'categoryLink'>

export function ArticleMeta({ categorySlug, author, updatedIso, updatedDisplay, readTime, categoryLink }: ArticleMetaProps) {
  const pill = categoryLink ?? { label: getCategoryPill(categorySlug).label, href: `/chien/${categorySlug}` }
  return (
    <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-2">
      <Link href={pill.href} className="inline-flex items-center gap-1.5 text-ink-2 no-underline hover:text-ink">
        {categoryLink ? null : <CategoryIcon slug={categorySlug} className="size-[18px]" />}
        {pill.label}
      </Link>
      <span aria-hidden="true">·</span>
      <Link href={author.url} prefetch={false} className="font-semibold text-ink no-underline hover:text-orange-ink">{author.name}</Link>
      <span aria-hidden="true">·</span>
      <span>
        Mis à jour le <time dateTime={updatedIso}>{updatedDisplay}</time>
      </span>
      <span aria-hidden="true">·</span>
      <span>{readTime} min de lecture</span>
    </p>
  )
}

export function ArticleHeader(props: ArticleHeaderProps) {
  const { breadcrumb, coverSlot, title, description, extra, lead, urgent = false, coverImage, answerCard } = props
  // @cdc 06-seo — carte réponse : adresse stable gardée telle quelle dans le HTML (unoptimized) pour Google Images.
  const card = answerCard ? (
    <Image src={answerCard.src} alt={answerCard.alt} width={answerCard.width} height={answerCard.height} unoptimized priority className="h-auto w-full rounded-hero border border-line" />
  ) : null
  return (
    <header className={`v2 mx-auto flex max-w-page flex-col px-4 md:px-8 md:pt-10 ${urgent ? 'gap-2 pt-2' : 'gap-6 pt-6'}`}>
      <BreadcrumbNav items={breadcrumb} compact={urgent} />
      <div className={`grid grid-cols-1 items-center gap-6 ${urgent ? 'max-w-[760px]' : 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12'}`}>
        <div className={`flex min-w-0 flex-col ${urgent ? 'gap-3' : 'gap-4'}`}>
          <h1 className="m-0 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-black leading-[1.08] tracking-tight text-ink [text-wrap:balance]">
            {titleTypo(title)}
          </h1>
          <p className="m-0 text-base leading-relaxed text-ink-2 md:text-lg">{description}</p>
          {urgent ? null : lead}
          {urgent ? null : <ArticleMeta {...props} />}
          {urgent ? lead : null}
          {urgent ? card : null}
          {extra}
        </div>
        {urgent ? null : card ?? (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-hero">
            {coverImage ? (
              <Image src={coverImage.src} alt={coverImage.alt} fill priority sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
            ) : <Illustration
              slot={coverSlot}
              alt={`Illustration : ${title}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="!rounded-none"
            />}
          </div>
        )}
      </div>
    </header>
  )
}
