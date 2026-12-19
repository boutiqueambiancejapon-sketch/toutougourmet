// @cdc V3 SEO noms — lettre de l'année du LOF : tableau calculé au rendu (jamais d'année en dur), générateur sur la lettre du jour.
import type { Metadata } from 'next'
import { ToolPage, type FaqEntry } from '@/components/outils/ToolPage'
import { NomsGenerateur } from '@/components/outils/noms/NomsGenerateur'
import { NomsLiens } from '@/components/outils/noms/NomsLiens'
import { CYCLE, anneeCourante, lettreDe, tableAnnees } from '@/lib/outils/lettre-annee'

export const revalidate = 86400

const PATH = '/outils/noms-de-chien/lettre-de-l-annee'
const URL = `https://www.toutou-gourmet.com${PATH}`

export function generateMetadata(): Metadata {
  const a = anneeCourante()
  const title = `Lettre ${lettreDe(a)} en ${a} : la lettre des noms de chien`
  const description = `En ${a}, les chiots LOF ont un nom en ${lettreDe(a)} ; en ${a + 1}, en ${lettreDe(a + 1)}. Tableau des lettres par année et idées de noms. Gratuit.`
  return { title: { absolute: title }, description, alternates: { canonical: URL }, openGraph: { title, description, url: URL, type: 'website' } }
}

export default function LettreAnneePage() {
  const a = anneeCourante()
  const l = lettreDe(a)
  const faq: FaqEntry[] = [
    { question: `Quelle est la lettre des chiens nés en ${a} ?`, answer: `Le ${l}, pour un chiot inscrit au LOF en France.` },
    { question: `Quelle lettre pour un chiot né en ${a + 1} ?`, answer: `Le ${lettreDe(a + 1)}. Les éleveurs préparent souvent les noms avant la naissance de la portée.` },
    { question: 'Pourquoi certaines lettres sont-elles sautées ?', answer: 'K, Q, W, X, Y et Z donnent trop peu de noms en français. Le cycle compte donc 20 lettres.' },
    { question: 'La lettre concerne-t-elle les chiens sans pedigree ?', answer: 'Non. Elle ne s\'impose qu\'au nom inscrit au LOF. Un chien croisé porte le nom que tu veux.' },
  ]
  return (
    <ToolPage
      slug="noms"
      path={PATH}
      crumb="Lettre de l'année"
      title={`Lettre de l'année : ${l} pour les chiots nés en ${a}`}
      lead={<p>{`En France, un chiot inscrit au LOF en ${a} porte un nom qui commence par ${l}. En ${a + 1}, ce sera ${lettreDe(a + 1)}. Le tableau donne la lettre de chaque année, la liste propose des noms en ${l}.`}</p>}
      before={
        <section aria-labelledby="tableau" className="flex flex-col gap-3">
          <h2 id="tableau" className="m-0 font-display text-2xl font-black text-ink">Quelle lettre pour quelle année ?</h2>
          <ul role="list" className="m-0 grid list-none grid-cols-3 gap-2 p-0 sm:grid-cols-4 md:grid-cols-5">
            {tableAnnees(a).map((x) => (
              <li key={x.annee} className={`flex items-center justify-between rounded-box border px-3 py-2.5 ${x.annee === a ? 'border-ink bg-ink text-paper' : 'border-line bg-paper text-ink'}`}>
                <span className="text-sm">{x.annee}</span>
                <b className="font-display text-xl font-black">{x.lettre}</b>
              </li>
            ))}
          </ul>
        </section>
      }
      methodTitle="Pourquoi une lettre par année ?"
      method={
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-card border border-line bg-paper p-4">
            <p>La Société centrale canine attribue une lettre à chaque année. Tous les chiots de race inscrits au Livre des origines français cette année-là reçoivent un nom officiel qui commence par elle.</p>
            <p>Le repère sert surtout aux éleveurs et aux juges : la lettre donne l&apos;âge d&apos;un chien d&apos;un coup d&apos;œil sur ses papiers.</p>
          </div>
          <div className="flex flex-col gap-2 rounded-card border border-line bg-paper p-4">
            <p>{`Le cycle compte 20 lettres (${CYCLE.split('').join(', ')}). K, Q, W, X, Y et Z sont sautées. Une lettre revient donc tous les 20 ans : le ${l} de ${a} reviendra en ${a + 20}.`}</p>
            <p>Le nom de tous les jours reste libre. Beaucoup de maîtres gardent le nom officiel pour les papiers et en choisissent un plus court pour la maison.</p>
          </div>
        </div>
      }
      after={<NomsLiens actuel={PATH} />}
      faqTitle="Questions fréquentes sur la lettre de l'année"
      faq={faq}
      app={{ name: "Lettre de l'année du chien | Toutou Gourmet", description: "Lettre du LOF par année et idées de noms de chien." }}
      rail={{ titre: 'Tu as choisi ?', texte: 'Donne-lui son profil : sa ration au gramme, ses pesées et ses aliments notés au même endroit.' }}
    >
      <NomsGenerateur depart={{ lof: true, lettre: l }} />
    </ToolPage>
  )
}
