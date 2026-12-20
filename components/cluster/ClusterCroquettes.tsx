import Link from 'next/link'
import { PILIER_CROQUETTES, PROFILS_CROQUETTES, profilCroquettes, type ProfilCroquettes } from '@/lib/cluster-croquettes'

// @cdc seo-geo — maillage du cluster croquettes (docs/clusters.md) : bloc du pilier et lien des pages filles.

const H2 = 'm-0 font-display text-[clamp(22px,2.6vw,28px)] font-bold leading-tight text-ink'

/** Pilier /meilleures-croquettes : un lien vers chaque page qui porte « croquettes <profil> ». */
export function SelonTonChien() {
  return (
    <section aria-labelledby="selon-ton-chien" className="flex flex-col gap-3">
      <h2 id="selon-ton-chien" className={H2}>Selon ton chien</h2>
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
        {PROFILS_CROQUETTES.map((p) => (
          <li key={p.slug} className="min-w-0">
            <Link href={p.page} className="flex h-full flex-col gap-0.5 rounded-card border border-line bg-paper px-4 py-3 !text-ink !no-underline hover:border-ink">
              <span className="text-[16px] font-bold">{p.label}</span>
              <span className="text-[14px] text-ink-2">{p.question}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Page fille : retour au pilier et ses 2 profils voisins, juste sous le titre. Une page satellite renvoie d'abord à son profil. */
export function FilleCroquettes({ profil, satellite = false }: { profil: ProfilCroquettes; satellite?: boolean }) {
  const voisins = satellite ? [profil] : profil.voisins.map(profilCroquettes).filter((v): v is ProfilCroquettes => Boolean(v))
  return (
    <nav aria-label="Autres profils de chien" className="flex flex-wrap items-center gap-2 text-[14px]">
      <Link href={PILIER_CROQUETTES} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3 py-1.5 font-semibold !text-ink !no-underline hover:border-ink">Toutes les croquettes notées</Link>
      {voisins.map((v) => (
        <Link key={v.slug} href={v.page} className="whitespace-nowrap rounded-pill border border-line bg-paper px-3 py-1.5 !text-ink !no-underline hover:border-ink">{v.lien}</Link>
      ))}
    </nav>
  )
}

/** Facette boutique : renvoie vers la page qui aide à choisir. */
export function GuideDuProfil({ profil }: { profil: ProfilCroquettes }) {
  return (
    <p className="m-0 max-w-[45rem] rounded-card border border-line bg-cream-2 px-4 py-3 text-[15px] text-ink-2">
      {'Pas encore décidé ? '}
      <Link href={profil.page} className="font-semibold !text-orange-ink underline">{profil.question}</Link>
      {' Notre guide compare les recettes une par une.'}
    </p>
  )
}
