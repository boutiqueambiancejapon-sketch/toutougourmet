import type { Faq } from './facettes'

// @cdc boutique — rayon « Compléments alimentaires pour chien » (12/12/2026) : compléments et huiles notés par leur barème
// propre. Une seule page tant que chaque besoin n'a pas 8 produits notés ; les pages filles (articulations 6 830
// recherches/mois, vitamines 3 950, probiotiques 2 380, chien âgé 1 830, poil 1 720) viendront avec le Spécialiste Conversion.

export const COMPLEMENTS_PATH = '/complements-alimentaires-chien'

export const BESOINS: { id: string; label: string; re: RegExp }[] = [
  { id: 'articulations', label: 'Articulations', re: /articul|arthro|glucosamine|chondro|mobilit|joint/i },
  { id: 'digestion', label: 'Digestion et probiotiques', re: /probiot|digest|flore|intestin|ferment|levure/i },
  { id: 'peau', label: 'Peau et pelage', re: /poil|pelage|peau|derm|om[ée]ga|huile|saumon|lin\b/i },
  { id: 'vitamines', label: 'Vitamines et minéraux', re: /vitamin|min[ée]ra|multi/i },
  { id: 'calme', label: 'Calme et stress', re: /calm|stress|anxi|zen|relax/i },
]

export const COMPLEMENTS = {
  h1: ['Compléments alimentaires pour', 'chien'] as [string, string],
  title: 'Compléments alimentaires pour chien : lesquels choisir ?',
  description: 'Compléments alimentaires et huiles pour chien notés sur 100 d\'après leur composition : articulations, digestion, peau et pelage, prix du jour.',
  chapo: "Un complément sert quand la ration ne couvre pas un besoin précis : articulations d'un chien âgé, pelage terne, digestion fragile. Les {n} produits ci-dessous sont notés sur leur composition déclarée. Ils ne remplacent ni un traitement ni l'avis du vétérinaire.",
  faq: [
    { q: 'Mon chien a-t-il besoin de compléments alimentaires ?', a: "Avec des croquettes complètes, souvent non. Un complément se justifie pour un besoin précis (articulations, peau, digestion) ou une ration ménagère, idéalement après avis du vétérinaire." },
    { q: 'Quel complément pour les articulations d\'un chien âgé ?', a: "Les plus courants associent glucosamine, chondroïtine et oméga-3. Leur effet est modeste et lent : compte 6 à 8 semaines. En cas de boiterie ou de douleur, vois ton vétérinaire." },
    { q: 'Les huiles pour chien servent-elles à quelque chose ?', a: "Une huile de poisson apporte des oméga-3 utiles à la peau et au pelage. Elle ajoute des calories : réduis un peu la ration si ton chien a tendance à grossir." },
  ] as Faq[],
}
