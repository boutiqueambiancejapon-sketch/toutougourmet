import type { Filtres } from '@/components/outils/noms/NomsFiltres'
import { anneeCourante, anneeDe, lettreDe } from './lettre-annee'
import { NOMS, initiale, type Nom } from './noms'

// @cdc V3 SEO noms — pages filles du générateur (exports Semrush du 19/12) : une page par intention,
// outil déjà filtré, texte rendu côté serveur, une FAQ. Années et lettres calculées au rendu.

export interface Section { h2: string; p: string[] }
export interface NomsPage {
  slug: string
  crumb: string
  metaTitle: string
  description: string
  h1: string
  lead: string
  depart: Partial<Filtres>
  sections: Section[]
  faq: { question: string; answer: string }[]
}

const ex = (f: (n: Nom) => boolean, k = 5) => NOMS.filter(f).slice(0, k).map((n) => n.nom).join(', ')

const LETTRES: Record<string, { son: string; idee: string }> = {
  A: {
    son: "Le A ouvre la bouche en grand : un nom comme Archie ou Aya porte loin au parc, même par vent contraire.",
    idee: "Les voyelles au début donnent des noms doux. Pour un chien qui doit revenir vite, préfère deux syllabes nettes, comme Atlas ou Ayo, aux noms longs comme Andromède.",
  },
  B: {
    son: "Le B est une consonne qui claque : Bob, Bolt ou Bijou s'entendent de loin et se crient sans effort.",
    idee: "C'est l'une des lettres les plus faciles. Tu trouves des noms courts (Bo, Bud), des noms rétro (Basile, Berthe), des prénoms anglais (Buddy, Bonnie) et des gourmandises (Biscuit, Brioche).",
  },
  C: {
    son: "Le C a deux sons : dur dans Cooper ou Cacao, doux dans Cerise ou Célestin. Le son dur ressort mieux au rappel.",
    idee: "Les éleveurs choisissent souvent les noms avant la naissance de la portée. Si tu attends un chiot pour l'an prochain, prépare ta liste dès maintenant.",
  },
}

function pageLettre(l: string): NomsPage {
  const annee = anneeDe(l, anneeCourante())
  const nb = NOMS.filter((n) => initiale(n.nom) === l).length
  const m = ex((n) => initiale(n.nom) === l && n.sexe === 'm')
  const f = ex((n) => initiale(n.nom) === l && n.sexe === 'f')
  return {
    slug: `lettre-${l.toLowerCase()}`,
    crumb: `Noms en ${l}`,
    metaTitle: `Nom de chien en ${l} : ${nb} idées mâle et femelle`,
    description: `${nb} noms de chien en ${l}, mâle ou femelle : courts, rétro, anglais, mythologie. La lettre ${l} est celle des chiots LOF nés en ${annee}. Gratuit, sans compte.`,
    h1: `Nom de chien en ${l} : ${nb} idées pour mâle et femelle`,
    lead: `En France, les chiots inscrits au LOF et nés en ${annee} reçoivent un nom qui commence par ${l}. La liste en garde ${nb} : choisis mâle ou femelle, puis un style.`,
    depart: { lof: true, lettre: l },
    sections: [
      {
        h2: `Pourquoi les chiots nés en ${annee} ont-ils un nom en ${l} ?`,
        p: [
          `La Société centrale canine attribue une lettre à chaque année. Tous les chiots de race inscrits au Livre des origines français (LOF) cette année-là portent un nom officiel qui commence par cette lettre. Pour ${annee}, c'est le ${l}.`,
          `Le cycle compte 20 lettres : K, Q, W, X, Y et Z sont sautées, faute de noms en nombre suffisant. La lettre ${l} reviendra donc en ${annee + 20}. Ce repère donne l'âge d'un chien de race d'un coup d'œil sur ses papiers.`,
        ],
      },
      {
        h2: `Comment choisir un nom en ${l} qui marche au rappel ?`,
        p: [
          LETTRES[l].son,
          "Une ou deux syllabes suffisent. Évite un nom qui ressemble à un ordre (« Assis », « Non », « Couché ») ou au prénom de quelqu'un de la maison. Fais le test : crie-le trois fois dans le jardin. Si tu te sens ridicule, change.",
          LETTRES[l].idee,
        ],
      },
      {
        h2: `Quels noms en ${l} pour un mâle ou une femelle ?`,
        p: [
          `Côté mâles, la liste propose par exemple ${m}. Côté femelles : ${f}. Les noms marqués « mixte » vont aux deux.`,
          "Clique sur le cœur pour garder tes préférés sur ton téléphone, puis montre la courte liste à la famille. Le vote à table règle souvent la question en cinq minutes.",
        ],
      },
      {
        h2: "Nom au LOF et nom de tous les jours : comment ça marche ?",
        p: [
          `Le nom officiel du chiot est souvent suivi de l'affixe de l'élevage, par exemple « ${m.split(', ')[0] ?? l} du Val Fleuri ». C'est ce nom qui figure sur le pedigree.`,
          "À la maison, rien ne t'oblige à l'utiliser. Beaucoup de maîtres gardent le nom officiel pour les papiers et appellent leur chien autrement. Un chien croisé ou sans pedigree n'est pas concerné par la lettre.",
        ],
      },
    ],
    faq: [
      { question: `Quelle lettre pour un chien né en ${annee} ?`, answer: `Le ${l}, pour un chiot inscrit au LOF en France. La lettre suivante est ${lettreDe(annee + 1)} en ${annee + 1}.` },
      { question: `Mon chien sans pedigree doit-il avoir un nom en ${l} ?`, answer: 'Non. La lettre ne concerne que les chiots inscrits au LOF. Pour un chien croisé, tu choisis librement.' },
      { question: `Puis-je appeler mon chiot LOF autrement qu'avec un nom en ${l} ?`, answer: `Oui, au quotidien. Seul le nom inscrit sur le pedigree doit commencer par ${l}.` },
      { question: `Quand la lettre ${l} reviendra-t-elle ?`, answer: `En ${annee + 20}. Le cycle compte 20 lettres car K, Q, W, X, Y et Z sont sautées.` },
    ],
  }
}

function pageSexe(sexe: 'f' | 'm'): NomsPage {
  const f = sexe === 'f'
  const nb = NOMS.filter((n) => n.sexe === sexe || n.sexe === 'x').length
  const qui = f ? 'chienne' : 'chien mâle'
  const l = lettreDe(anneeCourante())
  return {
    slug: f ? 'femelle' : 'male',
    crumb: f ? 'Noms de chienne' : 'Noms de chien mâle',
    metaTitle: f ? `Nom de chien femelle : ${nb} idées originales` : `Nom de chien mâle : ${nb} idées originales`,
    description: `${nb} noms de ${qui} : originaux, rares, élégants, japonais, rétro ou rigolos, avec leur sens. Filtre par style et par lettre du LOF. Gratuit, sans compte.`,
    h1: f ? `Nom de chien femelle : ${nb} idées originales et rares` : `Nom de chien mâle : ${nb} idées originales et rares`,
    lead: `${nb} noms de ${qui}, des plus classiques aux plus rares. La liste est déjà filtrée : ajoute un style ou la lettre de ton chiot LOF pour la raccourcir.`,
    depart: { sexe },
    sections: [
      {
        h2: f ? 'Comment trouver un nom de chienne original ?' : 'Comment trouver un nom de chien mâle original ?',
        p: [
          f
            ? `Les noms en -a et en -ie (Lia, Rosie) restent très choisis. Pour sortir du lot, pioche dans la mythologie (${ex((n) => n.style === 'mythologie' && n.sexe === 'f', 3)}) ou dans le japonais (${ex((n) => n.style === 'japonais' && n.sexe === 'f', 3)}).`
            : `Max, Rex et Rocky reviennent dans tous les parcs. Pour sortir du lot, pioche dans la mythologie (${ex((n) => n.style === 'mythologie' && n.sexe === 'm', 3)}) ou dans les prénoms rétro (${ex((n) => n.style === 'retro' && n.sexe === 'm', 3)}).`,
          "Pense au caractère du chien plus qu'à son allure de chiot : un nom très mignon colle moins bien à un chien de 40 kg.",
        ],
      },
      {
        h2: f ? 'Quels noms de chienne élégants et rares ?' : 'Quels noms de chien mâle rares ?',
        p: [
          f
            ? `Les prénoms rétro donnent une allure chic et rare : ${ex((n) => n.style === 'retro' && n.sexe === 'f', 5)}. Ils plaisent aux maîtres de lévriers, de caniches et de cavaliers.`
            : `Les prénoms rétro sont devenus rares au parc : ${ex((n) => n.style === 'retro' && n.sexe === 'm', 5)}. Ils vont bien aux chiens calmes au regard sérieux.`,
          `Les noms gourmands et rigolos font sourire tout le quartier : ${ex((n) => (n.style === 'rigolo' || n.style === 'gourmand') && (n.sexe === sexe), 4)}.`,
        ],
      },
      {
        h2: `Mon chiot est LOF : faut-il un nom en ${l} ?`,
        p: [
          `Pour un chiot de race né cette année en France, le nom inscrit au LOF commence par ${l}. Coche « Chien LOF » dans l'outil et choisis la lettre : la liste ne garde que les bons noms.`,
          'Le nom de tous les jours reste libre. Un chien croisé ou sans pedigree n\'a aucune lettre imposée.',
        ],
      },
      {
        h2: 'Comment tester un nom avant de le garder ?',
        p: [
          "Appelle-le pendant deux jours, toujours avec une friandise ou une caresse. Un chiot qui tourne la tête au bout de quelques essais a adopté son nom.",
          "Évite les noms proches d'un ordre ou d'un prénom de la famille. Garde tes favoris avec le cœur, puis fais voter la maison.",
        ],
      },
    ],
    faq: [
      { question: f ? 'Quel est le nom de chienne le plus original ?' : 'Quel est le nom de chien mâle le plus original ?', answer: 'Celui que personne ne crie déjà au parc de ton quartier. Les noms mythologiques et japonais restent rares en France.' },
      { question: 'Un nom long pose-t-il problème ?', answer: "Le chien retient surtout la première syllabe. Un nom long finit souvent raccourci : choisis-le en pensant au diminutif." },
      { question: f ? 'Peut-on donner un nom mixte à une chienne ?' : 'Peut-on donner un nom mixte à un mâle ?', answer: 'Oui. Les noms marqués « mixte » dans la liste vont aux deux, comme Lou, Sky ou Miso.' },
      { question: 'Le nom change-t-il le caractère du chien ?', answer: "Non. Le ton de ta voix compte plus que le nom : un nom dit gaiement donne envie de revenir." },
    ],
  }
}

function pageStyle(): NomsPage {
  const nb = NOMS.filter((n) => ['japonais', 'mythologie', 'porte-bonheur', 'rigolo', 'anglais'].includes(n.style)).length
  return {
    slug: 'style',
    crumb: 'Noms stylés',
    metaTitle: 'Nom de chien stylé : japonais, mythologie, rigolo',
    description: `${nb} noms de chien stylés et originaux : japonais avec leur sens, dieux grecs et nordiques, porte-bonheur, rigolos ou anglais. Mâle ou femelle, gratuit.`,
    h1: 'Nom de chien stylé : japonais, mythologie, porte-bonheur',
    lead: `${nb} noms qui sortent de l'ordinaire, rangés par style. Choisis un style dans l'outil pour ne voir que lui, ou mélange la liste.`,
    depart: {},
    sections: [
      { h2: 'Quels noms japonais pour un chien ?', p: [`Les noms japonais sont courts et portent souvent une image : ${NOMS.filter((n) => n.style === 'japonais' && n.sens).slice(0, 4).map((n) => `${n.nom} (${n.sens})`).join(', ')}. Ils vont très bien aux shibas, akitas et spitz.`, 'Deux syllabes, des voyelles claires : ils passent aussi très bien au rappel.'] },
      { h2: 'Quels noms de chien tirés de la mythologie ?', p: [`Les dieux grecs, romains, égyptiens et nordiques donnent des noms forts : ${ex((n) => n.style === 'mythologie', 6)}. Atlas ou Thor vont aux grands gabarits, Iris ou Nyx aux chiennes fines.`] },
      { h2: 'Quel nom de chien porte bonheur ?', p: [`Certains noms veulent dire « chance » ou « joie » : ${NOMS.filter((n) => n.style === 'porte-bonheur' && n.sens).slice(0, 4).map((n) => `${n.nom} (${n.sens})`).join(', ')}. D'autres évoquent un symbole : ${ex((n) => n.style === 'porte-bonheur' && !n.sens, 4)}.`, "Ces noms plaisent pour un chien adopté après une période difficile, ou pour fêter une arrivée attendue."] },
      { h2: 'Quels noms de chien rigolos ?', p: [`Un nom drôle détend tout le monde au parc : ${ex((n) => n.style === 'rigolo', 6)}. Ils vont bien aux petits chiens pleins d'énergie.`, "Garde en tête que tu le crieras pendant quinze ans, parfois devant des inconnus."] },
      { h2: 'Comment rendre un nom stylé facile à appeler ?', p: ["Une ou deux syllabes, une consonne nette au début. Un nom de trois syllabes finit souvent raccourci : Pénélope devient vite Pepe.", "Évite les noms proches d'un ordre (« Non », « Assis ») ou d'un prénom de la maison."] },
    ],
    faq: [
      { question: 'Quel nom de chien est le plus stylé ?', answer: 'Un nom court, rare et lié à une image : un nom japonais avec son sens, ou un dieu peu connu comme Balder ou Séléné.' },
      { question: 'Un nom étranger est-il compris par le chien ?', answer: 'Le chien ne comprend pas le sens. Il retient un son : choisis un nom que toute la famille prononce de la même façon.' },
      { question: 'Peut-on donner un nom de dieu à un chien ?', answer: 'Oui, rien ne l\'interdit. Zeus, Thor et Athéna sont parmi les noms mythologiques les plus donnés.' },
      { question: 'Un nom rigolo est-il une bonne idée ?', answer: 'Oui, tant que tu peux le crier sans gêne au parc et chez le vétérinaire.' },
    ],
  }
}

export const NOMS_PAGES_SLUGS = ['lettre-a', 'lettre-b', 'lettre-c', 'femelle', 'male', 'style'] as const

export function nomsPage(slug: string): NomsPage | null {
  if (slug.startsWith('lettre-') && slug.length === 8) {
    const l = slug.slice(-1).toUpperCase()
    return LETTRES[l] ? pageLettre(l) : null
  }
  if (slug === 'femelle' || slug === 'male') return pageSexe(slug === 'femelle' ? 'f' : 'm')
  if (slug === 'style') return pageStyle()
  return null
}

