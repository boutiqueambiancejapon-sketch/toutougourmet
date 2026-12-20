import Link from 'next/link'
import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { WithRail } from '@/components/rail/PageRail'
import { RailProfil } from '@/components/rail/RailProfil'
import { RankingJsonLd } from '@/components/scanner/RankingJsonLd'
import { navSegments, shownRecipes } from '@/components/scanner/rankings/RankingBody'
import { RANKING_CONTENT } from '@/data/ranking-content'
import { MODEL_REVIEWS } from '@/data/model-reviews'
import { capByBrand, displayBrand, displayName, type RankSegment } from '@/lib/scanner/rankings'
import { segmentRecipes, type RankedRecipe } from '@/lib/server/rankings'
import { addYear, currentYear } from '@/lib/title-year'
import { titleTypo } from '@/lib/title-typo'
import { casParProfil, nomRecette, seuilBudget, toLigne } from './classement-data'
import { ClassementCas, ClassementDogChef } from './ClassementCas'
import { ClassementListe } from './ClassementListe'
import { ClassementTexte } from './ClassementTexte'
import { ClassementTop3 } from './ClassementTop3'
import { FilleCroquettes, SelonTonChien } from '@/components/cluster/ClusterCroquettes'
import { profilParPage } from '@/lib/cluster-croquettes'

// @cdc V3 classement — gabarit des pages /meilleures-… (maquette toutou-v3/classement.html validée le 19/12/2026) :
// deux colonnes, top 3, tableau filtrable, choix par profil, Dog Chef discret, texte coupé, une seule FAQ.
// Notes et ordre inchangés : ils viennent du barème (segmentRecipes), jamais de la page.

const SHOWN = 20
const H2 = 'm-0 font-display text-[clamp(22px,2.6vw,28px)] font-bold leading-tight text-ink'
const RAIL = { titre: 'Ton chien ?', texte: 'Crée son profil : les recettes du classement qui lui vont, sa ration au gramme et le prix de son sac.', bouton: 'Créer son profil' }

const dateMaj = (list: RankedRecipe[]) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(Math.max(...list.map((r) => r.updatedAt.getTime()))))

function chapo(segment: RankSegment, shown: RankedRecipe[]): string {
  const [a, b, c] = shown
  const val = (r: RankedRecipe) => (segment.byFat ? `${String(r.fat).replace('.', ',')} % de matières grasses` : `${r.score}/100`)
  const suite = [b, c].filter(Boolean).map(nomRecette).join(' et ')
  const tete = `${nomRecette(a)} arrive en tête avec ${val(a)}${suite ? `, devant ${suite}` : ''}.`
  return segment.byFat
    ? `${tete} Ce classement compare le gras affiché, pas l'efficacité sur le poids : la ration se décide avec ton vétérinaire.`
    : `${tete} La note ne regarde que l'étiquette : viande nommée, protéines, glucides et additifs. Un chien malade passe d'abord par son vétérinaire.`
}

function fil(segment: RankSegment) {
  const parent = segment.slug.startsWith('friandises-') ? [{ label: 'Friandises', href: '/meilleures-friandises' }] : segment.slug.startsWith('patees-') ? [{ label: 'Pâtées', href: '/chien/alimentation-quotidienne/meilleures-patees-chien' }] : []
  return [{ label: 'Accueil', href: '/' }, { label: 'Scanner', href: '/scanner' }, ...parent, { label: segment.label === 'Toutes' ? 'Classement des croquettes' : segment.label }]
}

export async function ClassementPage({ segment }: { segment: RankSegment }) {
  const list = await segmentRecipes(segment)
  const shown = shownRecipes(list, SHOWN)
  const lignes = shown.map((r, i) => toLigne(r, i + 1))
  const content = RANKING_CONTENT[segment.slug]
  const croquettes = !segment.slug.startsWith('friandises') && !segment.slug.startsWith('patees')
  const autres = navSegments(segment).filter(({ s }) => s.slug !== segment.slug)
  const mobileProfil = <div className="lg:hidden"><RailProfil {...RAIL} /></div>
  return (
    <div className="v2 mx-auto max-w-[1240px] px-4 pt-4 pb-14 md:px-8 md:pt-6">
      <RankingJsonLd name={segment.h1} path={segment.path} items={shown.map((r) => ({ href: MODEL_REVIEWS[r.key], brand: displayBrand(r.brand), product: displayName(r.name) }))} start={1} total={shown.length} />
      <BreadcrumbNav items={fil(segment)} />
      <WithRail options={{ ...RAIL, dogChef: false }} className="mt-3">
        <div className="flex flex-col gap-9">
          <header className="flex flex-col gap-3">
            <h1 className="m-0 font-display text-[clamp(28px,4vw,40px)] font-black leading-[1.08] tracking-tight text-ink">{titleTypo(addYear(segment.h1, currentYear(), Infinity))}</h1>
            {shown.length ? <p className="m-0 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">{chapo(segment, shown)}</p> : <p className="m-0 text-ink-2">Ce classement se remplit au fil des étiquettes lues.</p>}
            {shown.length ? (
              <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0 text-[13px] text-ink-3">
                {[`Mis à jour le ${dateMaj(list)}`, `${list.length} recettes lues`, 'Liens partenaires signalés'].map((t) => <li key={t} className="whitespace-nowrap rounded-pill border border-line bg-cream-2 px-2.5 py-1">{t}</li>)}
              </ul>
            ) : null}
            {profilParPage(segment.path) ? <FilleCroquettes profil={profilParPage(segment.path)!} /> : null}
          </header>
          <ClassementTop3 lignes={lignes} />
          {mobileProfil}
          <section aria-labelledby="t-cl" className="flex flex-col">
            <h2 id="t-cl" className={H2}>{titleTypo(segment.listTitle)}</h2>
            <ClassementListe lignes={lignes} seuil={seuilBudget(lignes)} />
            {autres.length ? (
              <p className="mt-2 mb-0 text-[13px] text-ink-3">
                {'Autres classements : '}
                {autres.map(({ s, label }, i) => (
                  <span key={s.slug}>{i ? ', ' : ''}<Link href={s.path} className="!text-orange-ink">{label.toLowerCase()}</Link></span>
                ))}.
              </p>
            ) : null}
            <p className="mt-2 mb-0 text-xs leading-relaxed text-ink-3">{"Liens partenaires : on touche une commission si tu commandes, sans surcoût pour toi. Prix Amazon relevés dans l'heure, ils peuvent avoir changé ; en tant que Partenaire Amazon, on réalise un bénéfice sur les achats remplissant les conditions requises. Le rang ne dépend que de l'étiquette."}</p>
          </section>
          {segment.slug === 'tous' ? <SelonTonChien /> : null}
          {croquettes ? <ClassementDogChef shown={shown} /> : null}
          {segment.slug === 'tous' ? <ClassementCas cas={casParProfil(capByBrand(list, 3), shown)} /> : null}
          <ClassementTexte content={content} criteres={croquettes} />
        </div>
      </WithRail>
    </div>
  )
}
