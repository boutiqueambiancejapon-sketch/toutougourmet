// @cdc V3 lot 4 — outil public « calendrier des vaccins » (maquette public.html#outil) : repères habituels, à confirmer
// avec le vétérinaire ; aucun conseil médical au-delà du calendrier courant. Une seule FAQ.
import type { Metadata } from 'next'
import { ToolPage, type FaqEntry } from '@/components/outils/ToolPage'
import { VaccinsCalendrier } from '@/components/outils/vaccins/VaccinsCalendrier'
import { MALADIES } from '@/lib/outils/vaccins'

const URL = 'https://www.toutou-gourmet.com/outils/calendrier-vaccins-chien'

export const metadata: Metadata = {
  title: { absolute: 'Calendrier vaccin chien : les dates à prévoir pour ton chiot' },
  description: 'Entre la date de naissance de ton chiot : premier vaccin vers 8 semaines, rappels à 12 et 16 semaines, puis à un an. Dates à confirmer avec ton vétérinaire.',
  alternates: { canonical: URL },
  openGraph: { title: 'Calendrier vaccin chien : les dates à prévoir pour ton chiot', url: URL, type: 'website' },
}

const faq: FaqEntry[] = [
  { question: 'Un chiot peut-il sortir avant ses vaccins ?', answer: "Ton vétérinaire te dira quand. Beaucoup conseillent des sorties dans des lieux peu fréquentés par les chiens jusqu'à la fin des rappels." },
  { question: "Que faire si j'ai raté un rappel ?", answer: 'Appelle ton vétérinaire. Selon le retard, il fait un rappel simple ou reprend le protocole.' },
  { question: 'Le vaccin contre la rage est-il obligatoire ?', answer: "Pour passer une frontière dans l'Union européenne, oui, avec la puce et le passeport. Ton vétérinaire te dira s'il en faut un dans ton cas." },
  { question: 'Un chien âgé doit-il encore être vacciné ?', answer: 'En général oui, à un rythme que le vétérinaire décide après un examen.' },
]

export default function CalendrierVaccinsPage() {
  return (
    <ToolPage
      slug="vaccins"
      path="/outils/calendrier-vaccins-chien"
      crumb="Calendrier des vaccins"
      title="Calendrier des vaccins du chien : les dates à prévoir"
      lead={<p>Un chiot reçoit en général ses premiers vaccins vers 8 semaines, puis des rappels toutes les 3 à 4 semaines jusqu&apos;à 16 semaines. Ensuite, un rappel à un an, puis selon le vaccin. Entre sa date de naissance pour voir ses dates.</p>}
      methodTitle="Contre quelles maladies vacciner son chien ?"
      method={
        <>
          <p>Les lettres notées sur le carnet de santé :</p>
          <ul role="list" className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {MALADIES.map((m) => (
              <li key={m.lettre} className="flex items-center gap-3 rounded-box border border-line bg-paper p-3">
                <b className="grid size-10 shrink-0 place-items-center rounded-full bg-cream-2 font-display text-lg font-black text-ink">{m.lettre}</b>
                <span className="text-[15px] text-ink">{m.nom}</span>
              </li>
            ))}
          </ul>
          <p>Le vétérinaire choisit les vaccins selon le mode de vie du chien : pension, voyage, chasse ou ville.</p>
        </>
      }
      faqTitle="Questions fréquentes sur les vaccins du chien"
      faq={faq}
      app={{ name: 'Calendrier des vaccins du chien | Toutou Gourmet', description: 'Dates habituelles des vaccins du chiot selon sa date de naissance, à confirmer avec le vétérinaire.' }}
      rail={{ titre: 'Toutes ses dates au même endroit', texte: 'Son profil garde sa ration, ses pesées et ses aliments notés. Les rappels de vaccins arrivent bientôt.' }}
    >
      <VaccinsCalendrier />
    </ToolPage>
  )
}
