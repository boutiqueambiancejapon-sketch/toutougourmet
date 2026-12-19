// @cdc V3 lot 4 — outil public « noms de chien » (maquette public.html#noms) : marche sans compte, une seule FAQ.
import type { Metadata } from 'next'
import { ToolPage, type FaqEntry } from '@/components/outils/ToolPage'
import { NomsGenerateur } from '@/components/outils/noms/NomsGenerateur'
import { NOMS } from '@/lib/outils/noms'
import { NomsLiens } from '@/components/outils/noms/NomsLiens'

const URL = 'https://www.toutou-gourmet.com/outils/noms-de-chien'

export const metadata: Metadata = {
  title: { absolute: 'Nom de chien : idées par style, race et lettre du LOF' },
  description: 'Idées de noms de chien mâle ou femelle : japonais, gourmand, mythologie, court ou rétro, par race et par lettre pour un chiot LOF. Gratuit, sans compte.',
  alternates: { canonical: URL },
  openGraph: { title: 'Nom de chien : idées par style, race et lettre du LOF', url: URL, type: 'website' },
}

const faq: FaqEntry[] = [
  { question: 'Faut-il un nom court pour un chien ?', answer: "Une ou deux syllabes passent mieux au rappel. Évite un nom proche d'un ordre comme « Assis » ou « Non »." },
  { question: "Peut-on changer le nom d'un chien adopté ?", answer: 'Oui. Associe le nouveau nom à une friandise pendant quelques jours : il le retient vite.' },
  { question: "Le nom d'usage doit-il suivre la lettre de l'année ?", answer: "Non. Seul le nom inscrit au LOF suit la lettre. Tu peux l'appeler autrement à la maison." },
  { question: "Où trouver la lettre de l'année de mon chiot ?", answer: "Sur son certificat de naissance, ou auprès de l'éleveur. Le site de la Société centrale canine la donne aussi." },
]

export default function NomsDeChienPage() {
  return (
    <ToolPage
      slug="noms"
      path="/outils/noms-de-chien"
      crumb="Noms de chien"
      title="Nom de chien : idées par style, race et lettre"
      lead={<p>{`Choisis mâle ou femelle, puis un style parmi ${NOMS.length} noms. Si ton chiot a un pedigree, choisis sa lettre : la liste ne garde que les noms qui commencent par elle.`}</p>}
      methodTitle="Comment marche la lettre de l'année ?"
      method={
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-card border border-line bg-paper p-4">
            <p>En France, la Société centrale canine donne une lettre à chaque année. Le nom inscrit au LOF d&apos;un chiot né cette année-là commence par cette lettre.</p>
            <p>Le nom de tous les jours peut être différent. Beaucoup de maîtres gardent le nom officiel pour les papiers et en choisissent un plus court pour le parc.</p>
          </div>
          <div className="flex flex-col gap-2 rounded-card border border-line bg-paper p-4">
            <p><strong>Exemple pour un chiot de pedigree</strong></p>
            <div className="grid grid-cols-2 gap-2">
              <p className="rounded-box bg-cream-2 p-2.5"><span className="block text-[13px] text-ink-3">Nom au LOF</span><strong>Vaillant du Mont Fuji</strong></p>
              <p className="rounded-box bg-cream-2 p-2.5"><span className="block text-[13px] text-ink-3">Nom d&apos;usage</span><strong>Kumo</strong></p>
            </div>
            <p className="text-sm">Un chien sans pedigree n&apos;est pas concerné : tu choisis librement.</p>
          </div>
        </div>
      }
      after={<NomsLiens actuel="/outils/noms-de-chien" />}
      faqTitle="Questions fréquentes sur le nom du chien"
      faq={faq}
      app={{ name: 'Générateur de noms de chien | Toutou Gourmet', description: 'Idées de noms de chien par sexe, style, race et lettre du LOF.' }}
      rail={{ titre: 'Tu as choisi ?', texte: 'Donne-lui son profil : sa ration au gramme, ses pesées et ses aliments notés au même endroit.' }}
    >
      <NomsGenerateur />
    </ToolPage>
  )
}
