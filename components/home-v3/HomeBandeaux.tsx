import Image from 'next/image'
import Link from 'next/link'
import { DidYouKnow } from '@/components/home-v2/DidYouKnow'
import { getBrandBySlug } from '@/data/brands'
import { shortDiscount } from '@/data/partner-discounts'
import { toGo } from '@/lib/go'
import { getArticleBySlug } from '@/lib/mdx'
import { tempsFort } from '@/lib/temps-fort'
import { BrilleUneFois } from './BrilleUneFois'

// @cdc V3 accueil — bandeau du temps fort (choisi par la date, lib/temps-fort.ts ; hors saison : encart « Le savais-tu »)
// et bloc Dog Chef placé après les classements (maquette da-home.html).

function cibleHref(cible: string): string | null {
  if (cible.startsWith('/')) return cible
  const a = getArticleBySlug(cible)
  return a?.frontmatter.categorySlug ? `/chien/${a.frontmatter.categorySlug}/${cible}` : null
}

export function HomeTempsFort() {
  const tf = tempsFort()
  const href = tf ? cibleHref(tf.cible) : null
  if (!tf || !href) return <DidYouKnow />
  return (
    <BrilleUneFois>
      <Link href={href} data-cta={`temps-fort-${tf.id}`} className="v2 flex flex-col gap-1.5 rounded-card bg-orange p-6 text-ink no-underline">
        <span className="text-[13px] font-semibold">{tf.kicker}</span>
        <span className="font-display text-[clamp(22px,2.6vw,30px)] font-black leading-[1.1]">{tf.titre}</span>
        <span className="text-sm font-semibold underline">{tf.lien}</span>
      </Link>
    </BrilleUneFois>
  )
}

export function HomeDogChef() {
  const brand = getBrandBySlug('dog-chef')
  if (!brand) return null
  const remise = shortDiscount('dog-chef')
  const points = [brand.facts?.madeIn, 'Portions calculées pour son poids, recalculées s’il change', brand.facts?.delivery].filter(Boolean) as string[]
  return (
    <section aria-labelledby="dogchef-accueil" className="grid overflow-hidden rounded-[22px] bg-ink text-cream md:grid-cols-[1fr_1.1fr]">
      <div className="relative min-h-[220px] md:min-h-full">
        <Image src="/images/hero/dogchef-repas-frais.webp" alt="Gamelle de repas frais au bœuf et aux légumes" fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
        {remise ? (
          <p className="absolute left-4 top-4 m-0 rounded-[14px] bg-amber px-3.5 py-2.5 font-display text-2xl font-black leading-none text-ink shadow-[3px_3px_0_var(--ink)]">
            {remise}
            <small className="mt-1 block font-body text-xs font-semibold">box d’essai</small>
          </p>
        ) : null}
        <span className="absolute bottom-2 right-3 text-[11px] text-white/80">Photo d’illustration</span>
      </div>
      <div className="flex flex-col gap-3 p-6 md:p-8">
        <span className="text-[13px] font-semibold text-amber">Repas frais · partenaire</span>
        <h2 id="dogchef-accueil" className="m-0 font-display text-[clamp(26px,3vw,34px)] font-black leading-[1.05] text-cream">Il boude ses croquettes ?</h2>
        <p className="m-0 text-cream/80">Dog Chef cuisine des repas frais à la ration de ton chien et les livre chez toi. {brand.facts?.price ? `${brand.facts.price}.` : ''}</p>
        <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
          {points.map((t) => (
            <li key={t} className="flex gap-2.5 text-[15px]">
              <span aria-hidden="true" className="mt-[7px] size-2 shrink-0 rounded-full bg-orange" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <a
          href={toGo(brand.affiliateUrl)}
          target="_blank"
          rel="sponsored noopener"
          data-cta="home-dogchef"
          className="mt-1 inline-flex min-h-[48px] items-center justify-center self-start whitespace-nowrap rounded-control bg-orange px-6 font-bold text-ink no-underline shadow-[3px_3px_0_#000] hover:underline max-md:self-stretch"
        >
          {remise ? `${remise} sur la box d’essai` : 'Voir l’offre Dog Chef'}
        </a>
        <p className="m-0 text-xs text-cream/60">Lien partenaire : on touche une commission si tu commandes, sans surcoût pour toi.</p>
      </div>
    </section>
  )
}
