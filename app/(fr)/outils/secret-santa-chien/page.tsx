// @cdc V3 lot 5 — outil public « secret santa des chiens » (requête « secret santa chien ») : tirage sans
// compte avec un lien secret par maître, idées de cadeaux par budget, le compte pour les listes d'envies.
import type { Metadata } from 'next'
import Link from 'next/link'
import { ToolPage, type FaqEntry } from '@/components/outils/ToolPage'
import { QuickDraw } from '@/components/outils/santa/QuickDraw'
import { SantaIdeas } from '@/components/outils/santa/SantaIdeas'

const URL = 'https://www.toutou-gourmet.com/outils/secret-santa-chien'
const TITLE = 'Secret santa chien : tirage au sort et idées de cadeaux'
const DESC = 'Tire au sort le secret santa de tes copains à quatre pattes : 3 chiens au moins, un lien secret par maître sur WhatsApp, et des idées de cadeaux à 10, 20 ou 30 €.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website' },
}

const faq: FaqEntry[] = [
  { question: 'Combien de chiens faut-il pour un secret santa ?', answer: "Trois au moins. À deux, chacun saurait d'avance qui lui offre son cadeau ; à trois, le secret tient." },
  { question: 'Quel budget fixer pour un secret santa entre chiens ?', answer: "Entre 10 et 20 € dans la plupart des groupes. Un paquet de friandises coûte souvent moins de 10 €, un jouet à remplir solide autour de 15 €." },
  { question: 'Mon chien peut-il recevoir un cadeau fait maison ?', answer: 'Oui, des biscuits sans sucre, sans chocolat, sans raisin ni xylitol, et sans os cuit. Note les ingrédients sur le paquet pour le maître du chien qui le reçoit.' },
  { question: 'Le lien du tirage garde-t-il le secret ?', answer: "Chaque maître reçoit un lien à son nom et ne voit que le chien qu'il doit gâter. Le tirage sans compte n'est enregistré nulle part : garde les liens envoyés." },
  { question: 'Comment faire avec un chien allergique ?', answer: "Son maître l'écrit dans sa liste d'envies, et le cadeau part plutôt vers un jouet ou un accessoire qu'une friandise." },
]

export default function SecretSantaChienPage() {
  return (
    <ToolPage
      slug="secret-santa"
      path="/outils/secret-santa-chien"
      crumb="Secret santa des chiens"
      title="Secret santa des chiens : le tirage au sort entre copains"
      lead={<p>Un secret santa entre chiens se joue à 3 chiens au moins. Chaque chien tire au sort un copain du groupe et lui offre un cadeau dans le budget fixé, souvent 10 à 20 €. Entre les noms, tire au sort, puis envoie à chaque maître son lien secret.</p>}
      before={
        <section aria-labelledby="organiser" className="flex flex-col gap-3">
          <h2 id="organiser" className="m-0 font-display text-2xl font-black text-ink">
            Comment organiser un secret santa entre chiens ?
          </h2>
          <ol role="list" className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
            {[
              ['Réunir les chiens', 'Les copains du parc, de la pension ou du club. Trois chiens suffisent, vingt au plus.'],
              ['Tirer au sort', "Chaque maître reçoit son lien sur WhatsApp et touche la patte : le chien à gâter s'affiche, pour lui seul."],
              ['Remettre les cadeaux', 'Le jour de la balade de Noël. Le maître ouvre, le chien déchire le papier.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex flex-col gap-1 rounded-card bg-amber-bg p-4">
                <b className="grid size-8 place-items-center rounded-full bg-orange font-display text-ink">{i + 1}</b>
                <b className="text-ink">{t}</b>
                <span className="text-[15px] leading-relaxed text-ink-2">{d}</span>
              </li>
            ))}
          </ol>
          <p className="m-0 text-base leading-relaxed text-ink-2">
            Avec un <Link href="/compte/secret-santa" className="font-semibold text-orange-ink underline underline-offset-2">compte gratuit</Link>, le groupe garde en plus la liste d&apos;envies de chaque chien et qui a déjà tiré.
          </p>
        </section>
      }
      methodTitle="Quel cadeau offrir à un chien pour 10, 20 ou 30 € ?"
      method={<SantaIdeas />}
      faqTitle="Questions fréquentes sur le secret santa des chiens"
      faq={faq}
      app={{ name: 'Secret santa des chiens | Toutou Gourmet', description: 'Tirage au sort du secret santa entre chiens, avec un lien secret par maître et des idées de cadeaux par budget.' }}
      rail={{ titre: "Sa liste d'envies au chaud", texte: "Le compte garde la liste d'envies de ton chien, le groupe et le tirage. Gratuit." }}
    >
      <QuickDraw />
    </ToolPage>
  )
}
