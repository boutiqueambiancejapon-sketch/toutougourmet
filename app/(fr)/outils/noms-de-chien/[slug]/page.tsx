// @cdc V3 SEO noms — pages filles du générateur de noms : outil déjà filtré, texte serveur, une FAQ.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ToolPage } from '@/components/outils/ToolPage'
import { NomsGenerateur } from '@/components/outils/noms/NomsGenerateur'
import { NomsLiens } from '@/components/outils/noms/NomsLiens'
import { NomsSections } from '@/components/outils/noms/NomsSections'
import { NOMS_PAGES_SLUGS, nomsPage } from '@/lib/outils/noms-pages'

export const dynamicParams = false
export const revalidate = 86400 // années et lettre du LOF recalculées chaque jour

const BASE = 'https://www.toutou-gourmet.com/outils/noms-de-chien'

export function generateStaticParams() {
  return NOMS_PAGES_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = nomsPage((await params).slug)
  if (!page) return {}
  const url = `${BASE}/${page.slug}`
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.description, url, type: 'website' },
  }
}

export default async function NomsFillePage({ params }: { params: Promise<{ slug: string }> }) {
  const page = nomsPage((await params).slug)
  if (!page) notFound()
  const [premiere, ...suite] = page.sections
  const path = `/outils/noms-de-chien/${page.slug}`
  return (
    <ToolPage
      slug="noms"
      path={path}
      crumb={page.crumb}
      title={page.h1}
      lead={<p>{page.lead}</p>}
      methodTitle={premiere.h2}
      method={premiere.p.map((t) => <p key={t}>{t}</p>)}
      after={<div className="flex flex-col gap-10"><NomsSections sections={suite} /><NomsLiens actuel={path} /></div>}
      faqTitle="Questions fréquentes"
      faq={page.faq}
      app={{ name: `${page.crumb} | Toutou Gourmet`, description: page.description }}
      rail={{ titre: 'Tu as choisi ?', texte: 'Donne-lui son profil : sa ration au gramme, ses pesées et ses aliments notés au même endroit.' }}
    >
      <NomsGenerateur depart={page.depart} />
    </ToolPage>
  )
}
