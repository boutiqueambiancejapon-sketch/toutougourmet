import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BirthdayInvite } from '@/components/compte/anniversaire/BirthdayInvite'
import { BirthdayRecipe } from '@/components/compte/anniversaire/BirthdayRecipe'
import { GuestbookForm } from '@/components/compte/anniversaire/BirthdayForms'
import { btnPrimaryBlock } from '@/components/compte/espace/ui'
import { FormNotice } from '@/components/compte/fields'
import { isBirthdaySlug } from '@/lib/compte/anniversaire'
import { nextBirthday } from '@/lib/compte/copains'
import { birthdayBySlug, listMessages } from '@/lib/server/birthday'
import { todayIso } from '@/lib/server/dog-form'
import { signGuestbookAction } from '@/app/(fr)/compte/anniversaire-actions'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const b = isBirthdaySlug(slug) ? await birthdayBySlug(slug) : null
  return { title: { absolute: b ? `Anniversaire de ${b.name} — Toutou Gourmet` : 'Anniversaire — Toutou Gourmet' } }
}

// @cdc V3 lot 5 — page d'anniversaire publique du chien, reçue par WhatsApp. Hors Google (groupe
// (garde) : noindex, sans cache ni mesure, limite de débit dans proxy.ts, interdite dans robots).
// En bas, l'invité est invité à créer la page de son propre chien : c'est là qu'il devient un compte.
export default async function BirthdayPublicPage({ params, searchParams }: Params & { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { slug } = await params
  if (!isBirthdaySlug(slug)) notFound()
  const b = await birthdayBySlug(slug)
  if (!b) notFound()
  const query = await searchParams
  const next = nextBirthday(b.birthDate, todayIso())
  const messages = await listMessages(b.dogId)

  return (
    <main className="mx-auto flex max-w-md flex-col gap-5 px-4 py-6">
      <Link href="/" className="self-start text-sm font-semibold text-orange-ink no-underline">
        Toutou Gourmet
      </Link>
      <p className="m-0 -mb-2 text-sm text-ink-3">{`De la part de ${b.owner}`}</p>
      {query.merci ? <FormNotice tone="info">{`Merci, ton mot est dans le livre d'or de ${b.name}.`}</FormNotice> : null}
      <BirthdayInvite
        name={b.name}
        age={next.age}
        iso={next.iso}
        party={b.page.party}
        wishes={b.page.wishes}
        messages={messages}
        form={<GuestbookForm action={signGuestbookAction.bind(null, slug)} dogName={b.name} />}
      />
      <BirthdayRecipe dogName={b.name} />
      <section aria-labelledby="toi-t" className="flex flex-col gap-2 rounded-card bg-amber-bg p-4">
        <h2 id="toi-t" className="m-0 font-display text-lg font-black text-ink">
          Et ton chien, son anniversaire c&apos;est quand ?
        </h2>
        <p className="m-0 text-[15px] text-ink-2">Crée son profil gratuit : sa page d&apos;anniversaire est prête, et on te prévient une semaine avant.</p>
        <Link href="/compte/inscription?retour=/compte/chien/nouveau" className={btnPrimaryBlock}>
          Créer la page de mon chien
        </Link>
      </section>
    </main>
  )
}
