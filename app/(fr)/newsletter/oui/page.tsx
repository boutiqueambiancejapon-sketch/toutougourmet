import type { Metadata } from 'next'
import Link from 'next/link'
import { verifyOptInToken } from '@/lib/emails/optin'
import { optIn } from './actions'

// @cdc e-mails — page d'accord ouverte depuis le bouton « Oui, je veux le guide du mois » de
// l'e-mail de service. L'inscription se fait au clic sur le bouton (formulaire POST), pas à
// l'ouverture du lien : les antivirus de messagerie ouvrent les liens et inscriraient les gens à
// leur insu. Jamais indexée, absente du sitemap.

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Recevoir le guide du mois',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
}

interface PageProps {
  searchParams: Promise<{ e?: string | string[]; t?: string | string[]; etat?: string | string[] }>
}

const one = (v: string | string[] | undefined): string => (Array.isArray(v) ? (v[0] ?? '') : (v ?? ''))

export default async function OptInPage({ searchParams }: PageProps) {
  const sp = await searchParams
  const email = one(sp.e)
  const token = one(sp.t)
  const state = one(sp.etat)
  const valid = verifyOptInToken(email, token, process.env.NEWSLETTER_SECRET ?? '')
  const done = state === 'fait' || state === 'fait-sans-guide'

  return (
    <div className="mx-auto w-full max-w-[560px] px-4 py-12">
      <h1 className="page-title mb-4">Recevoir le guide du mois</h1>
      {!valid && (
        <p className="text-ink-2">
          Ce lien n&apos;est pas valide ou a été coupé par ta messagerie. Le formulaire du guide est en bas de chaque page du{' '}
          <Link href="/" className="underline underline-offset-2">
            site
          </Link>
          .
        </p>
      )}
      {valid && done && (
        <div role="status" className="rounded-box border border-line bg-green-bg px-4 py-3 text-green-ink">
          <p className="m-0">
            C&apos;est fait : {email} recevra le guide du mois et nos conseils.
            {state === 'fait' ? ' Le guide de la gamelle arrive par e-mail dans quelques minutes.' : ''}
          </p>
          <p className="m-0 mt-2">
            Le guide du mois t&apos;attend aussi dans{' '}
            <Link href="/compte/bibliotheque" className="underline underline-offset-2">
              ta bibliothèque
            </Link>
            .
          </p>
        </div>
      )}
      {valid && state === 'erreur' && (
        <p role="alert" className="mb-6 rounded-box border border-line bg-rose-bg px-4 py-3 text-rose-ink">
          L&apos;inscription n&apos;a pas abouti. Réessaie dans quelques minutes.
        </p>
      )}
      {valid && !done && (
        <form action={optIn} className="flex flex-col items-start gap-4">
          <p className="text-ink-2">
            L&apos;adresse {email} recevra le guide de la gamelle en PDF, puis pendant trois mois un e-mail tous les dix jours environ (un conseil, puis
            une offre de nos partenaires, à tour de rôle), et ensuite une lettre par mois. Un lien en bas de chaque e-mail permet d&apos;arrêter.
          </p>
          <input type="hidden" name="e" value={email} />
          <input type="hidden" name="t" value={token} />
          <button type="submit" className="min-h-12 whitespace-nowrap rounded-control bg-orange px-5 font-semibold text-ink hover:underline">
            Oui, je veux le guide du mois
          </button>
        </form>
      )}
    </div>
  )
}
