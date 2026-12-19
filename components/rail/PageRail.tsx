import type { ReactNode } from 'react'
import { RailDogChef, RailPrix, RailScanner } from './RailCards'
import { RailProfil } from './RailProfil'

// @cdc V3 — colonne de droite fixe des pages publiques sur ordinateur (maquettes public.html et
// scanner-boutique.html) : profil du chien, scanner, prix du jour, Dog Chef quand le sujet s'y prête.
// Masquée sous 1 024 px : sur mobile, la barre du bas (MobileActionBar) porte le profil et le scanner.

export interface RailOptions {
  titre?: string
  texte?: string
  bouton?: string
  race?: { slug: string; name: string }
  poids?: boolean
  dogChef?: boolean
  prix?: boolean
  scanner?: boolean
}

export function railDefaults(race?: { slug: string; name: string }): { titre: string; texte: string } {
  return race
    ? {
        titre: `Tu as un ${race.name.toLowerCase()} ?`,
        texte: 'Crée son profil : sa ration au gramme, ses pesées et ses aliments notés au même endroit.',
      }
    : {
        titre: 'Crée le profil de ton chien',
        texte: 'Sa ration au gramme, ses pesées et ses aliments notés, gardés au même endroit.',
      }
}

export function RailStack({ options = {}, top }: { options?: RailOptions; top?: ReactNode }) {
  const d = railDefaults(options.race)
  return (
    <>
      <RailProfil
        titre={options.titre ?? d.titre}
        texte={options.texte ?? d.texte}
        bouton={options.bouton}
        race={options.race}
        poids={options.poids}
      />
      {top}
      {options.scanner === false ? null : <RailScanner />}
      {options.prix === false ? null : <RailPrix />}
      {options.dogChef ? <RailDogChef /> : null}
    </>
  )
}

/** `top` (sommaire d'article) se place juste sous la carte du profil, pour que celle-ci reste visible. */
/** Colonne complète : à placer comme deuxième enfant d'une grille lg:grid-cols-[minmax(0,1fr)_320px]. */
export function PageRail({ options, top }: { options?: RailOptions; top?: ReactNode }) {
  return (
    <aside aria-label="Pour ton chien" className="v2 hidden self-stretch lg:block">
      <div className="tg-rail sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col gap-4 overflow-y-auto pb-2">
        <RailStack options={options} top={top} />
      </div>
    </aside>
  )
}

/** Grille page + colonne : le contenu garde sa largeur de lecture, la colonne reste à droite. */
export function WithRail({ children, options, top, className = '' }: { children: ReactNode; options?: RailOptions; top?: ReactNode; className?: string }) {
  return (
    <div className={`grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12 ${className}`}>
      <div className="min-w-0">{children}</div>
      <PageRail options={options} top={top} />
    </div>
  )
}
