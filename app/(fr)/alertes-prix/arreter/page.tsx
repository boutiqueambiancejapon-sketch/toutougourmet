import type { Metadata } from 'next'
import Link from 'next/link'
import { arreterAlerte } from '@/lib/server/alertes-prix/store'

// @cdc V3 lot 2 — arrêt d'une alerte prix en un clic, depuis le lien écrit dans chaque e-mail. Page non indexée.

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Alerte prix arrêtée', robots: { index: false, follow: false } }

export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams
  const ok = t ? await arreterAlerte(t).catch(() => false) : false
  return (
    <main className="v2 mx-auto flex max-w-prose flex-col gap-4 px-4 pt-8 pb-16 md:px-8">
      <h1 className="m-0 font-display text-3xl font-black text-ink">{ok ? 'Alerte arrêtée' : 'Ce lien ne marche plus'}</h1>
      <p className="m-0 text-base leading-relaxed text-ink-2">{ok ? 'Tu ne recevras plus cette alerte prix. Les autres alertes de ton adresse continuent, chacune a son propre lien.' : 'Écris-nous depuis la page contact : on arrête l’alerte à la main.'}</p>
      <Link href={ok ? '/scanner' : '/contact'} className="inline-flex min-h-12 items-center self-start whitespace-nowrap rounded-control bg-orange px-5 font-semibold text-ink no-underline">
        {ok ? 'Scanner un autre paquet' : 'Nous écrire'}
      </Link>
    </main>
  )
}
