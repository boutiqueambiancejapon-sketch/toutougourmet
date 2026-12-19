import Image from 'next/image'
import Link from 'next/link'
import { profilHref } from './rail-links'

// @cdc V3 — bandeau « profil du chien » des rayons boutique (maquette scanner-boutique.html#boutique) : la boutique
// garde toute la largeur pour ses filtres et ses fiches, le profil passe sous le titre. Fonction réelle seulement :
// chaque fiche produit dit si la recette convient au chien enregistré (« Vérifier pour mon chien »).
export function ProfilBandeau({ nom }: { nom: string }) {
  return (
    <aside aria-label="Profil du chien" className="flex flex-col gap-3 rounded-card border border-green bg-green-bg p-4 md:flex-row md:items-center md:gap-5">
      <Image src="/images/hero/tete-shiba.webp" alt="" width={56} height={56} className="hidden size-14 shrink-0 rounded-full bg-paper object-cover md:block" />
      <div className="flex-1">
        <p className="m-0 font-semibold text-ink">{`Quelles ${nom} conviennent à ton chien ?`}</p>
        <p className="m-0 text-[15px] leading-relaxed text-ink-2">Avec son profil, chaque fiche te dit si la recette lui convient, à vérifier ou à éviter, avec les raisons.</p>
      </div>
      <Link
        href={profilHref('rail-profil')}
        data-cta="boutique-profil"
        className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control bg-green-ink px-5 font-semibold text-paper no-underline hover:underline"
      >
        Créer le profil de mon chien
      </Link>
    </aside>
  )
}
