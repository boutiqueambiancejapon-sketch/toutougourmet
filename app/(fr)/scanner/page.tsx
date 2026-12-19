// @cdc lot 6 — page publique du scanner, la seule avec le bouton de scan et la seule indexée.
// V3 (maquette scanner-boutique.html#scanner, validée le 19/12/2026) : colonne principale (H1, réponse, boîte de scan,
// cascade, exemples réels, tranches de note, une FAQ, méthode repliée) et colonne de droite fixe sur ordinateur
// (profil du chien, derniers scans, Dog Chef). Tout le texte reste dans le HTML servi. Revalidée toutes les 60 s.
import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav'
import { OtherTools } from '@/components/outils/OtherTools'
import { RailStack } from '@/components/rail/PageRail'
import { CarbsSection } from '@/components/scanner/CarbsSection'
import { CompositionGuide } from '@/components/scanner/CompositionGuide'
import { EXAMPLE_TITLE, ExampleFicheBody } from '@/components/scanner/ExampleFiche'
import { HowItWorks } from '@/components/scanner/HowItWorks'
import { ReadScore } from '@/components/scanner/ReadScore'
import { ScannerJsonLd } from '@/components/scanner/ScannerJsonLd'
import { ScannerGuides } from '@/components/scanner/ScannerGuides'
import { ScannerMethod } from '@/components/scanner/ScannerMethod'
import { BaremeSections } from '@/components/scanner/ScannerMethodBaremes'
import { ScannerTool } from '@/components/scanner/ScannerTool'
import { ScanCascade } from '@/components/scanner/ScanCascade'
import { MethodBlock, MethodPart } from '@/components/scanner/page/MethodBlock'
import { RailScans } from '@/components/scanner/page/RailScans'
import { ScanExamples } from '@/components/scanner/page/ScanExamples'
import { ScannerFaqBox } from '@/components/scanner/page/ScannerFaqBox'
import { ScoreBands } from '@/components/scanner/page/ScoreBands'
import { RankingLinks } from '@/components/scanner/rankings/RankingLinks'
import { scannerFaq } from '@/components/scanner/scanner-faq'
import { FREE_MONTHLY_SCANS } from '@/lib/scanner/config'
import { ratedFoodCount } from '@/lib/server/scanner-stats'
import { notesPartenaires } from '@/lib/server/scanner-catalog'

export const revalidate = 60

// Mots clés (recherche du 2026-11-03) : scanner / application croquettes chien, analyse et note
// de composition, pâtée et friandises. « Yuka » est visé par /scanner/alternative-yuka-animaux.
const TITLE = 'Scanner de croquettes, pâtées et friandises pour chien'
const DESCRIPTION =
  'Scanne le code-barres de tes croquettes, pâtées ou friandises pour chien : analyse de la composition et note sur 100 gratuite, selon un barème publié.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.toutou-gourmet.com/scanner' },
  openGraph: {
    title: 'Croquettes, pâtées et friandises : la note sur 100 en une photo',
    description: DESCRIPTION,
    url: 'https://www.toutou-gourmet.com/scanner',
    type: 'website',
    images: [{ url: 'https://www.toutou-gourmet.com/scanner/exemple-story.png', width: 1080, height: 1920 }],
  },
}

/** Les questions de la maquette d'abord (compte, application, pâtées, friandises, marques), le reste ensuite. */
const FIRST = ['Faut-il un compte', 'Faut-il installer', 'Le scanner note-t-il aussi les pâtées', 'Le scanner note-t-il les friandises', 'Les marques paient-elles']

export default async function ScannerPage() {
  const raw = scannerFaq(FREE_MONTHLY_SCANS)
  const faq = [...FIRST.flatMap((s) => raw.filter((q) => q.question.startsWith(s))), ...raw.filter((q) => !FIRST.some((s) => q.question.startsWith(s)))]
  const count = await ratedFoodCount()
  const dogChefNote = (await notesPartenaires())['dog-chef']
  const rankingQuestion = raw.find((q) => q.question.startsWith('Où voir'))?.question
  return (
    <>
      <ScannerJsonLd faq={faq} description={DESCRIPTION} />
      <div className="v2 mx-auto grid max-w-page grid-cols-1 items-start gap-9 px-4 pt-4 pb-16 md:px-6 md:pt-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-9">
          <div className="flex flex-col gap-[18px]">
            <header className="flex flex-col gap-2.5">
              <BreadcrumbNav items={[{ label: 'Accueil', href: '/' }, { label: 'Outils', href: '/outils' }, { label: 'Scanner de croquettes' }]} />
              <h1 className="m-0 font-display text-[clamp(1.7rem,3.4vw,2.25rem)] font-black leading-[1.1] tracking-tight text-ink">
                Scanner de croquettes, pâtées et friandises pour chien : note sur 100
              </h1>
              <p className="m-0 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
                Scanne le code-barres du paquet : tu as sa <b className="text-ink">note sur 100</b>, le détail de sa composition et son prix au
                kilo quand Maxi Zoo ou Amazon le vend. Croquettes, pâtées et friandises. Sans compte, sans application à installer.
              </p>
            </header>
            <ScannerTool monthlyLimit={FREE_MONTHLY_SCANS} ratedCount={count} dogChefNote={dogChefNote} />
          </div>

          <ScanCascade count={count} />
          <ScanExamples />
          <ScoreBands />

          <div className="flex flex-col gap-3">
            <ScannerFaqBox faq={faq} extras={rankingQuestion ? { [rankingQuestion]: <RankingLinks /> } : {}} />
            <MethodBlock>
              <MethodPart id="comment" title="Comment analyser les croquettes, la pâtée ou les friandises de ton chien ?"><HowItWorks /></MethodPart>
              <MethodPart id="exemple" title={EXAMPLE_TITLE}><ExampleFicheBody /></MethodPart>
              <MethodPart id="lire-note" title="Les quatre tranches de note en détail"><ReadScore /></MethodPart>
              <MethodPart id="methode" title="Comment est calculée la note des croquettes et pâtées ?"><ScannerMethod /></MethodPart>
              <MethodPart id="methode-friandises" title="Comment est calculée la note des friandises ?"><BaremeSections ids={['friandise']} /></MethodPart>
              <MethodPart id="methode-complements" title="Comment sont notés les compléments et les huiles ?"><BaremeSections ids={['complement', 'huile']} /></MethodPart>
              <MethodPart id="glucides" title="Comment calculer le taux de glucides des croquettes ?"><CarbsSection /></MethodPart>
              <MethodPart id="bonne-composition" title="Qu’est-ce qu’une bonne composition de croquettes pour chien ?"><CompositionGuide /></MethodPart>
              <MethodPart id="patee-friandise" title="Comment juger la composition d’une pâtée ou d’une friandise ?"><ScannerGuides /></MethodPart>
            </MethodBlock>
            <p className="m-0 text-sm leading-relaxed text-ink-2">
              {'Yuka ne note pas les aliments pour animaux : '}
              <Link href="/scanner/alternative-yuka-animaux" className="font-semibold text-orange-ink underline underline-offset-2">
                notre scanner comparé à Yuka pour les croquettes
              </Link>
              {'. Les fiches marque du site suivent une autre grille, sur 6 critères, décrite dans notre '}
              <Link href="/a-propos#methodologie" className="font-semibold text-orange-ink underline underline-offset-2">
                méthodologie d&apos;évaluation des marques
              </Link>
              .
            </p>
          </div>

          <OtherTools current="scanner" />
        </div>

        <aside aria-label="Pour ton chien" className="flex flex-col gap-3 lg:sticky lg:top-24">
          <RailStack
            options={{ scanner: false, prix: false, dogChef: true, poids: true, bouton: 'Créer son profil', titre: 'Crée le profil de ton chien', texte: 'Tes scans sont gardés dans son profil, avec sa ration au gramme et ses pesées.' }}
            top={<RailScans />}
          />
        </aside>
      </div>
    </>
  )
}
