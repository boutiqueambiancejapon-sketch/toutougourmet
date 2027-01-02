import { ficheIndexeePath, parCle, type FicheIndexee } from '@/lib/scanner/fiches-indexees'

// @cdc cluster scanner — avis publiés sur un modèle précis : une ligne de classement renvoie vers l'avis plutôt
// que vers la fiche. Clé : recipeKey(marque, produit) de lib/scanner/rankings.ts. À compléter à chaque avis de modèle.

export const MODEL_REVIEWS: Record<string, string> = {
  'acana|acana adult small breed': '/chien/avis-marques/avis-acana-adult-small-breed',
  'dog chef|croquettes au canard frais': '/chien/avis-marques/avis-dog-chef-croquettes-canard-frais',
  'eukanuba|breed specific west highland white terrier': '/chien/avis-marques/avis-eukanuba-west-highland',
  'eukanuba|croquettes chien breed specific berger allemand adulte': '/chien/avis-marques/avis-eukanuba-berger-allemand',
  'edgard & cooper|barquette chien adulte dinde poulet': '/chien/avis-marques/avis-edgard-cooper-barquette',
  "nature's variety|healthy grain mini poulet": '/chien/avis-marques/avis-natures-variety-healthy-grains-mini',
  "nature's variety|healthy grains chiot mini poulet": '/chien/avis-marques/avis-natures-variety-healthy-grains-chiot-mini',
  "nature's variety|no grain mini adulte poulet": '/chien/avis-marques/avis-natures-variety-no-grain-mini',
  'pro plan|large athletic puppy sensitive digestion riche en agneau': '/chien/avis-marques/avis-pro-plan-large-athletic-puppy-sensitive-digestion',
  'pro plan|puppy medium sensitive digestion agneau': '/chien/avis-marques/avis-pro-plan-puppy-medium-sensitive-digestion',
  'real nature|wilderness croquettes pour chien adulte pure salmon': '/chien/avis-marques/avis-real-nature-wilderness-pure-salmon',
  'real nature|croquettes country selection pour chien adulte scandinavia saumon et renne': '/chien/avis-marques/avis-real-nature-country-selection-scandinavia',
  'royal canin|dermacomfort mini': '/chien/avis-marques/avis-royal-canin-dermacomfort-mini',
  'royal canin|giant chiot croquettes chien': '/chien/avis-marques/avis-royal-canin-giant-chiot',
  'royal canin|giant junior croquettes chien': '/chien/avis-marques/avis-royal-canin-giant-junior',
  'royal canin|chihuahua puppy': '/chien/avis-marques/avis-royal-canin-chihuahua-puppy',
  'royal canin|croquettes pour chien maxi adulte': '/chien/avis-marques/avis-royal-canin-maxi-adulte',
  'royal canin|medium starter croquettes chien': '/chien/avis-marques/avis-royal-canin-medium-starter',
  'royal canin|sterilised medium': '/chien/avis-marques/avis-royal-canin-sterilised-medium',
  'royal canin|shn adult x small': '/chien/avis-marques/avis-royal-canin-x-small-adult',
  'royal canin|golden retriever chiot croquettes chien': '/chien/avis-marques/avis-royal-canin-golden-retriever-chiot',
  'royal canin|berger allemand chiot croquettes chien': '/chien/avis-marques/avis-royal-canin-berger-allemand-chiot',
  'royal canin|bichon frise adulte croquettes chien': '/chien/avis-marques/avis-royal-canin-bichon-frise-adulte',
  'select gold|complete croquettes chien adulte medium poulet': '/chien/avis-marques/avis-select-gold-complete-adulte-medium-poulet',
  'select gold|complete croquettes chien senior maxi poulet': '/chien/avis-marques/avis-select-gold-complete-senior-maxi-poulet',
  'franklin pet food|croquettes dinde patate douce epinards': '/chien/avis-marques/avis-franklin-light-dinde-patate-douce-epinards',
  'ultima|ultima petit junior avec du poulet': '/chien/avis-marques/avis-ultima-petit-junior-poulet',
}

/** Adresse du produit dans un classement : son avis s'il existe, sinon sa fiche. */
export function recipeHref(key: string, slug: string, fiches: FicheIndexee[] = []): string {
  const indexee = parCle(fiches, key)
  return MODEL_REVIEWS[key] ?? (indexee ? ficheIndexeePath(indexee) : `/croquettes/${slug}`)
}
