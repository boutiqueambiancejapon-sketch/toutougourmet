// @cdc V3 lot 4 — générateur de noms de chien (maquette public.html#noms) : liste écrite à la main, filtrée par sexe,
// style, origine de la race et lettre. Aucune lettre d'année codée en dur : le maître choisit la sienne.

import { EXTRA, EXTRA_STYLES } from './noms-extra'

export type Sexe = 'm' | 'f' | 'x'
export type Style = 'japonais' | 'gourmand' | 'mythologie' | 'court' | 'retro' | 'anglais' | 'porte-bonheur' | 'rigolo'
export interface Nom { nom: string; sexe: Sexe; style: Style; sens?: string }

export const STYLES: { id: Style; label: string }[] = [
  { id: 'japonais', label: 'Japonais' },
  { id: 'gourmand', label: 'Gourmand' },
  { id: 'mythologie', label: 'Mythologie' },
  { id: 'court', label: 'Court' },
  { id: 'retro', label: 'Rétro' },
  { id: 'anglais', label: 'Anglais' },
  ...EXTRA_STYLES,
]

/** Races proposées dans le filtre : on garde les noms du style de leur pays d'origine. */
export const RACES_NOMS: { id: string; label: string; style: Style }[] = [
  { id: 'shiba-inu', label: 'Shiba inu', style: 'japonais' },
  { id: 'akita-inu', label: 'Akita inu', style: 'japonais' },
  { id: 'labrador-retriever', label: 'Labrador', style: 'anglais' },
  { id: 'golden-retriever', label: 'Golden retriever', style: 'anglais' },
  { id: 'cavalier-king-charles', label: 'Cavalier King Charles', style: 'anglais' },
  { id: 'border-collie', label: 'Border collie', style: 'anglais' },
  { id: 'jack-russell-terrier', label: 'Jack Russell', style: 'anglais' },
  { id: 'bouledogue-francais', label: 'Bouledogue français', style: 'retro' },
  { id: 'epagneul-breton', label: 'Épagneul breton', style: 'retro' },
]

export const SEXES: { id: Sexe | 't'; label: string }[] = [
  { id: 't', label: 'Tous' },
  { id: 'm', label: 'Mâle' },
  { id: 'f', label: 'Femelle' },
]

export const LIBELLE_SEXE: Record<Sexe, string> = { m: 'mâle', f: 'femelle', x: 'mixte' }

const BASE: Partial<Record<Style, string>> = {
  japonais: 'Kumo m nuage;Yuki f neige;Hana f fleur;Sora x ciel;Kenji m;Miso x;Taro m;Nori x algue;Haru m printemps;Sakura f cerisier;Aiko f;Riku m terre;Yuzu f agrume;Mochi x;Kaito m mer;Akira m lumière;Hoshi x étoile;Kiku f chrysanthème;Ume f prune;Tora m tigre;Ryu m dragon;Natsu x été;Momo f pêche;Kaze x vent;Hiro m;Emi f sourire;Jiro m;Gin x argent;Wasabi x;Ichigo f fraise;Nami f vague;Tama x;Kin x or;Yoshi m;Daiki m;Oki m;Umi f mer',
  gourmand: 'Biscuit m;Praline f;Noisette f;Caramel m;Pistache x;Cookie x;Muffin m;Brioche f;Cannelle f;Moka x;Nougat m;Vanille f;Chouquette f;Crumble x;Bagel m;Truffe f;Réglisse f;Sésame x;Paprika f;Olive f;Kiwi x;Mangue f;Figue f;Gaufre f;Toffee x;Spéculoos m;Dragée f;Macaron m;Éclair m;Litchi x;Bonbon m;Quinoa x;Udon x;Zeste x;Hazel f noisette',
  mythologie: 'Zeus m;Héra f;Athéna f;Apollon m;Artémis f;Hermès m;Thor m;Odin m;Freya f;Loki m;Isis f;Osiris m;Anubis m;Atlas m;Hélios m soleil;Séléné f lune;Nyx f nuit;Gaïa f terre;Iris f arc-en-ciel;Éros m;Persée m;Achille m;Ulysse m;Pénélope f;Calypso f;Junon f;Vénus f;Mars m;Pluton m;Cérès f;Diane f;Bacchus m;Thémis f;Orion m;Pandore f;Ajax m;Hector m;Électre f;Kronos m',
  court: 'Lou x;Max m;Rio m;Ted m;Uno x;Zia f;Jo x;Kim x;Nox x;Oz m;Pip x;Sam m;Tom m;Ivy f;Lia f;Mia f;Bo m;Duc m;Eko m;Gus m;Jazz x;Lux x;Neo m;Pax x;Rox f;Sky x;Taz m;Vic m;Zoé f;Ugo m;Elf x;Qi x;Fox m;Hip x;Kay f;Wally m',
  retro: 'Médor m;Rex m;Félix m;Gaston m;Marcel m;Léon m;Lucien m;Raymond m;Fernand m;Gustave m;Albert m;Octave m;Firmin m;Ginette f;Huguette f;Josette f;Simone f;Paulette f;Odette f;Yvonne f;Lucette f;Germaine f;Colette f;Suzette f;Augustin m;Barnabé m;Edmond m;Nestor m;Ursule f;Victorine f;Zéphirin m;Isidore m;Jacotte f;Kléber m;Hortense f;Prosper m',
  anglais: 'Buddy m;Charlie x;Lucky x;Daisy f;Bailey x;Cooper m;Oscar m;Teddy m;Ruby f;Rosie f;Winston m;Archie m;Molly f;Poppy f;Bella f;Murphy m;Ziggy m;Harley x;Jack m;Lady f;Willow f;Queenie f;Quincy m;Yankee m;Echo x;Nelson m;Vicky f;Indy x;Ginger f;Kelly f;Xena f;Xander m;Flynn m;Penny f;Dexter m;Ellie f;Gatsby m',
}

const vus = new Set<string>()
const PAR_STYLE: Nom[][] = STYLES.map(({ id: style }) =>
  [BASE[style], EXTRA[style]].filter(Boolean).join(';').split(';').flatMap((l): Nom[] => {
    const [nom, sexe, ...sens] = l.split(' ')
    if (!nom || vus.has(nom)) return []
    vus.add(nom)
    return [{ nom, sexe: sexe as Sexe, style, ...(sens.length ? { sens: sens.join(' ') } : {}) }]
  }),
)

/** Styles entremêlés (un japonais, un gourmand, un mythologique…) pour que la liste de départ soit variée. */
export const NOMS: Nom[] = Array.from({ length: Math.max(...PAR_STYLE.map((l) => l.length)) }, (_, i) => PAR_STYLE.map((l) => l[i])).flat().filter((n): n is Nom => Boolean(n))

export const LETTRES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

/** Première lettre sans accent (« Éclair » compte pour E). */
export const initiale = (nom: string) => nom.normalize('NFD').charAt(0).toUpperCase()
