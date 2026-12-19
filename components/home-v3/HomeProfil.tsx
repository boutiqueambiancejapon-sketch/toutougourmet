import Image from 'next/image'
import Link from 'next/link'
import { CARNET_PATH, profilHref } from '@/components/rail/rail-links'
import { computeRation } from '@/lib/calculators'

// @cdc V3 accueil — bloc « Crée le profil de ton chien » (maquette da-home.html, validée le 19/12/2026) : sous les
// chiffres du haut de page sur ordinateur (version compacte), après le temps fort sur mobile (avec la carte d'exemple).
// Seules les fonctions déjà ouvertes dans le compte sont listées ; la page carnet présente le reste.

// Carte d'exemple : ration réelle de l'outil pour un shiba adulte de 9,8 kg, activité normale, stérilisé.
const EXEMPLE = computeRation({ animal: 'chien', weightKg: 9.8, ageGroup: 'adulte', activityLevel: 'normal', sterilized: true })

const ATOUTS = ['Ration calculée pour lui', 'Courbe de poids et pesées', 'Ses aliments notés, gardés', 'Fiche de garde à partager']

export function HomeProfil({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <section
      aria-labelledby={compact ? 'profil-accueil' : 'profil-accueil-m'}
      className={`grid items-center gap-6 rounded-[24px] border-[1.5px] border-ink bg-amber-bg ${compact ? 'max-w-[560px] p-5 shadow-[3px_3px_0_var(--ink)]' : 'p-5 shadow-[4px_4px_0_var(--ink)] md:grid-cols-[1.1fr_1fr] md:p-7'} ${className}`}
    >
      <div>
        <p className="m-0 text-[13px] font-semibold text-orange-ink">Gratuit · sans application</p>
        <h2 id={compact ? 'profil-accueil' : 'profil-accueil-m'} className={`m-0 mt-1.5 font-display font-black leading-[1.05] text-ink ${compact ? 'text-2xl' : 'text-[clamp(26px,3vw,34px)]'}`}>
          Crée le profil de ton chien
        </h2>
        <p className={`m-0 mt-2.5 text-ink-2 ${compact ? 'text-[14.5px]' : ''}`}>Toutou se souvient de lui : sa ration au gramme, son poids et sa gamelle notée.</p>
        <ul role="list" className="m-0 my-3.5 grid list-none gap-x-4 gap-y-1.5 p-0 sm:grid-cols-2">
          {ATOUTS.map((a) => (
            <li key={a} className="relative pl-[22px] text-[15px] text-ink before:absolute before:top-[7px] before:left-0 before:size-2.5 before:rounded-[3px] before:bg-orange before:content-['']">{a}</li>
          ))}
        </ul>
        <p className="m-0 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href={profilHref('home-profil')} data-cta="home-profil" className="inline-flex min-h-[46px] items-center whitespace-nowrap rounded-control bg-orange px-5 font-bold text-ink no-underline shadow-[3px_3px_0_var(--ink)] hover:underline">
            Créer le profil de mon chien
          </Link>
          <Link href={CARNET_PATH} className="whitespace-nowrap font-bold text-orange-ink">Tout sur le compte gratuit</Link>
        </p>
      </div>
      {compact ? null : (
        <div className="tg-flotte rotate-[1.5deg] rounded-[18px] border border-line bg-paper p-4" aria-label="Exemple de profil">
          <div className="flex items-center gap-3">
            <Image src="/images/hero/tete-shiba.webp" alt="" width={58} height={58} className="size-[58px] rounded-full bg-amber-bg object-cover" />
            <div>
              <b className="font-display text-[22px] font-black">Kumo</b>
              <br />
              <small className="text-ink-2">Exemple · shiba inu stérilisé</small>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[[`${EXEMPLE.gKibble} g`, 'de croquettes'], ['9,8 kg', 'stable'], ['2', 'repas']].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-cream-2 p-2">
                <b className="block font-display text-lg font-black">{v}</b>
                <small className="text-[11.5px] text-ink-2">{l}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
