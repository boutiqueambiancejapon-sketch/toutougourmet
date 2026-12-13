// @cdc boutique — critères lus dans le titre et les caractéristiques Amazon d'un accessoire (aucun test, aucune note) :
// contenance, fermeture, roulettes, programmation, matière, lavage. Fonctions pures.

const nombre = (s: string) => Number(s.replace(',', '.'))

export function contenance(texte: string): { litres: number | null; kilos: number | null } {
  const l = /(\d+(?:[.,]\d+)?)\s*(?:l|litres?)\b/i.exec(texte)
  const k = /(\d+(?:[.,]\d+)?)\s*kg\b/i.exec(texte)
  return { litres: l ? nombre(l[1]) : null, kilos: k ? nombre(k[1]) : null }
}

const BADGES: [RegExp, string][] = [
  [/herm[ée]tique|[ée]tanche|joint/i, 'Hermétique'],
  [/roulette/i, 'À roulettes'],
  [/programm|minuterie|wi-?fi|application|app\b/i, 'Programmable'],
  [/sans bpa|bpa free/i, 'Sans BPA'],
  [/inox|acier inoxydable/i, 'Inox'],
  [/silicone/i, 'Silicone'],
  [/lave-vaisselle|lavable en machine/i, 'Va au lave-vaisselle'],
  [/aimant|magn[ée]tique/i, 'Fermeture aimantée'],
  [/antid[ée]rapant/i, 'Antidérapant'],
  [/ceinture|clip|mousqueton/i, 'Attache ceinture'],
]

export function badges(titre: string, caracteristiques: string[]): string[] {
  const t = `${titre} ${caracteristiques.join(' ')}`
  return BADGES.filter(([re]) => re.test(t)).map(([, b]) => b).slice(0, 4)
}

/** Titre Amazon raccourci : sans la marque en tête, coupé au premier séparateur, 70 signes au plus. */
export function titreCourt(titre: string, marque: string | null): string {
  let t = titre.replace(/[®™]/g, '')
  if (marque) t = t.replace(new RegExp(`^${marque.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[,:\\-–]?\\s*`, 'i'), '')
  t = t.split(/\s[|–-]\s|\s\|\s?/)[0].split(/,\s(?=[A-ZÉ])/).slice(0, 2).join(', ')
  return t.length > 70 ? `${t.slice(0, 68).replace(/\s\S*$/, '')}…` : t
}
