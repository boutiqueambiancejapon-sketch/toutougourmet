// @cdc V3 lot 4 — calendrier des vaccins (maquette public.html#outil) : repères habituels du chiot, jamais un avis
// médical. Le protocole exact dépend du vaccin et du chien : chaque date se confirme avec le vétérinaire.

export interface Rdv { id: string; titre: string; detail: string; repere: string; date: Date | null }

const JOUR = 86_400_000
const plusJours = (d: Date, n: number) => new Date(d.getTime() + n * JOUR)
const plusAns = (d: Date, n: number) => new Date(Date.UTC(d.getUTCFullYear() + n, d.getUTCMonth(), d.getUTCDate()))

const ETAPES = [
  { id: 'v1', semaines: 8, repere: '8 semaines', titre: 'Premier vaccin CHPL', detail: 'Carré, hépatite, parvovirose, leptospirose' },
  { id: 'v2', semaines: 12, repere: '12 semaines', titre: 'Rappel CHPL', detail: 'Ton vétérinaire peut y ajouter la rage, possible dès 12 semaines' },
  { id: 'v3', semaines: 16, repere: '16 semaines', titre: 'Dernier rappel du chiot', detail: 'Souvent conseillé vers 16 semaines' },
]

/** Rendez-vous habituels depuis la date de naissance (UTC, minuit) ; sans date, seulement les repères. */
export function calendrier(naissance: Date | null, aujourdhui: Date): Rdv[] {
  const rdv: Rdv[] = ETAPES.map((e) => ({ id: e.id, titre: e.titre, detail: e.detail, repere: e.repere, date: naissance ? plusJours(naissance, e.semaines * 7) : null }))
  rdv.push({ id: 'an', titre: 'Rappel à un an', detail: 'Les vaccins du chiot, en une visite', repere: '1 an', date: naissance ? plusAns(naissance, 1) : null })
  let annuel: Date | null = null
  if (naissance) {
    let n = 2
    while (plusAns(naissance, n) < aujourdhui && n < 40) n++
    annuel = plusAns(naissance, n)
  }
  rdv.push({ id: 'annuel', titre: 'Rappel annuel', detail: 'Leptospirose chaque année, les autres vaccins selon le produit', repere: 'Chaque année', date: annuel })
  return rdv
}

export const MALADIES: { lettre: string; nom: string }[] = [
  { lettre: 'C', nom: 'Maladie de Carré' },
  { lettre: 'H', nom: 'Hépatite de Rubarth' },
  { lettre: 'P', nom: 'Parvovirose' },
  { lettre: 'L', nom: 'Leptospirose, rappel chaque année' },
  { lettre: 'R', nom: 'Rage, demandée pour voyager' },
  { lettre: 'Pi', nom: 'Toux du chenil, souvent exigée en pension' },
]
