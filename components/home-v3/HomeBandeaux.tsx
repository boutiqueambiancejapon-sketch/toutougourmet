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
  return (
    <section aria-labelledby="dogchef-accueil" className="grid items-center gap-5 rounded-[22px] bg-ink px-6 py-6 text-center text-cream md:grid-cols-[auto_1fr_auto] md:text-left">
      {remise ? (
        <p className="m-0 justify-self-center rounded-[14px] bg-amber px-4 py-3 text-center font-display text-2xl font-black leading-none text-ink">
          {remise}
          <small className="mt-1 block font-sans text-xs font-semibold">box d’essai</small>
        </p>
      ) : null}
      <div>
        <h2 id="dogchef-accueil" className="m-0 font-display text-2xl font-black text-cream">Il boude ses croquettes ?</h2>
        <p className="m-0 mt-1.5 text-cream/80">Dog Chef cuisine des repas frais à la ration de ton chien, livrés chez toi, livraison offerte sur la box d’essai.</p>
      </div>
      <a
        href={toGo(brand.affiliateUrl)}
        target="_blank"
        rel="sponsored noopener"
        data-cta="home-dogchef"
        className="inline-flex min-h-[46px] items-center justify-center justify-self-center whitespace-nowrap rounded-control bg-orange px-5 font-bold text-ink no-underline hover:underline"
      >
        Voir l’offre Dog Chef
      </a>
    </section>
  )
}
