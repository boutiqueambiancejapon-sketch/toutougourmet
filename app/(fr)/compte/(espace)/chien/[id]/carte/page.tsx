import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ShareStory } from '@/components/compte/carte/ShareStory'
import { PageHeading } from '@/components/compte/espace/PageHeading'
import { btnPrimary } from '@/components/compte/espace/ui'
import { getSessionUser } from '@/lib/server/auth'
import { getDog } from '@/lib/server/dogs'

export const metadata: Metadata = { title: "Carte d'identité du chien", robots: { index: false } }

// @cdc V3 lot 5 — carte d'identité du chien en image story (maquette toutou-v3/compte.html#carte) :
// aperçu à gauche, choix des chiffres affichés, téléchargement et partage. Pas de ville : le profil
// n'en garde pas. L'image porte l'adresse du site.

function Toggle({ on, label, href }: { on: boolean; label: string; href: string }) {
  return (
    <Link href={href} scroll={false} replace aria-pressed={on} className="flex min-h-11 items-center justify-between gap-3 text-[15px] text-ink no-underline">
      <span>{label}</span>
      <span aria-hidden="true" className={`relative h-7 w-12 flex-none rounded-pill transition-colors ${on ? 'bg-green-ink' : 'bg-line-2'}`}>
        <span className={`absolute top-1 size-5 rounded-full bg-paper transition-[left] motion-reduce:transition-none ${on ? 'left-6' : 'left-1'}`} />
      </span>
    </Link>
  )
}

export default async function CartePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params
  const user = await getSessionUser()
  if (!user) redirect(`/compte/connexion?retour=/compte/chien/${encodeURIComponent(id)}/carte`)
  const dog = await getDog(user.id, id)
  if (!dog) notFound()
  const q = await searchParams
  const weight = q.poids !== '0'
  const score = q.note !== '0'
  const qs = (w: boolean, s: boolean) => `${w ? '' : 'poids=0&'}${s ? '' : 'note=0&'}`
  const base = `/compte/chien/${dog.id}/carte`
  const img = `/api/compte/chien/${dog.id}/carte?${qs(weight, score)}`

  return (
    <div className="grid items-start gap-8 md:grid-cols-[300px_minmax(0,1fr)]">
      <Image src={img} alt={`Carte d'identité de ${dog.name}`} width={1080} height={1920} unoptimized className="mx-auto h-auto w-full max-w-[300px] rounded-hero border border-line shadow-sm md:order-none" />
      <div className="flex min-w-0 flex-col gap-4 md:order-first md:col-start-2 md:row-start-1">
        <PageHeading title={`Carte d'identité de ${dog.name}`} lead={<p>Elle se met à jour toute seule : niveau, badges, note de sa gamelle. Tu choisis les chiffres affichés.</p>} />
        <div className="flex max-w-[460px] flex-col rounded-card border border-line bg-paper px-4 py-2">
          <Toggle on={weight} label="Afficher le poids" href={`${base}?${qs(!weight, score)}`} />
          <Toggle on={score} label="Afficher la note de sa gamelle" href={`${base}?${qs(weight, !score)}`} />
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`${img}dl=1`} download className={btnPrimary}>
            Télécharger l&apos;image
          </a>
          <ShareStory src={img} dogName={dog.name} />
        </div>
        <p className="m-0 max-w-[460px] text-[13.5px] text-ink-3">Format story (1080 × 1920) pour Instagram ou le statut WhatsApp. Sans photo de {dog.name}, la carte affiche son initiale : ajoute-la depuis son accueil.</p>
      </div>
    </div>
  )
}
