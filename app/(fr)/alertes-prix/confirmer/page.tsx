import type { Metadata } from 'next'
import Link from 'next/link'
import { profilHref } from '@/components/rail/rail-links'
import { euros } from '@/lib/scanner/prix'
import { confirmerAlerte } from '@/lib/server/alertes-prix/store'

// @cdc V3 lot 2 — lien de l'e-mail de confirmation : l'alerte prix devient active (double accord). Page non indexée.

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Alerte prix confirmée', robots: { index: false, follow: false } }

const BTN = 'inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-control px-5 font-semibold no-underline'

export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams
  const a = t ? await confirmerAlerte(t).catch(() => null) : null
  return (
    <main className="v2 mx-auto flex max-w-prose flex-col gap-4 px-4 pt-8 pb-16 md:px-8">
      <h1 className="m-0 font-display text-3xl font-black text-ink">{a ? 'Ton alerte prix est active' : 'Ce lien ne marche plus'}</h1>
      <p className="m-0 text-base leading-relaxed text-ink-2">
        {!a
          ? "Il a peut-être été copié en partie. Refais la demande depuis la fiche du produit : un nouveau lien partira aussitôt."
          : a.cible === 'promos'
            ? 'On t’écrit quand une croquette bien notée passe en promotion, une fois par semaine au plus.'
            : `On t’écrit dès que ${a.produit ?? 'ce produit'} passe sous ${a.seuilKg ? `${euros(a.seuilKg)} le kilo` : 'ton seuil'}, chez Maxi Zoo ou sur Amazon. Chaque e-mail porte un lien pour arrêter.`}
      </p>
      {a ? (
        <div className="flex flex-col gap-3 rounded-card border border-line bg-paper p-4">
          <p className="m-0 text-base font-semibold text-ink">Et sa ration avec ce paquet ?</p>
          <p className="m-0 text-[15px] leading-relaxed text-ink-2">Le profil de ton chien calcule sa ration au gramme et garde ses aliments notés au même endroit. Gratuit.</p>
          <div className="flex flex-wrap gap-3">
            <Link href={profilHref('alerte-prix')} data-cta="alerte-profil" className={`${BTN} bg-orange text-ink`}>Créer le profil de mon chien</Link>
            {a.slug ? <Link href={`/croquettes/${a.slug}`} className={`${BTN} border border-line-2 bg-paper text-ink`}>Revoir la fiche</Link> : null}
          </div>
        </div>
      ) : (
        <Link href="/scanner" className={`${BTN} self-start bg-orange text-ink`}>Retrouver un produit</Link>
      )}
    </main>
  )
}
