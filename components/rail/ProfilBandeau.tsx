import Image from 'next/image'
import Link from 'next/link'
import { CARNET_PATH } from './rail-links'

// @cdc V3 — bandeau « Pour ton chien » des rayons boutique (maquette scanner-boutique.html#boutique) : la boutique
// garde toute la largeur pour ses filtres et ses fiches, le profil passe sous le titre et renvoie vers la page publique
// du carnet (compte gratuit). Fonction réelle seulement : chaque fiche dit si la recette convient au chien enregistré.
export function ProfilBandeau({ nom }: { nom: string }) {
  return (
    <aside aria-label="Pour ton chien" className="flex flex-col gap-3 rounded-card border border-green bg-green-bg px-4 py-3.5 md:flex-row md:items-center md:gap-4">
      <Image src="/images/hero/tete-shiba.webp" alt="" width={52} height={52} className="hidden size-[52px] shrink-0 rounded-full bg-paper object-cover md:block" />
      <div className="min-w-0 flex-1">
        <p className="m-0 text-[12.5px] font-bold uppercase tracking-[.05em] text-green-ink">Pour ton chien</p>
        <p className="m-0 font-semibold text-ink">{`Quelles ${nom} conviennent à ton chien ?`}</p>
        <p className="m-0 text-sm leading-relaxed text-ink-2">Enregistre son âge, son poids et sa race : chaque fiche te dit si la recette lui convient, à vérifier ou à éviter, et pourquoi.</p>
      </div>
      <Link
        href={CARNET_PATH}
        data-cta="boutique-profil"
        className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control bg-green-ink px-5 font-semibold text-paper no-underline hover:underline"
      >
        Créer le profil de mon chien
      </Link>
    </aside>
  )
}
