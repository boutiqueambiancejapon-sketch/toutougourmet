import { FREE_MONTHLY_SCANS } from '@/lib/scanner/config'
import { QUESTIONS_PAR_JOUR } from '@/lib/server/assistant'
import { computeRation } from '@/lib/calculators'
import { profilHref } from '@/components/rail/rail-links'

// Exemple de la tuile ration : la vraie formule de l'outil, shiba de 9,8 kg stérilisé à activité normale.
const KUMO = computeRation({ animal: 'chien', weightKg: 9.8, ageGroup: 'adulte', activityLevel: 'normal', sterilized: true })

// @cdc V3 — contenu de la page publique /carnet-de-sante-chien (maquette compte-gratuit.html, validée le 19/12/2026).
// `bientot` : fonction pas encore ouverte dans le compte. On l'annonce comme telle, jamais comme disponible ;
// retirer le drapeau le jour où elle ouvre. Tout le lot 3 est ouvert depuis le 19/12/2026.

export interface Fonction {
  titre: string
  texte: string
  exemple: [string, string]
  lien?: { href: string; label: string }
  fond: string
  bientot?: boolean
}

export const FONCTIONS: Fonction[] = [
  { titre: 'Sa ration au gramme', texte: 'Calculée pour son poids, son âge, son activité et ses croquettes.', exemple: ['Kumo, 9,8 kg', `${KUMO.gKibble} g / jour`], lien: { href: '/outils/ration', label: 'Calcul de la ration' }, fond: 'bg-amber-bg' },
  { titre: 'Son poids suivi', texte: 'Chaque pesée rejoint sa courbe, à côté de la fourchette de sa race. Sa ration suit.', exemple: ['Dernière pesée', '9,8 kg'], lien: { href: '/outils/poids', label: 'Son poids idéal' }, fond: 'bg-green-bg' },
  { titre: 'Sa gamelle notée', texte: 'Chaque paquet scanné rejoint son profil, avec sa note sur 100 et le prix au kilo.', exemple: ['Son paquet', 'note sur 100'], lien: { href: '/scanner', label: 'Le scanner' }, fond: 'bg-blue-bg' },
  { titre: 'Sa fiche de garde', texte: 'Repas, habitudes et numéros utiles sur une page à envoyer à la personne qui le garde.', exemple: ['Sarah garde Kumo', '26/12'], lien: { href: '/outils/fiche-de-garde', label: 'Fiche de garde' }, fond: 'bg-rose-bg' },
  { titre: 'Rappels vaccins et soins', texte: 'Vaccin, vermifuge, pipette : tu notes la date, un e-mail part la veille.', exemple: ['Pipette', 'mardi'], lien: { href: profilHref('page-carnet'), label: 'Noter ses rappels' }, fond: 'bg-green-bg' },
  { titre: 'Carnet partagé', texte: 'Qui a donné le repas, qui a donné des friandises : il ne mange jamais deux fois.', exemple: ['Repas du soir', 'à faire'], lien: { href: profilHref('page-carnet'), label: 'Ouvrir son carnet' }, fond: 'bg-amber-bg' },
]

export const COMPARATIF: { action: string; sans: string; avec: string }[] = [
  { action: 'Calculer une ration, scanner un code-barres', sans: 'oui', avec: 'oui' },
  { action: 'Retrouver ses scans et sa ration plus tard', sans: 'non', avec: 'oui' },
  { action: 'Courbe de poids et pesées', sans: 'non', avec: 'oui' },
  { action: 'Analyser une étiquette en photo', sans: 'non', avec: `${FREE_MONTHLY_SCANS} par mois` },
  { action: 'Savoir si un aliment lui convient, fiche par fiche', sans: 'non', avec: 'oui' },
  { action: 'Questions à Milo, l’assistant', sans: '1', avec: `${QUESTIONS_PAR_JOUR} par jour` },
  { action: 'Rappels vaccins, vermifuge, pipette par e-mail', sans: 'non', avec: 'oui' },
  { action: 'Carnet partagé avec la famille et le dog sitter', sans: 'non', avec: 'oui' },
]

export const ETAPES: { titre: string; texte: string }[] = [
  { titre: 'Ton e-mail', texte: 'Un e-mail et un mot de passe : le compte s’ouvre tout de suite.' },
  { titre: 'Son prénom et sa race', texte: 'Son poids et son âge suffisent pour calculer sa ration.' },
  { titre: 'Scanne sa gamelle', texte: 'Sa note et le prix au kilo rejoignent son profil.' },
]

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Le compte est-il vraiment gratuit ?',
    a: 'Oui. Le site vit des liens vers les marchands : on touche une commission quand tu commandes, sans surcoût pour toi. La note d’un aliment ne dépend que de son étiquette.',
  },
  {
    q: 'Faut-il installer une application ?',
    a: 'Non. Le carnet s’ouvre dans le navigateur du téléphone ou de l’ordinateur, avec le même compte sur les deux.',
  },
  {
    q: 'Qui voit les informations de mon chien ?',
    a: 'Toi, et les personnes que tu invites au carnet de ton chien. Le dog sitter ne voit ni les adresses ni rien après la garde. On ne transmet ton adresse e-mail à personne, et tu peux supprimer ton compte et ses données depuis les réglages.',
  },
  {
    q: 'Ce carnet remplace-t-il le carnet de santé du vétérinaire ?',
    a: 'Non. Le carnet officiel et le passeport restent chez toi et chez ton vétérinaire. Toutou garde sa ration, son poids et ses aliments ; pour un soin ou un vaccin, la décision revient au vétérinaire.',
  },
]
