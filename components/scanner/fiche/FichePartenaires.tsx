import Link from 'next/link'
import { brandPath, getBrandBySlug, type Brand } from '@/data/brands'
import { toGo } from '@/lib/go'

// @cdc affiliation — fiche notée sous 75/100 (06/12/2026, propriétaire) : « alternative mieux notée », Dog Chef et
// Franklin seulement si leur meilleure recette fait mieux que la fiche à notre barème (notes lues dans nos fiches, jamais
// ajustées). Lien d'achat direct, et « En savoir plus » qui ouvre un résumé (popover natif, sans JavaScript).

export const PARTENAIRES_SOUS = 75
const min = (t: string) => t.charAt(0).toLowerCase() + t.slice(1)
type Slug = 'dog-chef' | 'franklin'
const ANGLE: Record<Slug, { titre: string; bouton: string }> = {
  'dog-chef': { titre: 'Repas frais cuisinés, portion calculée pour ton chien', bouton: 'Composer son menu' },
  franklin: { titre: 'Croquettes mono-protéine, sans céréales', bouton: 'Voir les croquettes' },
}

function Carte({ b, slug, note }: { b: Brand; slug: Slug; note: number }) {
  const id = `savoir-${slug}`
  const go = toGo(b.affiliateUrl)
  return (
    <li className="flex flex-col gap-2 rounded-card border-2 border-ink bg-paper p-4">
      <p className="m-0 font-display text-lg font-black text-ink">{b.name}</p>
      <p className="m-0 text-[15px] leading-relaxed text-ink-2">{`${ANGLE[slug].titre}. Meilleure recette : ${note}/100 à notre barème.`}</p>
      {b.discountOffer ? <p className="m-0 text-sm font-semibold text-ink">{b.discountOffer}</p> : null}
      <div className="flex flex-wrap items-center gap-3">
        <a href={go} rel="sponsored nofollow noopener" target="_blank" data-cta={`fiche-alternative-${slug}`} className="inline-flex min-h-11 items-center whitespace-nowrap rounded-control bg-orange px-4 font-semibold text-ink no-underline hover:underline">
          {ANGLE[slug].bouton}
        </a>
        <button type="button" popoverTarget={id} className="min-h-11 cursor-pointer whitespace-nowrap bg-transparent text-sm text-ink-2 underline underline-offset-2">
          En savoir plus
        </button>
      </div>
      <div id={id} popover="auto" className="m-auto w-[min(92vw,30rem)] rounded-card border-2 border-ink bg-paper p-5 text-ink backdrop:bg-ink/40">
        <p className="m-0 font-display text-xl font-black">{b.name}</p>
        <p className="mt-1 mb-3 text-sm text-ink-2">{b.tagline}</p>
        <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed">
          {b.pros.filter((p) => !p.startsWith(b.tagline.split(' ').slice(0, 3).join(' '))).slice(0, 4).map((p) => <li key={p}>{p}</li>)}
        </ul>
        <p className="mt-3 mb-0 text-sm text-ink-2">{`Fabrication : ${min(b.facts.madeIn)}. Livraison : ${min(b.facts.delivery)}. Prix : ${min(b.facts.price)}.`}</p>
        {b.discountOffer ? <p className="mt-2 mb-0 text-sm font-semibold">{`Offre : ${b.discountOffer}`}</p> : null}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a href={go} rel="sponsored nofollow noopener" target="_blank" data-cta={`fiche-alternative-${slug}-modale`} className="inline-flex min-h-11 items-center whitespace-nowrap rounded-control bg-orange px-4 font-semibold text-ink no-underline hover:underline">
            {ANGLE[slug].bouton}
          </a>
          <Link href={brandPath(b.slug)} className="text-sm text-ink-2 underline underline-offset-2">{`Notre avis sur ${b.name}`}</Link>
          <button type="button" popoverTarget={id} popoverTargetAction="hide" className="ml-auto min-h-11 cursor-pointer bg-transparent text-sm text-ink-2 underline">Fermer</button>
        </div>
      </div>
    </li>
  )
}

export function FichePartenaires({ score, brand, croquettes, notes }: { score: number | null; brand: string | null; croquettes: boolean; notes: Record<Slug, number | null> }) {
  if (score === null || score >= PARTENAIRES_SOUS) return null
  const ordre: Slug[] = croquettes ? ['franklin', 'dog-chef'] : ['dog-chef', 'franklin']
  const cartes = ordre
    .map((slug) => ({ slug, b: getBrandBySlug(slug), note: notes[slug] }))
    .filter((c): c is { slug: Slug; b: Brand; note: number } => Boolean(c.b) && c.note !== null && c.note > score && !new RegExp(c.slug.replace('-', ' '), 'i').test(brand ?? ''))
  if (!cartes.length) return null
  return (
    <section aria-labelledby="alternative" className="flex flex-col gap-3">
      <h2 id="alternative" className="m-0 font-display text-2xl font-black text-ink">Quelle alternative mieux notée&nbsp;?</h2>
      <p className="m-0 text-base leading-relaxed text-ink-2">{`Cette recette obtient ${score}/100. ${cartes.length > 1 ? 'Ces deux marques partenaires font' : 'Cette marque partenaire fait'} mieux à notre barème :`}</p>
      <ul role="list" className="m-0 flex list-none flex-col gap-3 p-0">
        {cartes.map((c) => <Carte key={c.slug} {...c} />)}
      </ul>
      <p className="m-0 text-sm text-ink-2">Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi. Les notes ne dépendent pas de ce partenariat.</p>
    </section>
  )
}
