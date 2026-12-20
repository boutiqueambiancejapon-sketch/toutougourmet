// @cdc seo-geo — cluster actif « Quelles croquettes pour mon chien ? » (docs/clusters.md, 20/12/2026).
// Une intention « croquettes <profil> » = une seule page, celle-ci. La boutique /croquettes-chien/<profil> vise « prix »,
// le pilier /meilleures-croquettes renvoie vers chaque profil, chaque profil renvoie au pilier et à 2 voisins.

export const PILIER_CROQUETTES = '/meilleures-croquettes'

export interface ProfilCroquettes {
  slug: string
  /** Libellé court du lien (« Chiot ») */
  label: string
  /** Texte du lien depuis une page voisine */
  lien: string
  /** Question affichée sous le libellé dans le bloc du pilier */
  question: string
  /** Page qui porte l'intention « croquettes <profil> » */
  page: string
  /** Facette boutique du même profil, si elle existe (intention « prix ») */
  boutique?: string
  voisins: [string, string]
}

export const PROFILS_CROQUETTES: ProfilCroquettes[] = [
  { slug: 'chiot', lien: 'Croquettes pour chiot', label: 'Chiot', question: 'Quelles croquettes pour un chiot ?', page: '/meilleures-croquettes/chiot', boutique: '/croquettes-chien/chiot', voisins: ['petit-chien', 'grand-chien'] },
  { slug: 'petit-chien', lien: 'Croquettes pour petit chien', label: 'Petit chien', question: 'Quelles croquettes pour un petit chien ?', page: '/chien/avis-marques/meilleures-croquettes-petit-chien', boutique: '/croquettes-chien/petit-chien', voisins: ['chiot', 'grand-chien'] },
  { slug: 'grand-chien', lien: 'Croquettes pour grand chien', label: 'Grand chien', question: 'Quelles croquettes pour un grand chien ?', page: '/meilleures-croquettes/grand-chien', boutique: '/croquettes-chien/grand-chien', voisins: ['chiot', 'petit-chien'] },
  { slug: 'senior', lien: 'Croquettes pour chien senior', label: 'Senior', question: 'Quelles croquettes pour un chien âgé ?', page: '/chien/avis-marques/meilleures-croquettes-chien-senior', boutique: '/croquettes-chien/senior', voisins: ['surpoids', 'grand-chien'] },
  { slug: 'sterilise', lien: 'Croquettes pour chien stérilisé', label: 'Stérilisé', question: 'Quelles croquettes après la stérilisation ?', page: '/chien/alimentation-quotidienne/croquettes-chien-sterilise', boutique: '/croquettes-chien/sterilise', voisins: ['surpoids', 'senior'] },
  { slug: 'surpoids', lien: 'Croquettes pour chien en surpoids', label: 'Surpoids', question: 'Quelles croquettes pour un chien trop rond ?', page: '/chien/sante/croquettes-chien-surpoids', voisins: ['sterilise', 'senior'] },
  { slug: 'sans-cereales', lien: 'Croquettes sans céréales', label: 'Sans céréales', question: 'Les croquettes sans céréales valent-elles le coup ?', page: '/chien/alimentation-quotidienne/croquettes-sans-cereales-chien', boutique: '/croquettes-chien/sans-cereales', voisins: ['hypoallergeniques', 'sterilise'] },
  { slug: 'hypoallergeniques', lien: 'Croquettes hypoallergéniques', label: 'Allergique', question: 'Quelles croquettes pour un chien allergique ?', page: '/chien/alimentation-quotidienne/croquettes-chien-allergique', boutique: '/croquettes-chien/hypoallergeniques', voisins: ['sans-cereales', 'sterilise'] },
]

export const profilCroquettes = (slug: string): ProfilCroquettes | undefined => PROFILS_CROQUETTES.find((p) => p.slug === slug)
/** Profil dont la page porte l'intention, d'après son adresse (« /chien/sante/croquettes-chien-surpoids »). */
export const profilParPage = (path: string): ProfilCroquettes | undefined => PROFILS_CROQUETTES.find((p) => p.page === path)

/** Pages proches qui gardent leur propre intention (grande race, petite race, intolérance, allergie au poulet) :
 *  elles renvoient vers la page qui porte le profil, sans la concurrencer. */
export const SATELLITES: Record<string, string> = {
  '/chien/alimentation-quotidienne/croquettes-chiot-grande-race': 'chiot',
  '/chien/alimentation-quotidienne/croquettes-chiot-petite-race': 'chiot',
  '/chien/alimentation-quotidienne/croquettes-chien-intolerant-cereales': 'sans-cereales',
  '/chien/alimentation-quotidienne/chien-allergique-poulet-dinde': 'hypoallergeniques',
}
export const profilDuSatellite = (path: string): ProfilCroquettes | undefined => (SATELLITES[path] ? profilCroquettes(SATELLITES[path]) : undefined)
