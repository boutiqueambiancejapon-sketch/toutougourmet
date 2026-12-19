'use client'

import { ProductSearch } from './ProductSearch'

// @cdc lot 6 — boîte de scan de /scanner (maquette V3 scanner-boutique.html#scanner) : code-barres à gauche,
// photo de l'étiquette à droite, recherche par nom, puis la ligne des chiffres (vrais comptes, servis par la page).
// Seul bouton de scan du site : les pages de consultation n'ont qu'un lien vers /scanner.

function BarcodeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 7v10M12 7v10M16 7v10" />
    </svg>
  )
}

const ACT = 'flex flex-col gap-2 rounded-box bg-cream/[0.07] p-4'
const BTN = 'inline-flex min-h-11 items-center justify-center gap-2 self-stretch whitespace-nowrap rounded-control px-4 text-[15px] font-bold sm:self-start'

interface ScanStartProps {
  monthlyLimit: number
  ratedCount: number | null
  onStart: () => void
  onManual: () => void
  onPhoto: () => void
}

export function ScanStart({ monthlyLimit, ratedCount, onStart, onManual, onPhoto }: ScanStartProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 rounded-hero bg-ink p-4 text-cream sm:grid-cols-2 sm:p-[22px]">
      <div className={ACT}>
        <p className="m-0 font-display text-[19px] font-black">Code-barres</p>
        <p className="m-0 flex-1 text-sm leading-relaxed text-cream/80">Ouvre la caméra du téléphone et vise le code sous le paquet. Sur ordinateur, tape les chiffres.</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <button type="button" onClick={onStart} className={`${BTN} bg-orange text-ink`}>
            <BarcodeIcon />
            Scanner le code-barres
          </button>
          <button type="button" onClick={onManual} className="min-h-11 whitespace-nowrap text-sm font-semibold text-cream underline underline-offset-2">
            Taper les chiffres
          </button>
        </div>
      </div>
      <div className={ACT}>
        <p className="m-0 font-display text-[19px] font-black">Photo de l&apos;étiquette</p>
        <p className="m-0 flex-1 text-sm leading-relaxed text-cream/80">{`Pas de code lisible ? Photographie la composition et les constituants analytiques. Avec un compte gratuit, ${monthlyLimit} photos par mois.`}</p>
        <button type="button" onClick={onPhoto} className={`${BTN} border-[1.5px] border-cream bg-transparent text-cream`}>
          Prendre l&apos;étiquette en photo
        </button>
      </div>
      <div className="sm:col-span-2">
        <ProductSearch onPhoto={onPhoto} />
      </div>
      <p className="m-0 flex flex-wrap gap-x-[18px] gap-y-1 text-[13.5px] text-cream/80 sm:col-span-2">
        {ratedCount ? <span><b className="text-cream">{ratedCount.toLocaleString('fr-FR')}</b> aliments déjà notés</span> : null}
        <span><b className="text-cream">4</b> barèmes : croquettes et pâtées, friandises, compléments, huiles</span>
        <span>Prix Amazon relevés <b className="text-cream">chaque heure</b></span>
      </p>
    </div>
  )
}
