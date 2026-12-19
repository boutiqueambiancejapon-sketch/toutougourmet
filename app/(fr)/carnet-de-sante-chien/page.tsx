import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqItem, FaqList } from '@/components/article/Faq'
import { Comparatif, Ecran, EcranDetail, Etapes, Fonctions } from '@/components/carnet/CarnetSections'
import { CarnetCta } from '@/components/carnet/CarnetCta'
import { FAQ } from '@/components/carnet/carnet-data'
import { HomeDogChef } from '@/components/home-v3/HomeBandeaux'
import { profilHref } from '@/components/rail/rail-links'
import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'

// @cdc V3 — page publique du compte gratuit (maquette compte-gratuit.html, validée le 19/12/2026), requête visée
// « carnet de santé chien en ligne ». Reliée depuis l'accueil, le bouton « Mon chien » de l'en-tête et la colonne
// de droite. /mon-chien reste en ligne, inchangée. Une seule FAQ, en bas ; JSON-LD identique au texte affiché.

const URL = 'https://www.toutou-gourmet.com/carnet-de-sante-chien'

export const metadata: Metadata = {
  title: { absolute: 'Carnet de santé du chien en ligne, gratuit et sans application' },
  description: 'Sa ration au gramme, ses pesées, ses aliments notés et sa fiche de garde dans un carnet en ligne gratuit, sur téléphone et ordinateur.',
  alternates: { canonical: URL },
  openGraph: { title: 'Le carnet de santé de ton chien, en ligne et gratuit', url: URL, type: 'website' },
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}
const appLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Carnet du chien Toutou Gourmet',
  url: URL,
  applicationCategory: 'LifestyleApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
}

export default function CarnetPage() {
  return (
    <div className="v2 mx-auto flex max-w-page flex-col gap-20 px-4 pt-4 pb-20 md:px-8 md:pt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col gap-5">
          <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Carnet de santé du chien' }]} />
          <h1 className="tg-entree m-0 font-display text-[clamp(2.4rem,5.4vw,3.9rem)] font-black leading-[1.03] tracking-tight text-ink">
            Le carnet de santé de ton chien, en ligne et <span className="tg-marker rounded-box bg-rose px-1">gratuit</span>
          </h1>
          <p className="m-0 max-w-[560px] text-lg leading-relaxed text-ink-2">
            Sa ration au gramme, son poids, ses aliments notés, sa fiche de garde et ses rappels de vaccins, au même endroit, sur téléphone et sur ordinateur. Le carnet partagé avec la famille arrive ensuite.
          </p>
          <p className="m-0 flex flex-wrap gap-3">
            <Link href={profilHref('page-carnet')} data-cta="carnet-hero" className="inline-flex min-h-12 items-center whitespace-nowrap rounded-control bg-orange px-5 font-bold text-ink no-underline shadow-[4px_4px_0_var(--ink)] hover:underline">
              Créer le profil de mon chien
            </Link>
            <a href="#fonctions" className="inline-flex min-h-12 items-center whitespace-nowrap rounded-control border-[1.5px] border-ink bg-paper px-5 font-bold text-ink no-underline hover:underline">
              Voir les fonctions
            </a>
          </p>
          <ul role="list" className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-[15px] text-ink-2">
            {['Gratuit', 'Sans application', 'Compte ouvert tout de suite'].map((t) => (
              <li key={t} className="relative pl-5 before:absolute before:top-[3px] before:left-0 before:font-bold before:text-green-ink before:content-['✓']">{t}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <Ecran src="/images/compte/ecran-accueil.webp" alt="Exemple de page d'accueil du compte : profil de Kumo, sa gamelle notée, sa ration du jour et ses rappels" priority />
          <p className="m-0 text-sm text-ink-3">Exemple d’écran du compte, chien fictif. Rappels, quêtes et carnet partagé sont en préparation.</p>
        </div>
      </section>
      <Fonctions />
      <EcranDetail
        titre="Toute la maison sur le même carnet"
        texte="Hugo voulait redonner le repas du matin : Léa l’avait déjà donné à 7 h 40, et le carnet l’a prévenu."
        points={['Repas, friandises, promenade et médicaments cochés en un geste', 'La ration restante du jour, friandises comprises', 'Invitation de la famille par WhatsApp']}
        src="/images/compte/ecran-carnet.webp"
        alt="Exemple de carnet partagé : qui a donné quel repas aujourd'hui, ration restante et soins à venir"
      />
      <EcranDetail
        titre="Plusieurs maîtres, plusieurs adresses"
        texte="Garde alternée, grands-parents, dog sitter pendant les vacances : chacun a son rôle et note au même carnet, invité par un lien WhatsApp ou e-mail, sans mot de passe."
        points={['Chez qui est le chien cette semaine', 'Des droits par personne, et un accès du dog sitter qui s’arrête seul', 'Les adresses restent entre maîtres']}
        src="/images/compte/ecran-famille.webp"
        alt="Exemple d'écran famille : planning de garde de la semaine et maîtres du chien"
        inverse
      />
      <Comparatif />
      <Etapes />
      <HomeDogChef />
      <section aria-labelledby="faq" className="max-w-[48rem]">
        <h2 id="faq" className="m-0 mb-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-black text-ink">Questions fréquentes sur le carnet du chien</h2>
        <FaqList>{FAQ.map((f) => <FaqItem key={f.q} question={f.q}><p className="m-0">{f.a}</p></FaqItem>)}</FaqList>
      </section>
      <CarnetCta />
    </div>
  )
}
