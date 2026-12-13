/**
 * Images manifest — Toutou Gourmet V2
 *
 * Source de vérité pour la génération Gemini 2.5 Flash Image.
 * Chaque slot = une image à générer, avec composition, décorations,
 * ton et chemin de sortie figés.
 *
 * Prompt système : docs/prompts/gemini-image-system.md
 * Script batch   : scripts/generate-images.ts (batch 2)
 */

/** Tons alignés sur les pill colors de globals.css */
export type ImageTone = 'cream' | 'rose' | 'blue' | 'amber' | 'green'

/** Groupes de slots = sous-dossier /public/images/{group}/ */
export type ImageGroup = 'hero' | 'brands' | 'breeds' | 'articles' | 'social'

/** Éléments décoratifs signatures autorisés (cf. § 3 du prompt système) */
export type Decoration =
  | 'confetti'
  | 'party-hat'
  | 'food-bowl'
  | 'bone'
  | 'sparkle'
  | 'paw-print'

/** Ratios supportés = 1 ratio = 1 set de dimensions */
export type ImageRatio = '16:9' | '4:3' | '3:2' | '1:1' | '1.91:1'

/** Extension de fichier — `webp` par défaut, `jpeg` pour les images générées en JPEG natif */
export type ImageExt = 'webp' | 'jpg' | 'jpeg' | 'png'

export interface ImageSlot {
  /** Identifiant unique (= basename du fichier) */
  id: string
  /** Sous-dossier /public/images/{group}/ */
  group: ImageGroup
  /** Ratio cible pour Gemini + export webp */
  ratio: ImageRatio
  /** Ton de référence (aligné pill color) — guide Gemini + overlay runtime */
  tone: ImageTone
  /** Sujet principal — injecté dans le prompt par slot */
  subject: string
  /** Notes de composition — contraintes spatiales, zones de texte à préserver */
  composition: string
  /** Décorations à inclure (1 à 3 max selon § 3 du prompt système) */
  decorations: Decoration[]
  /** LCP = priority sur next/image — une seule par page */
  isLCP?: boolean
  /**
   * Set `true` once the WebP file exists in /public/images/{group}/{id}.webp.
   * Flipped manually after each Gemini generation batch. Controls whether
   * the <Illustration> component renders the real photo or the SVG placeholder.
   */
  imageReady?: boolean
  /** Extension du fichier image — `webp` par défaut, `jpeg` pour les nouveaux batches Gemini */
  ext?: ImageExt
  /** Notes additionnelles pour variation artistique */
  notes?: string
}

/** Dimensions par ratio — utilisées à la génération + en prop next/image */
export const RATIO_DIMENSIONS: Record<ImageRatio, { w: number; h: number }> = {
  '16:9': { w: 1600, h: 900 },
  '4:3': { w: 1200, h: 900 },
  '3:2': { w: 1500, h: 1000 },
  '1:1': { w: 1000, h: 1000 },
  '1.91:1': { w: 1200, h: 630 },
}

// ============================================================
// GROUPE A — HOME (11 slots)
// ============================================================

const HOME_HERO: ImageSlot = {
  id: 'home-hero',
  group: 'hero',
  ratio: '16:9',
  tone: 'cream',
  isLCP: true,
  imageReady: true,
  subject:
    'A medium-sized happy golden-coated dog sitting on a warm cream backdrop, head tilted slightly, soft natural daylight from the top-left, shallow depth of field.',
  composition:
    'Dog positioned right-third. Upper-left and lower-left quadrants are clean cream negative space for H1 overlay and stats block. Dog occupies roughly 40% of the right side.',
  decorations: ['confetti', 'sparkle', 'party-hat'],
  notes:
    'Hero of the homepage — this image defines the entire visual identity. Confetti should scatter across the upper third, party hat sits precisely on the dog\'s head in rose or amber.',
}

const BRAND_FRANKLIN: ImageSlot = {
  id: 'brand-franklin',
  group: 'brands',
  ratio: '4:3',
  tone: 'amber',
  subject:
    'A shallow ceramic bowl filled with crunchy mono-protein dog kibble, shot from a 45° angle on a warm cream linen surface with a few loose kibble pieces scattered around.',
  composition:
    'Bowl centered-right. Left side is cream negative space. Warm amber tint in the kibble.',
  decorations: ['sparkle', 'confetti'],
  notes:
    'Evokes premium mono-protein kibble. Do NOT imitate Franklin Pet Food packaging. Amber-forward palette.',
}

const BRAND_ELMUT: ImageSlot = {
  id: 'brand-elmut',
  group: 'brands',
  ratio: '4:3',
  tone: 'green',
  subject:
    'A shallow ceramic bowl filled with fresh cooked dog food (visible pieces of meat, carrots, peas, rice), shot from above, with fresh herbs scattered around on a cream linen surface.',
  composition: 'Bowl centered. Herbs (rosemary, parsley) scattered at the edges. Shot 3/4 high angle.',
  decorations: ['sparkle', 'confetti'],
  notes: 'Evokes home-cooked freshness. Green-forward palette. Do NOT imitate Elmut packaging.',
}

const BRAND_DOG_CHEF: ImageSlot = {
  id: 'brand-dogchef',
  group: 'brands',
  ratio: '4:3',
  tone: 'rose',
  subject:
    'A handwritten-style fresh meal portion in a clear compartmented tray (meat, veggies, grains) with a small ribbon tag, shot from above on a cream surface.',
  composition: 'Tray centered, slight tilt for editorial feel. Cream negative space around.',
  decorations: ['sparkle', 'confetti'],
  notes:
    'Evokes tailored personalized fresh meals. Rose-forward palette. Do NOT imitate Dog Chef packaging.',
}

const BREED_LABRADOR: ImageSlot = {
  id: 'breed-labrador',
  group: 'breeds',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  subject:
    'A chest-up portrait of a happy yellow Labrador Retriever, mouth slightly open in a smile, looking directly at camera, warm cream backdrop.',
  composition: 'Head-shoulders framing, eyes at upper third.',
  decorations: ['sparkle'],
  notes: 'Real photo already includes a painted party hat + ambient decorations — keep overlay minimal.',
}

const BREED_GOLDEN: ImageSlot = {
  id: 'breed-golden',
  group: 'breeds',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  subject:
    'A chest-up portrait of a Golden Retriever with a soft curly coat, calm and alert expression, warm cream backdrop.',
  composition: 'Head-shoulders framing, slight 3/4 angle.',
  decorations: ['sparkle'],
  notes: 'Rose-toned photo with baked-in party hat.',
}

const BREED_BOULEDOGUE: ImageSlot = {
  id: 'breed-bouledogue',
  group: 'breeds',
  ratio: '3:2',
  tone: 'blue',
  imageReady: true,
  subject:
    'A chest-up portrait of a French Bulldog with a fawn or cream coat, ears upright, curious expression.',
  composition: 'Head-shoulders framing, straight on.',
  decorations: ['sparkle'],
  notes: 'No party hat on the photo (brachycephalic) — paw print baked in.',
}

const BREED_BERGER_AUSTRALIEN: ImageSlot = {
  id: 'breed-berger-australien',
  group: 'breeds',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  subject:
    'A chest-up portrait of an Australian Shepherd with merle coat pattern (blue merle or red merle), bright alert eyes.',
  composition: 'Head-shoulders framing, slight angle.',
  decorations: ['sparkle'],
  notes: 'Green-toned photo with baked-in party hat + eye sparkle.',
}

const BREED_CHIHUAHUA: ImageSlot = {
  id: 'breed-chihuahua',
  group: 'breeds',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  subject:
    'A chest-up portrait of a small Chihuahua with large alert ears, tan or cream coat, looking confidently at camera.',
  composition: 'Head-shoulders framing, centered.',
  decorations: ['sparkle'],
  notes: 'Tiny rose party hat baked into photo, scaled to small breed.',
}

const BREED_CAVALIER: ImageSlot = {
  id: 'breed-cavalier',
  group: 'breeds',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  subject:
    'A chest-up portrait of a Cavalier King Charles Spaniel with long silky ears (Blenheim pattern — white with chestnut markings), gentle expression.',
  composition: 'Head-shoulders framing, slight 3/4 angle.',
  decorations: ['sparkle'],
  notes: 'Amber hat baked into photo, ears framing the face softly.',
}

const BREED_GENERIC: ImageSlot = {
  id: 'breed-generic',
  group: 'breeds',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  subject:
    'A happy adult medium-sized mixed-breed dog in a chest-up portrait — intentionally ambiguous breed, universal portrait. Warm cream backdrop.',
  composition: 'Dog centered, frontal or slight 3/4 angle, clean cream borders.',
  decorations: ['sparkle'],
  notes: 'Fallback cover used only when no dedicated breed image exists.',
}

// ============================================================
// GROUPE A.bis — RACES PHOTOS BATCH 2 (36 slots, .jpeg natifs Gemini)
// ============================================================

interface BreedPhotoConfig {
  id: string
  tone: ImageTone
  subject: string
  decorations?: Decoration[]
}

function makeBreedPhoto(cfg: BreedPhotoConfig): ImageSlot {
  return {
    id: cfg.id,
    group: 'breeds',
    ratio: '3:2',
    tone: cfg.tone,
    imageReady: true,
    ext: 'jpeg',
    subject: cfg.subject,
    composition: 'Chest-up portrait, dog centered on warm cream backdrop, soft natural daylight.',
    decorations: cfg.decorations ?? ['party-hat', 'sparkle'],
  }
}

const NEW_BREED_PHOTOS: readonly ImageSlot[] = [
  makeBreedPhoto({ id: 'breed-akita-inu', tone: 'amber', subject: 'Akita Inu, red-and-white double coat, fox-like face, erect triangular ears.' }),
  makeBreedPhoto({ id: 'breed-basset-hound', tone: 'rose', subject: 'Basset Hound, tricolor coat, very long droopy ears.' }),
  makeBreedPhoto({ id: 'breed-beagle', tone: 'blue', subject: 'Beagle, tricolor coat, floppy ears, friendly expression.' }),
  makeBreedPhoto({ id: 'breed-berger-allemand', tone: 'green', subject: 'German Shepherd, tan and black coat, erect ears.' }),
  makeBreedPhoto({ id: 'breed-berger-belge-malinois', tone: 'amber', subject: 'Belgian Malinois, fawn coat with black mask, erect ears.' }),
  makeBreedPhoto({ id: 'breed-berger-de-beauce', tone: 'rose', subject: 'Beauceron, black-and-tan short coat, robust head.' }),
  makeBreedPhoto({ id: 'breed-berger-des-shetland', tone: 'blue', subject: 'Shetland Sheepdog, sable and white long coat.' }),
  makeBreedPhoto({ id: 'breed-bichon-frise', tone: 'green', subject: 'Bichon Frise, fluffy white curly coat.' }),
  makeBreedPhoto({ id: 'breed-border-collie', tone: 'amber', subject: 'Border Collie, black-and-white coat, intelligent gaze.' }),
  makeBreedPhoto({ id: 'breed-bouledogue-anglais', tone: 'blue', subject: 'English Bulldog, fawn-and-white coat, wrinkled brachycephalic face.', decorations: ['paw-print', 'sparkle'] }),
  makeBreedPhoto({ id: 'breed-bouvier-bernois', tone: 'rose', subject: 'Bernese Mountain Dog, tricolor coat (black, white, tan), gentle expression.' }),
  makeBreedPhoto({ id: 'breed-boxer', tone: 'green', subject: 'Boxer, fawn coat with black mask, brachycephalic muscular face.', decorations: ['paw-print', 'sparkle'] }),
  makeBreedPhoto({ id: 'breed-cane-corso', tone: 'amber', subject: 'Cane Corso, gray brindle coat, large robust head.', decorations: ['paw-print', 'sparkle'] }),
  makeBreedPhoto({ id: 'breed-caniche', tone: 'rose', subject: 'Standard Poodle, apricot curly coat, alert expression.' }),
  makeBreedPhoto({ id: 'breed-carlin', tone: 'blue', subject: 'Pug, fawn coat with black mask, brachycephalic wrinkled face.', decorations: ['paw-print', 'sparkle'] }),
  makeBreedPhoto({ id: 'breed-chow-chow', tone: 'amber', subject: 'Chow Chow, fluffy red coat, lion-like mane.' }),
  makeBreedPhoto({ id: 'breed-cocker-spaniel', tone: 'rose', subject: 'Cocker Spaniel, golden silky coat, long droopy ears.' }),
  makeBreedPhoto({ id: 'breed-dachshund', tone: 'green', subject: 'Dachshund, smooth red coat, long body short legs.' }),
  makeBreedPhoto({ id: 'breed-dalmatien', tone: 'blue', subject: 'Dalmatian, white coat with black spots.' }),
  makeBreedPhoto({ id: 'breed-doberman', tone: 'amber', subject: 'Doberman Pinscher, sleek black-and-tan coat, alert expression.' }),
  makeBreedPhoto({ id: 'breed-epagneul-breton', tone: 'rose', subject: 'Brittany Spaniel, white-and-orange coat, friendly expression.' }),
  makeBreedPhoto({ id: 'breed-husky-siberien', tone: 'blue', subject: 'Siberian Husky, gray-and-white coat, blue eyes, erect ears.' }),
  makeBreedPhoto({ id: 'breed-jack-russell-terrier', tone: 'green', subject: 'Jack Russell Terrier, white coat with brown markings, alert expression.' }),
  makeBreedPhoto({ id: 'breed-rottweiler', tone: 'amber', subject: 'Rottweiler, black-and-tan coat, robust expression.' }),
  makeBreedPhoto({ id: 'breed-saint-bernard', tone: 'rose', subject: 'Saint Bernard, white-and-red-brown coat, gentle giant expression.' }),
  makeBreedPhoto({ id: 'breed-samoyed', tone: 'blue', subject: 'Samoyed, fluffy pure white coat, smiling expression.' }),
  makeBreedPhoto({ id: 'breed-schnauzer-nain', tone: 'green', subject: 'Miniature Schnauzer, salt-and-pepper coat, distinctive beard and eyebrows.' }),
  makeBreedPhoto({ id: 'breed-shiba-inu', tone: 'amber', subject: 'Shiba Inu, red coat with cream markings, fox-like face, erect ears.' }),
  makeBreedPhoto({ id: 'breed-shih-tzu', tone: 'rose', subject: 'Shih Tzu, long flowing white-and-gold coat, small flat face.', decorations: ['paw-print', 'sparkle'] }),
  makeBreedPhoto({ id: 'breed-spitz-nain', tone: 'blue', subject: 'Pomeranian, fluffy orange coat, fox-like face.' }),
  makeBreedPhoto({ id: 'breed-staffordshire-bull-terrier', tone: 'green', subject: 'Staffordshire Bull Terrier, brindle coat, muscular short face.' }),
  makeBreedPhoto({ id: 'breed-teckel', tone: 'amber', subject: 'Teckel (long-haired dachshund), chocolate coat, long body short legs.' }),
  makeBreedPhoto({ id: 'breed-terre-neuve', tone: 'rose', subject: 'Newfoundland, fluffy black coat, gentle giant expression.' }),
  makeBreedPhoto({ id: 'breed-welsh-corgi-pembroke', tone: 'blue', subject: 'Welsh Corgi Pembroke, red-and-white coat, fox-like face, erect ears.' }),
  makeBreedPhoto({ id: 'breed-westie', tone: 'green', subject: 'West Highland White Terrier, fluffy pure white coat, alert expression.' }),
  makeBreedPhoto({ id: 'breed-yorkshire-terrier', tone: 'amber', subject: 'Yorkshire Terrier, long silky steel-blue-and-tan coat.' }),
]

// ============================================================
// GROUPE B — ARTICLE COVERS PAR CATÉGORIE (8 slots)
// ============================================================

const CAT_NUTRITION: ImageSlot = {
  id: 'cat-nutrition',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  subject:
    'An editorial still-life: a bowl of premium dog food surrounded by key nutrients — a piece of raw meat, a small pile of rice, fresh vegetables — shot from above on cream linen.',
  composition: 'Flat lay composition, bowl slightly off-center.',
  decorations: ['confetti', 'sparkle'],
}

const CAT_SANTE: ImageSlot = {
  id: 'cat-sante',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  subject:
    'A ceramic dog bowl next to a wooden spoon and a few natural supplements (fish oil capsules, dried herbs) on cream background.',
  composition: 'Left-side subject, right side negative space for title overlay.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Green sparkles suggesting wellness, not medical.',
}

const CAT_ALIMENTATION: ImageSlot = {
  id: 'cat-alimentation',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  subject:
    'A happy dog looking up at a hand holding a bowl of food (hand cropped from frame), cream kitchen backdrop, soft window light.',
  composition: 'Dog on the left, bowl upper-right, lots of cream space.',
  decorations: ['confetti', 'sparkle'],
}

const CAT_COMPORTEMENT: ImageSlot = {
  id: 'cat-comportement',
  group: 'articles',
  ratio: '3:2',
  tone: 'blue',
  imageReady: true,
  subject:
    'A curious dog tilting its head sideways looking at camera, warm cream backdrop, 3/4 view.',
  composition: 'Dog centered-left, right side clean for text.',
  decorations: ['sparkle', 'confetti'],
  notes:
    'Blue confetti suggesting thoughts/questions. Playful curiosity mood.',
}

const CAT_ENQUETES: ImageSlot = {
  id: 'cat-enquetes',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  subject:
    'A pile of dry kibble on cream linen with a magnifying glass hovering just above, warm daylight, macro detail on the kibble texture.',
  composition: 'Kibble pile centered, magnifying glass upper-right.',
  decorations: ['sparkle'],
  notes: 'Single orange #E8622A sparkle accent through the magnifier.',
}

const CAT_URGENCES: ImageSlot = {
  id: 'cat-urgences',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  subject:
    'A dog food bowl with a small illustrated warning star floating above it, cream backdrop.',
  composition: 'Bowl lower-right, star upper-left for a read-flow.',
  decorations: ['sparkle', 'paw-print'],
  notes:
    'Sparkle in orange #E8622A = alert cue, but keep the mood reassuring, not scary.',
}

const CAT_AVIS_MARQUES: ImageSlot = {
  id: 'cat-avis-marques',
  group: 'articles',
  ratio: '3:2',
  tone: 'blue',
  imageReady: true,
  subject:
    'Three different ceramic bowls with different textures of dog food (kibble / fresh / raw-style), arranged in a row on cream linen, top-down 45° view.',
  composition: 'Three bowls left-to-right diagonal, cream space above.',
  decorations: ['sparkle', 'confetti'],
}

const CAT_PAR_RACE: ImageSlot = {
  id: 'cat-par-race',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  subject:
    'Two different dogs side by side in portrait (one small, one medium-large, any breeds) sharing the same cream backdrop, calm and friendly.',
  composition: 'Two dogs centered, frontal.',
  decorations: ['confetti', 'party-hat'],
}

// ============================================================
// GROUPE C — ARTICLES PILOTES (5 slots)
// ============================================================

const ART_MALINOIS: ImageSlot = {
  id: 'art-malinois',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  subject:
    'A chest-up portrait of a Belgian Malinois with attentive alert expression, warm cream backdrop, slight 3/4 angle, short fawn coat with black mask.',
  composition: 'Dog centered-left, right side clean for title overlay.',
  decorations: ['party-hat', 'paw-print'],
  notes:
    'Pilot article visual — sets the reference for future breed articles.',
}

const ART_CROQUETTES_VS_FRAIS: ImageSlot = {
  id: 'art-croquettes-vs-frais',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  subject:
    'A split composition — one side a pile of golden kibble, the other side a bowl of fresh cooked dog food with meat and veggies — separated by a thin cream line.',
  composition:
    'Split 50/50 vertically. Cream negative space top and bottom bands.',
  decorations: ['sparkle'],
  notes: 'Editorial "vs" composition, no text, purely visual duality.',
}

const ART_BARF: ImageSlot = {
  id: 'art-barf',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  subject:
    'A wooden cutting board with raw dog-safe ingredients artfully arranged — piece of raw meat, bone, a few veggies, an egg — cream background.',
  composition: 'Board centered, top-down view.',
  decorations: ['bone', 'sparkle'],
}

const ART_BCS: ImageSlot = {
  id: 'art-bcs',
  group: 'articles',
  ratio: '3:2',
  tone: 'blue',
  subject:
    'A side-profile portrait of a medium dog showing healthy body shape, warm cream backdrop, clean studio look.',
  composition: 'Dog centered, side profile.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Minimalist, educational feel. Blue paw print signature.',
}

const ART_TRANSITION: ImageSlot = {
  id: 'art-transition',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  subject:
    'Two adjacent small bowls — one with old-style kibble, one with new kibble of different color — with a few pieces mixing in the middle on a cream surface.',
  composition: 'Two bowls centered, top-down view, transition zone emphasized.',
  decorations: ['confetti', 'sparkle'],
}

const ART_RECETTE_FRIANDISES_MAISON_OCCUPER_CHIEN_RENTREE: ImageSlot = {
  id: 'art-recette-friandises-maison-occuper-chien-rentree',
  group: 'articles',
  ratio: '3:2',
  tone: 'blue',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media lifestyle photograph: a golden-brown medium dog lying on a woven cream rug in a sunlit living room, paws and nose engaged with a plain cream silicone treat-dispensing toy, a small canvas school backpack and colored pencils resting nearby evoking back-to-school season, warm late-afternoon light through a window. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, rose #FFD6E3 and blue #C8DCFF pastel pills scattered, amber #FFE8B5 and green #C2F0D5 accents, orange #E8622A tiny punctual dot.',
  composition:
    'Full-bleed: the photographic living-room scene fills the entire frame edge-to-edge, dog off-centre right per rule-of-thirds, backpack and pencils lower-left, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['paw-print', 'confetti'],
  notes: 'Featured image auto-générée pour l\'article recette-friandises-maison-occuper-chien-rentree le 2026-08-26. Regénérée après rejet de la première génération (texte embossé visible sur le jouet, type logo).',
}

const ART_RECETTE_PATEE_MAISON_AGNEAU_CHIEN: ImageSlot = {
  id: 'art-recette-patee-maison-agneau-chien-v2',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media lifestyle photograph: raw lean lamb pieces trimmed of visible fat on a warm wooden cutting board, next to a small pile of cooked white rice and steamed courgette rounds, a calm curious cream-and-fawn medium dog watching from the side, warm natural daylight from upper-left, soft film grain. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, rose #FFD6E3 accent on the illustrated bone, amber #FFE8B5 sparkle, orange #E8622A tiny sparkle detail.',
  composition:
    'Full-bleed: the photographic kitchen scene fills the entire frame edge-to-edge with zero border, board and dog reaching all four edges, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column, margin or frame for text.',
  decorations: ['bone', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article recette-patee-maison-agneau-chien le 2026-08-21. Regénérée en v2 après rejet de la première génération (bordure crème visible violant la règle plein-cadre).',
}

const ART_COUP_DE_CHALEUR_CHIEN_SYMPTOMES_PREMIERS_GESTES: ImageSlot = {
  id: 'art-coup-de-chaleur-chien-symptomes-premiers-gestes',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media lifestyle photograph: a calm panting cream-and-tan medium dog lying on a cool shaded tile floor in a garden, tongue out, being gently cooled with lukewarm water poured from a real ceramic bowl by a hand, dappled warm natural daylight filtering through tree leaves overhead. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, green #C2F0D5 accent on the bowl, blue #C8DCFF sparkle droplet.',
  composition:
    'Full-bleed: the photographic shaded garden scene fills the entire frame edge-to-edge, dog lying lower-left to centre, hand pouring water from bowl centre-right, dappled shade and soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['food-bowl', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article coup-de-chaleur-chien-symptomes-premiers-gestes le 2026-08-14.',
}

const ART_NOURRITURE_AMERICAN_STAFFORDSHIRE_TERRIER: ImageSlot = {
  id: 'art-nourriture-american-staffordshire-terrier',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Chest-up portrait of an American Staffordshire Terrier with a short glossy blue-grey coat and white chest blaze, broad muscular head with pronounced cheek muscles, natural rose ears, dark round eyes, black nose, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from upper-left, slight 3/4 angle. Mixed-media editorial: photographic breed portrait combined with a hand-drawn gouache party hat in pill amber, contour #1A1109, palette cream #FAFAF8 dominant.',
  composition:
    'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['party-hat'],
  notes: 'Featured image auto-générée pour l\'article nourriture-american-staffordshire-terrier le 2026-07-12.',
}

const ART_CHIEN_BOIT_BEAUCOUP_EAU_CAUSES: ImageSlot = {
  id: 'art-chien-boit-beaucoup-eau-causes',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media lifestyle photograph: a short-coated fawn-and-white medium dog eagerly drinking from a large off-white ceramic water bowl on a warm cream kitchen floor, tongue touching the water surface with small ripples, a second empty bowl nearby, soft natural daylight from upper-left. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, green #C2F0D5 water-droplet accent, blue #C8DCFF paw print, amber #FFE8B5 sparkle.',
  composition: 'Full-bleed: the photographic kitchen-floor scene fills the entire frame edge-to-edge, drinking dog and full water bowl centre-left, empty bowl lower-right, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['food-bowl', 'paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article chien-boit-beaucoup-eau-causes le 2026-07-10.',
}

const ART_CHIEN_PEUT_MANGER_PATES: ImageSlot = {
  id: 'art-chien-peut-manger-pates',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media kitchen still-life on a warm cream counter: a beige ceramic bowl filled with plain well-cooked white pasta (short pasta shapes, no sauce) in the foreground, and a calm curious short-coated fawn dog just behind tilting its head toward the bowl in soft natural daylight from the upper-left. Shallow depth of field, dog and bowl crisp, warm cream photographic kitchen bokeh spread across the whole frame. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, rose #FFD6E3 drawn bowl accent, rose and blue #C8DCFF confetti.',
  composition: 'Full-bleed: the photographic kitchen scene fills the entire frame edge-to-edge, bowl of cooked pasta lower-centre, curious dog head-tilted upper-right, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band or margin for text.',
  decorations: ['food-bowl', 'confetti'],
  notes: 'Featured image auto-générée pour l\'article chien-peut-manger-pates le 2026-07-09.',
}

const ART_CONSERVER_PATEE_CHIEN_APRES_OUVERTURE: ImageSlot = {
  id: 'art-conserver-patee-chien-apres-ouverture',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media kitchen still-life on a warm cream counter: an opened plain metal tin of wet dog food with its lid lifted, a beige ceramic bowl filled with chunky meat pate in the foreground, and a small glass storage container with a lid beside them, suggesting fridge storage of leftovers. Soft natural daylight from upper-left, shallow depth of field, warm cream photographic bokeh of a kitchen behind. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, amber #FFE8B5 sparkle, rose #FFD6E3 and blue #C8DCFF confetti.',
  composition: 'Full-bleed: the photographic kitchen scene fills the entire frame edge-to-edge, bowl of pate lower-left, opened tin centre-right, glass storage container right, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band or text margin.',
  decorations: ['sparkle', 'confetti'],
  notes: 'Featured image auto-générée pour l\'article conserver-patee-chien-apres-ouverture le 2026-07-08.',
}

const ART_CHIEN_A_BU_EAU_DE_MER_QUE_FAIRE: ImageSlot = {
  id: 'art-chien-a-bu-eau-de-mer-que-faire',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media beach scene on warm cream sand: a calm happy short-coated golden-fawn dog sits near the shoreline in warm daylight, a real off-white ceramic bowl of clean fresh water on the sand at its muzzle level, soft turquoise-cream sea with out-of-focus waves behind. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, rose #FFD6E3 drawn bowl accent, blue #C8DCFF and amber #FFE8B5 confetti, a single orange #E8622A sparkle as a soft alert cue.',
  composition: 'Full-bleed: the photographic beach scene fills the entire frame edge-to-edge, dog seated right-of-centre, fresh-water bowl lower-left on the sand, sea and soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['food-bowl', 'sparkle', 'confetti'],
  notes: 'Featured image auto-générée pour l\'article chien-a-bu-eau-de-mer-que-faire le 2026-07-07.',
}

const ART_GLUCIDES_CROQUETTES_CHIEN: ImageSlot = {
  id: 'art-glucides-croquettes-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with crunchy golden-brown kibble, surrounded by starch sources — a small mound of cooked white rice on a tiny wooden spoon, a halved roasted sweet potato showing bright orange flesh, a small handful of fresh green peas, a few amber barley grains and a whole potato. A calm curious tan-and-cream medium dog leans in from the upper-right toward the bowl. Style: mixed-media editorial — photographic lifestyle still-life combined with subtle hand-drawn gouache decorations in flat color, contour #1A1109. Palette: cream #FAFAF8 dominant, soft amber #FFE8B5 on the kibble and sweet potato, pill-green #C2F0D5 on the peas, gentle rose #FFD6E3 hint on a small linen napkin.',
  composition: 'Full-bleed: the photographic scene fills the entire frame edge-to-edge, bowl of kibble lower-centre, dog leaning in from upper-right, starch ingredients spread across the lower third, soft cream photographic bokeh covering the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article glucides-croquettes-chien le 2026-06-29.',
}

const ART_QUELLE_QUANTITE_PATEE_CHIEN_PAR_JOUR: ImageSlot = {
  id: 'art-quelle-quantite-patee-chien-par-jour',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial food still-life on a warm cream tabletop: a clean white ceramic dog bowl filled with glossy brown wet dog food (pate loaf chunks), a small kitchen scale and a few fresh ingredient cues (parsley sprig, small piece of raw meat) softly out of focus beside it. A calm curious tan-and-brindle medium dog leans in from the upper-right corner toward the bowl.',
  composition: 'Full-bleed: the photographic scene fills the entire frame edge-to-edge, bowl of wet food on the lower-centre third, dog upper-right, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['paw-print', 'sparkle', 'confetti'],
  notes: 'Featured image auto-generee pour l\'article quelle-quantite-patee-chien-par-jour le 2026-06-28.',
}

const ART_CHIEN_PEUT_MANGER_HARICOTS_VERTS: ImageSlot = {
  id: 'art-chien-peut-manger-haricots-verts',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial flat-lay still-life on a warm cream wooden surface: a small cream ceramic bowl filled with bright green cooked green beans cut into short pieces, a few whole fresh green beans and a wooden spoon beside it, one halved green bean showing its seeds. A calm curious cream-and-tan medium dog with soft floppy ears leans into the frame from the upper-right corner to sniff the green beans.',
  composition: 'Full-bleed: the photographic scene fills the entire frame edge-to-edge, bowl of green beans on the lower-left third, dog upper-right, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l’article chien-peut-manger-haricots-verts le 2026-06-27.',
}

const ART_RECETTE_PATATE_DOUCE_SECHEE_CHIEN: ImageSlot = {
  id: 'art-recette-patate-douce-sechee-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial lifestyle scene on a warm cream wooden surface: neat rows of home-dried orange sweet potato treats (thick chewy strips and thin crunchy rounds), one fresh halved sweet potato showing bright orange flesh, and a small cream ceramic bowl. A calm curious medium dog leans in from the upper corner to sniff the treats.',
  composition: 'Full-bleed: the photographic scene fills the entire frame edge-to-edge, sweet potato treats arranged across the lower two-thirds, dog upper-right, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article recette-patate-douce-sechee-chien le 2026-06-26.',
}

const ART_RECETTE_BOUILLON_OS_MAISON_CHIEN: ImageSlot = {
  id: 'art-recette-bouillon-os-maison-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial flat-lay still-life: a rustic shallow ceramic bowl filled with clear amber dog bone broth, gentle steam rising, surrounded by raw beef knuckle bones, a wooden spoon, fresh parsley and thyme sprigs, a halved carrot, and a small glass cruet of apple cider vinegar, on a warm cream linen surface.',
  composition: 'Bowl centered-right, generous cream negative space on the upper-left third (40%+ clean cream for title overlay). Soft natural daylight from upper-left.',
  decorations: ['bone', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article recette-bouillon-os-maison-chien le 2026-05-17.',
}

const ART_CHIEN_PEUT_MANGER_BEURRE_DE_CACAHUETE: ImageSlot = {
  id: 'art-chien-peut-manger-beurre-de-cacahuete',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial flat-lay still-life on warm cream linen: a small open glass jar of natural peanut butter (visible creamy texture, no label, no brand), a wooden spoon resting on the rim with a generous dollop of peanut butter, a small scattering of whole roasted peanuts and one half-cut peanut showing its kernel. A curious cream-coated medium dog with soft floppy ears peeks into the frame from the upper-right corner, calm playful expression.',
  composition: 'Jar and spoon centered-left, peanuts scattered on the lower third. Dog upper-right but not dominating. 40%+ clean cream negative space upper-left and right for editorial title overlay. Rule-of-thirds, shallow depth of field, soft creamy bokeh.',
  decorations: ['confetti', 'sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article chien-peut-manger-beurre-de-cacahuete le 2026-05-17.',
}

const ART_TAPIS_DE_LECHAGE_CHIEN_GUIDE_UTILISATION_V2: ImageSlot = {
  id: 'art-tapis-de-lechage-chien-guide-utilisation-v2',
  group: 'articles',
  ratio: '3:2',
  tone: 'blue',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media illustration: a curious medium dog with cream-and-amber coat and soft floppy ears, leaning toward a pastel-blue silicone lick mat garnished with creamy white yogurt swirls, a light amber peanut-butter streak and a small mashed-banana smear, on a warm cream linen surface. A small ceramic bowl of plain yogurt sits soft-focus behind.',
  composition: 'Dog centered-left occupying about 45% of the frame, lick mat lower-center, 40%+ clean cream negative space upper-right for editorial title overlay. Soft natural daylight upper-left, gentle catch-light in the dog eye, shallow depth of field, creamy bokeh background.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article tapis-de-lechage-chien-guide-utilisation le 2026-05-18.',
}

const ART_MYCOTOXINES_CROQUETTES_CHIEN_RISQUES_PREVENTION_V2: ImageSlot = {
  id: 'art-mycotoxines-croquettes-chien-risques-prevention-v2',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial flat-lay still-life on warm cream linen: a shallow ceramic bowl of golden-amber dry dog kibble, a small glass mason jar with airtight clip lid containing kibble, a wooden scoop, a few dried corn kernels and a wheat sprig. A small vintage magnifying glass hovers just above the kibble. A tiny illustrated pill-green shield with a hand-drawn checkmark floats upper-right as a safety/verification signature.',
  composition: 'Bowl of kibble centered-left at ~40% of frame, magnifying glass and mason jar staggered to the right and upper-third, 40%+ clean cream negative space on the right and lower portions for editorial title overlay. Rule-of-thirds, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article mycotoxines-croquettes-chien-risques-prevention le 2026-05-19.',
}

const ART_RECETTE_FRIANDISES_SAUMON_PATATE_DOUCE_CHIEN: ImageSlot = {
  id: 'art-recette-friandises-saumon-patate-douce-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media still-life on warm cream linen: a small baking tray of freshly baked round dog treats with a rustic golden-amber color (visible specks of pink salmon flakes and orange sweet potato), arranged neatly. Next to the tray, a halved roasted sweet potato showing its bright orange flesh, a small piece of cooked pink salmon fillet flaking apart, a wooden rolling pin, a small ceramic bowl with rolled oats, and fresh parsley sprigs. A small linen napkin in soft rose peeks under the tray.',
  composition: 'Tray centered-left at ~45% of the frame, sweet potato and salmon arranged on the lower third, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle', 'confetti'],
  notes: 'Featured image auto-générée pour l\'article recette-friandises-saumon-patate-douce-chien le 2026-05-19.',
}

const ART_COMPRENDRE_ETIQUETTE_PATEE_CHIEN_V2: ImageSlot = {
  id: 'art-comprendre-etiquette-patee-chien-v2',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a small open round metal can of unbranded wet dog food with rich glossy brown pâté texture visible from above, a shallow off-white ceramic dog bowl beside it holding a smooth portion of brown wet food, a small wooden spoon, and a few fresh ingredients (a small piece of pink raw beef, a few green peas, a parsley sprig, two cooked carrot slices). Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations in flat color, pill rose and amber accents, contour #1A1109.',
  composition: 'Can and bowl centered-left at ~45% of the frame, ingredients arranged on the lower third, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article comprendre-etiquette-patee-chien le 2026-05-21.',
}

const ART_CHIEN_PEUT_MANGER_COURGETTE: ImageSlot = {
  id: 'art-chien-peut-manger-courgette',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with neatly cut bright-green zucchini rounds, a whole long green zucchini lying horizontally beside the bowl with one end sliced into rounds, a small wooden cutting board with zucchini cubes, a halved zucchini showing tender pale-green seeds, and a few fresh basil and parsley leaves scattered. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109, palette dominated by cream #FAFAF8 with pill-green #C2F0D5 accents and a hint of amber #FFE8B5.',
  composition: 'Bowl and zucchini centered-left at ~50% of the frame, ingredients arranged on the lower third, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article chien-peut-manger-courgette le 2026-05-24.',
}

const ART_OMEGA_3_CHIEN_COMPARATIF_SOURCES_V4: ImageSlot = {
  id: 'art-omega-3-chien-comparatif-sources-v4',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: four omega-3 sources for dogs in a soft diagonal — a small amber glass dropper bottle of golden salmon oil with a wooden spoon and a single drop, a small clear glass jar of soft ruby-red krill oil softgel capsules, a small white ceramic ramekin with deep-green microalgae powder and a tiny dried green algae leaf, an open round metal tin of small whole silver sardines with one sardine resting on the linen. A halved lemon wedge and a sprig of fresh dill garnish the composition. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations in flat color, contour #1A1109. Palette: cream #FAFAF8 dominant, pill-green #C2F0D5 on the algae, soft amber #FFE8B5 highlights on the salmon oil and sardine tin, gentle rose #FFD6E3 hint on a small linen napkin.',
  composition: 'Items centered-left in a diagonal flow at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article omega-3-chien-comparatif-sources le 2026-05-25.',
}

const ART_AVIS_FRANKLIN_LIGHT_DINDE_PATATE_DOUCE_EPINARDS: ImageSlot = {
  id: 'art-avis-franklin-light-dinde-patate-douce-epinards',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with crunchy light-amber kibble, a few kibble pieces scattered around. Next to it, fresh ingredients evoking the recipe — a small piece of cooked turkey breast sliced pale pink, a halved roasted sweet potato showing bright orange flesh, a small bunch of fresh dark-green spinach leaves arranged loosely, a small wooden scoop with a few kibble pieces, and a tiny linen napkin in soft blue tucked under the bowl. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, pill-green #C2F0D5 on the spinach, soft amber #FFE8B5 on the kibble and sweet potato, gentle blue #C8DCFF hint on the napkin.',
  composition: 'Bowl and ingredients centered-left at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article avis-franklin-light-dinde-patate-douce-epinards le 2026-05-25.',
}

const ART_AVIS_DOG_CHEF_CROQUETTES_CANARD_FRAIS: ImageSlot = {
  id: 'art-avis-dog-chef-croquettes-canard-frais',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with crunchy reddish-brown duck kibble, a few kibble pieces scattered around. Next to it, fresh ingredients evoking the recipe — a small piece of fresh raw duck breast (skin side up, pinkish-red), a halved roasted sweet potato showing bright orange flesh, a small handful of green peas, a few buckwheat grains, a small wooden cutting board, a tiny linen napkin in soft rose tucked under the bowl. A small sprig of fresh nettle leaves and a few cranberries as accents. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, soft amber #FFE8B5 on the kibble and sweet potato, gentle rose #FFD6E3 on the napkin and duck meat, pill-green #C2F0D5 on the peas and nettle.',
  composition: 'Bowl and ingredients centered-left at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article avis-dog-chef-croquettes-canard-frais le 2026-05-25.',
}

const ART_AVIS_FIDELIS_MENUS_FRAIS_CHIEN_BOCAUX_V2: ImageSlot = {
  id: 'art-avis-fidelis-menus-frais-chien-bocaux-v2',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a signature clear glass mason jar with metal clip lid, filled with chunky fresh dog meal showing pink-white cooked turkey, bright orange sweet potato cubes, green peas, dark green spinach leaves — jar slightly tilted to reveal colorful contents. Beside it, a shallow off-white ceramic dog bowl with a scoop of the meal, a small wooden spoon, a halved sweet potato, a few peas and spinach leaves. A tiny soft-rose linen napkin. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, gentle rose #FFD6E3 on the napkin, soft amber #FFE8B5 on the sweet potato and meal, pill-green #C2F0D5 on the peas and spinach.',
  composition: 'Glass jar and bowl centered-left at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article avis-fidelis-menus-frais-chien-bocaux le 2026-05-25.',
}

const ART_AVIS_DOGFY_DIET_REPAS_FRAIS_CHIEN: ImageSlot = {
  id: 'art-avis-dogfy-diet-repas-frais-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a small open vacuum-sealed portion sachet of fresh cooked dog food revealing chunky pieces of cooked pink-white chicken breast, bright orange carrot rounds and cubes, small green peas, and a hint of dark green pumpkin. Beside the sachet, a shallow off-white ceramic dog bowl with a generous scoop of the colorful fresh meal, a small wooden spoon, a halved fresh carrot, a small bunch of fresh parsley, and a tiny linen napkin in soft amber. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, soft amber #FFE8B5 on the carrot and napkin, gentle rose #FFD6E3 hint on the chicken meat, pill-green #C2F0D5 on the peas and parsley.',
  composition: 'Sachet and bowl centered-left at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article avis-dogfy-diet-repas-frais-chien le 2026-05-25.',
}

const ART_CHIEN_BARBECUE_SECURITE_ALIMENTS_EVITER: ImageSlot = {
  id: 'art-chien-barbecue-securite-aliments-eviter',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with a safe portion of plain grilled chicken pieces (light golden, unseasoned, no skin), garnished with a single fresh parsley sprig. Arranged in a soft diagonal arc around the bowl on the lower-right third: a single wooden barbecue skewer with a small piece of meat, one chipolata-style grilled sausage, a small grilled rib bone, a small whole brown onion, a tiny ceramic ramekin of dark barbecue sauce, and a halved garlic clove. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations in flat color, contour #1A1109. Palette: cream #FAFAF8 dominant, pill-green #C2F0D5 accents on the parsley and paw-print decoration, soft amber #FFE8B5 highlights on the grilled chicken and rib bone, very subtle rose #FFD6E3 hint on a small linen napkin tucked under the bowl.',
  composition: 'Bowl centered-left at ~45% of the frame, unsafe items arranged in a soft diagonal arc on the lower-right third, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article chien-barbecue-securite-aliments-eviter le 2026-05-27.',
}

const ART_FAUT_IL_REHYDRATER_CROQUETTES_CHIEN: ImageSlot = {
  id: 'art-faut-il-rehydrater-croquettes-chien-2',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with golden-amber dry kibble half-submerged in warm water with gentle steam rising, a small clear glass measuring jug of water beside it, a wooden spoon, and a few dry kibble pieces scattered on the lower third. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, pill rose #FFD6E3 accent, soft amber #FFE8B5 on the kibble.',
  composition: 'Bowl and jug centered-left at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article faut-il-rehydrater-croquettes-chien le 2026-05-30.',
}

const ART_CHIEN_PEUT_MANGER_PAIN: ImageSlot = {
  id: 'art-chien-peut-manger-pain',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a few slices and torn pieces of plain rustic white bread and a small chunk of baguette arranged loosely, beside a shallow off-white ceramic dog bowl. A curious medium dog with a cream-and-amber coat and soft floppy ears peeks gently into the frame from the upper-right corner, calm curious expression. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations in flat color, contour #1A1109. Palette: cream #FAFAF8 dominant, gentle rose #FFD6E3 accent, soft amber #FFE8B5 on the bread crust, hints of blue #C8DCFF and green #C2F0D5 on the drawn botanicals.',
  composition: 'Bread and bowl centered-left at ~45% of the frame, dog peeking from the upper-right but not dominating, 40%+ clean cream negative space upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, gentle catch-light in the dog eye, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article chien-peut-manger-pain le 2026-06-02.',
}

const ART_PSYLLIUM_CHIEN_BIENFAITS_DOSAGE: ImageSlot = {
  id: 'art-psyllium-chien-bienfaits-dosage',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a small off-white ceramic ramekin filled with pale beige psyllium husk powder, a wooden spoon beside it holding light tan psyllium husks, a small clear glass of water in which a translucent psyllium gel (mucilage) is forming with a few husks suspended, and a shallow off-white ceramic dog bowl with a scoop of kibble lightly dusted with psyllium powder. A few loose husks scattered on the lower third. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations in flat color, contour #1A1109. Palette: cream #FAFAF8 dominant, gentle rose #FFD6E3 accent on a small linen napkin, soft amber #FFE8B5 on the kibble, a hint of pill-green #C2F0D5 on a small drawn botanical leaf.',
  composition: 'Ramekin and bowl centered-left at ~50% of the frame, glass of gel upper-center, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article psyllium-chien-bienfaits-dosage le 2026-06-02.',
}

const ART_HUILE_OLIVE_CHIEN_BIENFAITS_DOSAGE: ImageSlot = {
  id: 'art-huile-olive-chien-bienfaits-dosage',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a small clear glass bottle of golden-green extra virgin olive oil with a cork stopper, beside a shallow off-white ceramic dog bowl with golden-amber kibble drizzled with olive oil, a small wooden spoon, two whole green olives with a small olive branch, and a tiny soft-amber linen napkin.',
  composition: 'Bottle and bowl centered-left at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article huile-olive-chien-bienfaits-dosage le 2026-06-02.',
}

const ART_RECETTE_BISCUITS_POTIRON_CHIEN: ImageSlot = {
  id: 'art-recette-biscuits-potiron-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a small rustic baking tray of freshly baked bone-shaped and round dog biscuits in a warm pumpkin amber color, a small off-white ceramic bowl of smooth bright-orange pumpkin purée, a halved small orange pumpkin showing flesh and seeds, a wooden spoon holding rolled oats, a scattering of rolled oats, one cinnamon stick and a few fresh parsley sprigs. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, soft amber #FFE8B5 on the pumpkin and biscuits, gentle rose #FFD6E3 on a small linen napkin, hints of green #C2F0D5 on drawn botanicals.',
  composition: 'Tray and pumpkin centered-left at ~50% of the frame, ingredients arranged on the lower third, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['bone', 'sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article recette-biscuits-potiron-chien le 2026-06-03.',
}

const ART_PROTEINES_CHIEN_BESOINS_QUALITE: ImageSlot = {
  id: 'art-proteines-chien-besoins-qualite',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with golden-amber dry kibble, surrounded by protein sources — one cracked brown egg with intact yolk, a small piece of fresh raw pink chicken breast, a small flaking pink salmon fillet, a few green peas, and a small wooden scoop with kibble. A soft-rose linen napkin tucked under the bowl. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations in flat color, contour #1A1109. Palette: cream #FAFAF8 dominant, gentle rose #FFD6E3 accents, soft amber #FFE8B5 on the kibble and egg yolk, pink hints on the meat and salmon, a touch of green #C2F0D5 on the peas.',
  composition: 'Bowl and protein sources centered-left at ~50% of the frame, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article proteines-chien-besoins-qualite le 2026-06-04.',
}

const ART_CROQUETTES_CHIOT_GRANDE_RACE: ImageSlot = {
  id: 'art-croquettes-chiot-grande-race',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with large golden-amber triangular kibble (grande race size, approximately 12-15mm), a small wooden scoop beside the bowl holding a few large kibble pieces, a few loose kibble pieces scattered on the lower third. A young large-breed puppy (Labrador Retriever, approximately 8-10 weeks old, golden coat, big round puppy head, oversized paws) peeks curiously into the frame from the upper-right corner with a calm playful expression.',
  composition: 'Bowl and wooden scoop centered-left at approximately 45% of the frame, large kibble scattered on lower third, puppy peeking from the upper-right corner but not dominating the frame, 40%+ clean cream negative space on the upper-right area for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, gentle catch-light in the puppy eyes, shallow depth of field, soft creamy bokeh background.',
  decorations: ['paw-print', 'bone', 'sparkle'],
  notes: "Featured image auto-générée pour l'article croquettes-chiot-grande-race le 2026-06-05.",
}

const ART_CHIEN_PEUT_MANGER_NOIX: ImageSlot = {
  id: 'art-chien-peut-manger-noix',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl with a few golden-amber kibble pieces beside various whole and cracked nuts — one cracked walnut (noix de Grenoble) showing its golden-amber kernel, 3 smooth ivory macadamia nuts, a small cluster of brown hazelnuts, 2 long natural almonds — loosely arranged. A curious medium dog with a cream-and-amber coat and soft floppy ears peeks gently from the upper-right corner, calm inquisitive expression. Small soft-rose linen napkin tucked under the bowl.',
  composition: 'Bowl and nuts centered-left at ~45% of the frame, dog peeking upper-right but not dominating, 40%+ clean cream negative space upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, gentle catch-light in the dog eye, shallow depth of field, soft creamy bokeh.',
  decorations: ['paw-print', 'sparkle'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-noix le 2026-06-08.",
}

const ART_CHIEN_PEUT_MANGER_LENTILLES: ImageSlot = {
  id: 'art-chien-peut-manger-lentilles',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with cooked green lentils and coral-red lentils, a wooden spoon beside the bowl, a small pile of dry red coral lentils on the lower-left, a few dry green lentils scattered, and a curious medium-sized dog with cream-and-amber coat and soft floppy ears peeking from the upper-right corner, calm inquisitive expression.',
  composition: 'Bowl and lentils centered-left at ~45% of the frame, dog peeking upper-right but not dominating, 40%+ clean cream negative space upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['food-bowl', 'sparkle'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-lentilles le 2026-06-09.",
}

const ART_RECETTE_POULET_SECHE_CHIEN: ImageSlot = {
  id: 'art-recette-poulet-seche-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: golden-brown homemade dried chicken strips (jerky) arranged in a loose artful pile on a warm cream wooden cutting board, a fresh raw chicken breast fillet visible to the side. Warm natural daylight from upper-left, shallow depth of field, strips and board sharp, background cream soft bokeh.',
  composition:
    'Chicken jerky strips occupying center-left two-thirds of the frame, clean cream negative space on the right third for editorial text overlay. Rule of thirds. Background soft cream bokeh. 40%+ negative cream space.',
  decorations: ['food-bowl', 'sparkle'],
  notes: 'Featured image auto-générée pour l\'article recette-poulet-seche-chien le 2026-06-10.',
}

const ART_CHIEN_PEUT_MANGER_KIWI: ImageSlot = {
  id: 'art-chien-peut-manger-kiwi',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: two ripe green kiwis, one sliced in half revealing bright green flesh and black seeds, one whole kiwi, a shallow off-white ceramic dog bowl with small diced kiwi pieces. A curious medium dog with cream-and-amber coat and soft floppy ears peeks gently into the frame from the upper-right corner, calm inquisitive expression. Small soft-rose linen napkin tucked under the bowl.',
  composition:
    'Kiwis and bowl centered-left at ~45% of the frame, dog peeking upper-right but not dominating, 40%+ clean cream negative space upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, gentle catch-light in the dog eye, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'food-bowl'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-kiwi le 2026-06-11.",
}

const ART_RECETTE_FRIANDISES_FOIE_SECHE_CHIEN: ImageSlot = {
  id: 'art-recette-friandises-foie-seche-chien-2',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm wood cutting board: sliced raw beef liver (deep burgundy-red) beside a small pile of golden-brown dried liver dog treats, a shallow off-white ceramic bowl filled with treats, a fresh parsley sprig, a small linen napkin in soft rose. A curious medium dog with cream-and-amber coat and soft floppy ears appears blurred in the upper-right background.',
  composition:
    'Cutting board lower-left at ~50% of frame, treats and bowl centered, clean cream negative space upper-right (40%+). Natural side lighting from left, warm ambient light.',
  decorations: ['food-bowl', 'bone'],
  notes: 'Featured image auto-générée pour l\'article recette-friandises-foie-seche-chien le 2026-06-12.',
}

const ART_MEILLEURES_CROQUETTES_CHIEN_SENIOR: ImageSlot = {
  id: 'art-meilleures-croquettes-chien-senior',
  group: 'articles',
  ratio: '4:3',
  tone: 'blue',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: three small shallow ceramic dog bowls in a diagonal arrangement, each filled with dry golden-amber kibble of slightly different hues (representing different senior dog food brands). A vintage magnifying glass leans against the central bowl. A silver-muzzled medium dog with gentle wise expression and gray fur around the snout sits upright on the right side looking at the bowls with calm dignified expression. Hand-drawn gouache checklist icon and nutrition labels float in the upper-left corner.',
  composition: 'Three bowls diagonal centered-left, senior dog on the right, 40%+ clean cream negative space upper-right for editorial title overlay. Pill-blue #C8DCFF accent on a folded linen napkin.',
  decorations: ['sparkle', 'paw-print'],
  notes: 'Featured image auto-générée pour l\'article meilleures-croquettes-chien-senior le 2026-06-13.',
}

const ART_CHIEN_PEUT_MANGER_AVOINE: ImageSlot = {
  id: 'art-chien-peut-manger-avoine',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial flat-lay still-life on warm cream linen: a small ceramic bowl overflowing with natural rolled oats (cream-colored oat flakes), with a few loose oat grains scattered around it, and a clean empty white dog bowl slightly behind. Warm golden morning daylight from upper-left, 85mm editorial photography feel.',
  composition:
    'Oat bowl centered-left, dog bowl slightly behind right, oat grains scattered in foreground. Clean cream negative space on the right half (40%+) for editorial title overlay. Rule of thirds.',
  decorations: ['food-bowl', 'sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-avoine le 2026-06-14.",
}

const ART_ADDITIFS_CROQUETTES_CHIEN_CONSERVATEURS_COLORANTS: ImageSlot = {
  id: 'art-additifs-croquettes-chien-conservateurs-colorants',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay still-life on warm cream linen: a shallow off-white ceramic dog bowl filled with golden-amber dry kibble, a vintage magnifying glass with a brass frame leaning against the bowl, a small amber glass dropper bottle of golden tocopherol oil beside a wooden spoon, a fresh rosemary sprig as a natural preservative emblem, a small white ceramic ramekin with pale golden tocopherol capsules, scattered kibble pieces on the lower third, soft-green linen napkin tucked under the bowl.',
  composition:
    'Bowl and magnifying glass centered-left at approximately 45% of the frame, dropper bottle and rosemary arranged on the right third, 40%+ clean cream negative space on the upper-right for editorial title overlay. Rule-of-thirds, soft natural daylight from upper-left, shallow depth of field, soft creamy bokeh.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article additifs-croquettes-chien-conservateurs-colorants le 2026-06-15.",
}

const ART_CHIEN_PEUT_MANGER_MELON: ImageSlot = {
  id: 'art-chien-peut-manger-melon',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A medium-sized dog with warm tan fur and floppy ears gently sniffing a large fresh cantaloupe melon slice showing bright orange flesh on a cream surface, seeds removed; calm curious expression, slightly tilted head, warm natural studio daylight from upper left, mixed-media editorial style.',
  composition:
    'Melon slice center-left of frame, dog muzzle and curious eyes at right third, 40%+ cream negative space at top and right edge for editorial text overlay; shallow depth of field, melon and dog face crisp, background soft cream bokeh.',
  decorations: ['sparkle', 'confetti'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-melon le 2026-06-16.",
}

const ART_CHIEN_MANGE_XYLITOL_URGENCE: ImageSlot = {
  id: 'art-chien-mange-xylitol-urgence',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream tabletop editorial scene: a curious tan dog with floppy ears leans in from the right sniffing an open blister pack of small white sugar-free chewing-gum pellets that has spilled onto a cream linen surface, beside a small open glass jar of peanut butter, mixed-media editorial style, soft natural daylight from upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; dog and spilled pellets centre-right, peanut butter jar on the left, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article chien-mange-xylitol-urgence le 2026-06-17.",
}

const ART_CHARDON_MARIE_CHIEN_BIENFAITS_DOSAGE: ImageSlot = {
  id: 'art-chardon-marie-chien-bienfaits-dosage',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream linen tabletop editorial scene: a fresh sprig of milk thistle with its spiky purple flower and a small pile of seeds rest beside a plain cream ceramic bowl, while a calm friendly tan dog with soft floppy ears leans in from the right and sniffs toward the bowl; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; milk thistle and seeds lower-left, bowl centre, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article chardon-marie-chien-bienfaits-dosage le 2026-06-19.",
}

const ART_CHIEN_TOUJOURS_FAIM_CAUSES_SOLUTIONS: ImageSlot = {
  id: 'art-chien-toujours-faim-causes-solutions',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream kitchen-floor editorial scene: a calm friendly tan retriever-type dog lies and gazes eagerly at an empty cream ceramic bowl, tongue slightly out, with a small pile of fresh green beans and courgette slices and a few stray kibble beside the bowl; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream kitchen scene fill the entire frame edge-to-edge, reaching all four edges; dog upper-right, empty bowl lower-centre, green vegetables lower-left; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article chien-toujours-faim-causes-solutions le 2026-06-20.",
}

const ART_CHIEN_PEUT_MANGER_CAROTTES: ImageSlot = {
  id: 'art-chien-peut-manger-carottes',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream linen tabletop editorial scene: a shallow off-white ceramic dog bowl filled with bright-orange carrot rounds sits centre-left, two whole fresh carrots with leafy green tops lie beside it, and a small wooden cutting board holds a few orange carrot sticks; a calm friendly tan-and-cream dog leans in from the right and sniffs gently toward the bowl; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; carrots and cutting board lower-left, bowl of carrot rounds centre, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-carottes le 2026-06-21.",
}

const ART_CROQUETTES_A_VOLONTE_OU_RATIONNEES: ImageSlot = {
  id: 'art-croquettes-a-volonte-ou-rationnees',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream kitchen-counter editorial scene about portioning dog food: a shallow off-white ceramic dog bowl holds a neat measured portion of brown kibble centre, a small kitchen scale with a scoop of kibble sits centre-left, a calm friendly tan-and-cream dog looks toward the bowl from the right, and a few stray kibble pieces rest on the counter in the foreground; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream kitchen scene fill the entire frame edge-to-edge, reaching all four edges; kitchen scale centre-left, bowl of kibble centre, dog head upper-right, stray kibble lower foreground; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article croquettes-a-volonte-ou-rationnees le 2026-06-22.",
}

const ART_RECETTE_PATEE_MAISON_POULET_CHIEN: ImageSlot = {
  id: 'art-recette-patee-maison-poulet-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay on warm cream linen: a warm cream ceramic bowl holding a freshly made homemade dog meal — cooked shredded chicken breast, a portion of fluffy white rice, steamed green courgette slices and green beans, with a small drizzle of golden oil — a wooden spoon resting beside, a few green bean pods and a sprig of green herb around the bowl. Mixed-media editorial style: lifestyle photo with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, soft rose #FFD6E3 accent, hints of amber #FFE8B5 and blue #C8DCFF on drawn confetti, green #C2F0D5 on the vegetables.',
  composition: 'Full-bleed: the bowl of food and the warm cream linen scene fill the entire frame edge-to-edge, reaching all four edges; bowl centred, wooden spoon lower-right, ingredient cues scattered around; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print', 'confetti'],
  notes: "Featured image auto-générée pour l'article recette-patee-maison-poulet-chien le 2026-06-23.",
}

const ART_CHIEN_PEUT_MANGER_POMME: ImageSlot = {
  id: 'art-chien-peut-manger-pomme',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream editorial scene about apples for dogs: a few fresh red apples and one apple cut into clean wedges on a cream surface, with a calm curious tan-and-cream medium dog leaning in from the right to sniff the apple slices; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; whole apples lower-left, cut apple wedges centre, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['paw-print', 'sparkle'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-pomme le 2026-06-24.",
}

const ART_GAMELLE_SURELEVEE_CHIEN: ImageSlot = {
  id: 'art-gamelle-surelevee-chien-v2',
  group: 'articles',
  ratio: '3:2',
  tone: 'green',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial lifestyle photo: a calm German Shepherd standing in three-quarter view beside a raised wooden dog-feeder stand holding two stainless steel bowls at chest height, in a bright warm cream home interior, soft natural daylight from the upper-left, calm curious expression. Mixed-media editorial style with small hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, green #C2F0D5 accent on a drawn paw print, amber #FFE8B5 on a small sparkle.',
  composition:
    'Full-bleed: the dog and the cream interior scene fill the entire frame edge-to-edge, reaching all four edges; dog centre-right, raised wooden feeder lower-left, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['paw-print', 'sparkle'],
  notes: "Featured image auto-générée pour l'article gamelle-surelevee-chien le 2026-06-25.",
}

const ART_CHIEN_PEUT_MANGER_THON: ImageSlot = {
  id: 'art-chien-peut-manger-thon',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream tabletop editorial scene about tuna for dogs: a small open tin of plain tuna in water and a light off-white ceramic bowl holding flaked tuna sit on a pale cream surface, while a calm friendly curious tan-and-cream medium dog leans in from the right to sniff toward the bowl; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; ceramic bowl of flaked tuna centre-left, open tin lower-centre, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-thon le 2026-06-30.",
}

const ART_FIBRES_ALIMENTAIRES_CHIEN_ROLE_SOURCES_DOSAGE: ImageSlot = {
  id: 'art-fibres-alimentaires-chien-role-sources-dosage',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream tabletop editorial scene about dietary fibre for dogs: a light off-white ceramic bowl holds fibre-rich foods — cubes of cooked pumpkin, grated carrot, a small heap of psyllium husk and a spoon of beet pulp — on a pale cream surface, while a calm friendly curious tan-and-cream medium dog leans in from the right to sniff toward the bowl; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; ceramic bowl of fibre-rich food centre-left, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['paw-print', 'sparkle'],
  notes: "Featured image auto-générée pour l'article fibres-alimentaires-chien-role-sources-dosage le 2026-07-01.",
}

const ART_CHOISIR_TAILLE_CROQUETTES_CHIEN: ImageSlot = {
  id: 'art-choisir-taille-croquettes-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial lifestyle food photography on a warm cream tabletop: a cream ceramic dog bowl filled with dry kibble, with three separate loose piles of kibble beside it sorted clearly by size — tiny 8mm, medium 15mm and large 25mm — so the size difference reads at a glance; a light-coated cream-and-tan dog leans in from the right to sniff the bowl; soft natural daylight from the upper-left, shallow depth of field.',
  composition:
    'Full-bleed: the photographic scene fills the entire frame edge-to-edge, cream bowl centre with the three kibble-size piles across the lower third and the dog head upper-right; soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin.',
  decorations: ['paw-print', 'sparkle'],
  notes: "Featured image auto-générée pour l'article choisir-taille-croquettes-chien le 2026-07-02.",
}

const ART_RECETTE_FRIANDISES_BANANE_AVOINE_CHIEN: ImageSlot = {
  id: 'art-recette-friandises-banane-avoine-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media still-life on a warm cream tabletop about homemade banana-and-oat dog treats: a light off-white ceramic bowl of golden-brown baked bone-shaped biscuits, a ripe spotted banana partly peeled, a small heap of rolled oats on a wooden spoon and one cracked egg, while a calm friendly curious tan-and-cream medium dog leans in from the upper-right to sniff toward the biscuits; soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; biscuit bowl lower-centre-left, banana and oats across the lower third, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['paw-print', 'sparkle'],
  notes: "Featured image auto-générée pour l'article recette-friandises-banane-avoine-chien le 2026-07-03.",
}

const ART_NOURRITURE_BRAQUE_DE_WEIMAR: ImageSlot = {
  id: 'art-nourriture-braque-de-weimar',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A chest-up portrait of a Weimaraner (Braque de Weimar) dog: sleek short silver-grey mouse-grey coat, long refined muzzle, long velvety high-set ears folded down beside the head, striking amber-to-blue-grey eyes, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight three-quarter angle, head-and-shoulders framing.',
  composition:
    'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, reaching all four edges; dog framed head-and-shoulders slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream column or text margin.',
  decorations: ['party-hat', 'sparkle'],
  notes: "Featured image auto-generee pour l'article nourriture-braque-de-weimar le 2026-07-04.",
}

const ART_CHIEN_PEUT_MANGER_PRUNES: ImageSlot = {
  id: 'art-chien-peut-manger-prunes',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream studio tabletop editorial scene about plums for dogs: a small pile of fresh purple-red plums with one plum cut in half showing amber flesh and its removed stone set aside, while a calm friendly curious beagle-type dog leans in from the right to gently sniff toward the fruit; mixed-media editorial style, soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; whole plums and the halved plum lower-left, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'confetti'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-prunes le 2026-07-05.",
}

const ART_MEILLEURES_CROQUETTES_PETIT_CHIEN: ImageSlot = {
  id: 'art-meilleures-croquettes-petit-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'blue',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm cream tabletop editorial scene about kibble for small dogs: a small light-cream ceramic dog bowl filled with tiny 8mm kibble, a small wooden scoop holding a little pile of tiny kibble beside it, while a calm friendly curious Yorkshire-terrier-type small dog with silky tan-and-grey coat and perky ears leans in from the upper-right to sniff toward the bowl; mixed-media editorial style, soft natural daylight from the upper-left, gentle catch-light in the eyes.',
  composition:
    'Full-bleed: the small dog and the cream tabletop scene fill the entire frame edge-to-edge, reaching all four edges; bowl of tiny kibble centre-left, wooden scoop lower-right, dog head upper-right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article meilleures-croquettes-petit-chien le 2026-07-06.",
}

const ART_RECETTE_BISCUITS_SARDINE_CHIEN: ImageSlot = {
  id: 'art-recette-biscuits-sardine-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    "Plateau de cuisson en bois avec biscuits maison dorés en forme d'os et de poisson, boîte de sardines ouverte, bol de flocons d'avoine et œuf, cuisine crème, lumière naturelle douce",
  composition:
    'Full-bleed : la scène photographique remplit tout le cadre bord à bord, plateau décentré règle des tiers, bokeh crème photographique réparti sur les quatre bords, aucune zone de texte ni marge réservée',
  decorations: ['bone', 'sparkle', 'confetti'],
  notes: "Featured image auto-générée pour l'article recette-biscuits-sardine-chien le 2026-07-11.",
}

const ART_RECETTE_FRIANDISES_EDUCATION_CHIEN: ImageSlot = {
  id: 'art-recette-friandises-education-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay about homemade dog training treats: a parchment-lined baking tray covered with tiny golden-baked soft treat cubes, a small speckled ceramic bowl holding a handful of the same mini-cubes, a few scattered cubes, a little bowl of rice flour and a brown egg on a warm cream linen tabletop; soft natural daylight from the upper-left.',
  composition:
    'Full-bleed: the tray and the cream linen scene fill the entire frame edge-to-edge, reaching all four edges; tray off-centre left per rule-of-thirds, bowl of cubes centre-right; shallow depth of field with soft cream photographic linen texture spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['bone', 'confetti', 'sparkle'],
  notes: "Featured image auto-générée pour l'article recette-friandises-education-chien le 2026-07-13.",
}

const ART_FRIANDISES_RECOMPENSE_CHIEN: ImageSlot = {
  id: 'art-friandises-recompense-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  subject:
    'Editorial mixed-media scene about rewarding a dog with treats during training: a happy medium-sized dog sitting attentively on a park path, looking up at a hand offering a tiny treat; treat pouch and a bowl of meat cubes, apple and courgette in the foreground.',
  composition: 'Full-bleed, dog off-centre right, pouch and bowl lower-left, shallow depth of field.',
  decorations: ['bone', 'sparkle'],
  notes: "Couverture de l'article friandises-recompense-chien, 2026-12-13.",
}

const ART_PICA_CHIEN_CAUSES_SOLUTIONS: ImageSlot = {
  id: 'art-pica-chien-causes-solutions',
  group: 'articles',
  ratio: '3:2',
  tone: 'blue',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A young curious beagle lying on a warm cream studio floor, head tilted, nose lowered toward a small cluster of smooth grey pebbles, a short wooden stick and a folded grey sock in front of its paws, inspecting without eating; soft natural daylight from upper-left.',
  composition:
    'Full-bleed: the dog and the cream studio scene fill the entire frame edge-to-edge, dog off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
  decorations: ['paw-print', 'sparkle', 'confetti'],
  notes: "Featured image auto-générée pour l'article pica-chien-causes-solutions le 2026-07-14.",
}

const ART_RECETTE_FRIANDISES_DENTAIRES_MAISON_CHIEN: ImageSlot = {
  id: 'art-recette-friandises-dentaires-maison-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A warm editorial lifestyle photo of a happy golden retriever chewing a homemade dental treat biscuit stick, with fresh carrot sticks, celery stalks and sprigs of parsley scattered on a light wooden cutting board in the foreground, a few baked bone-shaped biscuits piled in a cream ceramic bowl nearby, natural warm daylight from the side, soft film grain, shallow depth of field.',
  composition:
    'Full-bleed: the dog, the cutting board, the biscuits and the vegetables fill the entire frame edge-to-edge, touching all four borders; subject placed slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or margin for text.',
  decorations: ['bone', 'confetti'],
  notes:
    "Featured image auto-générée pour l'article recette-friandises-dentaires-maison-chien le 2026-08-02.",
}

const ART_RECETTE_PATEE_MAISON_POISSON_CHIEN: ImageSlot = {
  id: 'art-recette-patee-maison-poisson-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media flat-lay on warm cream linen: a warm cream ceramic bowl holding a freshly made homemade fish pâté for dogs — flaked white fish and pink salmon, cooked rice, steamed diced carrot and spinach, with a light drizzle of oil, a few whole sardines, a lemon half and fresh dill sprigs arranged beside the bowl, a small linen napkin tucked under it. A curious light-golden dog leans into the frame from the upper-right, sniffing toward the bowl. Style: mixed-media editorial — photo lifestyle combined with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, soft rose #FFD6E3 and amber #FFE8B5 sparkle accents, gentle blue #C8DCFF hint on a drawn paw print.',
  composition: 'Full-bleed: the bowl of food and the warm cream linen scene fill the entire frame edge-to-edge, reaching all four edges; bowl centred-left, dog upper-right, sardines and lemon lower-left, soft cream photographic bokeh spread across the whole frame; no reserved blank cream band or text margin.',
  decorations: ['paw-print', 'sparkle', 'confetti'],
  notes: "Featured image auto-générée pour l'article recette-patee-maison-poisson-chien le 2026-08-11.",
}

const ART_RECETTE_PATEE_MAISON_BOEUF_CHIEN: ImageSlot = {
  id: 'art-recette-patee-maison-boeuf-chien',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial lifestyle photo in a warm home kitchen: a rustic ceramic bowl freshly filled with homemade lean ground beef, cooked white rice and steamed courgette and green beans, sitting on a wooden countertop, with a calm curious golden retriever-type dog sitting just behind the bowl looking at camera, one paw resting on the counter edge, soft natural window light from the upper-left, cream cabinets in the background. Style: mixed-media editorial — photo lifestyle combined with hand-drawn gouache decorations, contour #1A1109.',
  composition:
    'Full-bleed: the kitchen counter, bowl of food and dog fill the entire frame edge-to-edge, touching all four borders; bowl in the lower third, dog head-shoulders in the upper two-thirds, soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or margin for text.',
  decorations: ['bone', 'sparkle'],
  notes:
    "Featured image auto-générée pour l'article recette-patee-maison-boeuf-chien le 2026-08-13.",
}

const ART_NOURRITURE_COTON_DE_TULEAR: ImageSlot = {
  id: 'art-nourriture-coton-de-tulear',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A chest-up portrait of a Coton de Tuléar dog: fluffy soft pure white cotton-like coat, dark round expressive eyes, small black nose, drop ears covered in long white fur framing the face, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight three-quarter angle, head-and-shoulders framing. Mixed-media editorial: photographic breed portrait combined with a hand-drawn gouache party hat in pill amber, contour #1A1109, palette cream #FAFAF8 dominant.',
  composition:
    'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-and-shoulders slightly off-centre per rule-of-thirds, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['party-hat', 'sparkle'],
  notes: "Featured image auto-générée pour l'article nourriture-coton-de-tulear le 2026-08-20.",
}

const ART_NOURRITURE_MALAMUTE_ALASKA: ImageSlot = {
  id: 'art-nourriture-malamute-alaska',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'A chest-up portrait of an Alaskan Malamute dog: thick plush double coat, classic wolf-grey and white coloring with a distinctive facial mask over the eyes and a white blaze down the muzzle, erect triangular ears held alert, warm brown almond-shaped eyes, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight three-quarter angle, head-and-shoulders framing. Mixed-media editorial: photographic breed portrait combined with a hand-drawn gouache party hat in pill amber, contour #1A1109, palette cream #FAFAF8 dominant.',
  composition:
    'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-and-shoulders slightly off-centre per rule-of-thirds, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['party-hat'],
  notes: "Featured image auto-générée pour l'article nourriture-malamute-alaska le 2026-08-22.",
}

const ART_CHUTE_POILS_CHIEN_CAUSES_ALIMENTATION: ImageSlot = {
  id: 'art-chute-poils-chien-causes-alimentation',
  group: 'articles',
  ratio: '3:2',
  tone: 'amber',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial lifestyle photo of a fluffy Golden Retriever type dog being brushed at home, calm and content, loose fur tufts drifting in the air near a slicker brush held by an unseen hand, warm cream domestic interior with wooden floor and soft window light. Mixed-media editorial: photographic lifestyle scene combined with a hand-drawn gouache sparkle near the floating fur and a hand-drawn paw print stamped on the floor, contour #1A1109, palette cream #FAFAF8 dominant with rose and amber accents.',
  composition:
    'Full-bleed: the domestic scene fills the entire frame edge-to-edge, dog and brushing hand slightly off-centre per rule-of-thirds, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article chute-poils-chien-causes-alimentation le 2026-09-10.",
}

const ART_CHIEN_PEUT_MANGER_CANNELLE: ImageSlot = {
  id: 'art-chien-peut-manger-cannelle',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media lifestyle photograph: a curious tan-and-black crossbreed dog with perked ears sits attentively beside a small rustic wooden bowl filled with cinnamon sticks and a light dusting of ground cinnamon powder, on a warm wooden kitchen counter with soft cream cabinetry behind, natural daylight from the upper-left. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, rose #FFD6E3 and amber #FFE8B5 confetti, amber sparkle near the cinnamon bowl.',
  composition:
    'Full-bleed: the dog, the cinnamon bowl and the kitchen counter scene fill the entire frame edge-to-edge, dog framed right-of-centre per rule-of-thirds, cinnamon bowl in the foreground lower-left at muzzle level, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['confetti', 'sparkle'],
  notes: "Featured image auto-générée pour l'article chien-peut-manger-cannelle le 2026-09-21.",
}

const ART_COMMENT_NOURRIR_CHIEN_SANS_DENTS: ImageSlot = {
  id: 'art-comment-nourrir-chien-sans-dents',
  group: 'articles',
  ratio: '3:2',
  tone: 'rose',
  imageReady: true,
  ext: 'jpeg',
  subject:
    'Editorial mixed-media lifestyle photograph: a senior cream-and-tan medium-size dog with a greying muzzle eats softened kibble soaking in warm water from a simple ceramic bowl, close three-quarter angle, warm natural side light, cozy kitchen-adjacent interior with soft cream tones. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, pastel steam-swirl sparkle in rose #FFD6E3 and blue #C8DCFF rising from the bowl, a small green #C2F0D5 paw print and a blue/rose bone doodle, orange #E8622A tiny punctual accent.',
  composition:
    'Full-bleed: the dog and bowl scene fill the entire frame edge-to-edge, dog framed left-of-centre per rule-of-thirds, bowl in the lower-left foreground, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
  decorations: ['bone', 'sparkle', 'paw-print'],
  notes: "Featured image auto-générée pour l'article comment-nourrir-chien-sans-dents le 2026-09-22.",
}

// ============================================================
// GROUPE D — SOCIAL / OG (1 slot)
// ============================================================

const OG_DEFAULT: ImageSlot = {
  id: 'og-default',
  group: 'social',
  ratio: '1.91:1',
  tone: 'cream',
  imageReady: true,
  subject:
    'A happy dog with a party hat sitting next to a bowl of food on warm cream backdrop, editorial composition with lots of clean space for title overlay.',
  composition:
    'Dog and bowl centered-right, large clean cream space on left half for title.',
  decorations: ['party-hat', 'confetti', 'sparkle'],
  notes:
    'Open Graph / social share default — becomes the face of the brand on every shared link.',
}

// ============================================================
// EXPORT
// ============================================================

export const imageSlots: readonly ImageSlot[] = [
  // Home (10)
  HOME_HERO,
  BRAND_FRANKLIN,
  BRAND_ELMUT,
  BRAND_DOG_CHEF,
  BREED_LABRADOR,
  BREED_GOLDEN,
  BREED_BOULEDOGUE,
  BREED_BERGER_AUSTRALIEN,
  BREED_CHIHUAHUA,
  BREED_CAVALIER,
  // Breed fallback
  BREED_GENERIC,
  // Breed photos batch 2 (36)
  ...NEW_BREED_PHOTOS,
  // Categories (8)
  CAT_NUTRITION,
  CAT_SANTE,
  CAT_ALIMENTATION,
  CAT_COMPORTEMENT,
  CAT_ENQUETES,
  CAT_URGENCES,
  CAT_AVIS_MARQUES,
  CAT_PAR_RACE,
  // Pilots (5)
  ART_MALINOIS,
  ART_CROQUETTES_VS_FRAIS,
  ART_BARF,
  ART_BCS,
  ART_TRANSITION,
  // Featured per-article (auto-générés par la tâche planifiée)
  ART_RECETTE_BOUILLON_OS_MAISON_CHIEN,
  ART_CHIEN_PEUT_MANGER_BEURRE_DE_CACAHUETE,
  ART_TAPIS_DE_LECHAGE_CHIEN_GUIDE_UTILISATION_V2,
  ART_MYCOTOXINES_CROQUETTES_CHIEN_RISQUES_PREVENTION_V2,
  ART_RECETTE_FRIANDISES_SAUMON_PATATE_DOUCE_CHIEN,
  ART_COMPRENDRE_ETIQUETTE_PATEE_CHIEN_V2,
  ART_CHIEN_PEUT_MANGER_COURGETTE,
  ART_OMEGA_3_CHIEN_COMPARATIF_SOURCES_V4,
  ART_AVIS_FRANKLIN_LIGHT_DINDE_PATATE_DOUCE_EPINARDS,
  ART_AVIS_DOG_CHEF_CROQUETTES_CANARD_FRAIS,
  ART_AVIS_FIDELIS_MENUS_FRAIS_CHIEN_BOCAUX_V2,
  ART_AVIS_DOGFY_DIET_REPAS_FRAIS_CHIEN,
  ART_CHIEN_BARBECUE_SECURITE_ALIMENTS_EVITER,
  ART_FAUT_IL_REHYDRATER_CROQUETTES_CHIEN,
  ART_CHIEN_PEUT_MANGER_PAIN,
  ART_PSYLLIUM_CHIEN_BIENFAITS_DOSAGE,
  ART_HUILE_OLIVE_CHIEN_BIENFAITS_DOSAGE,
  ART_RECETTE_BISCUITS_POTIRON_CHIEN,
  ART_PROTEINES_CHIEN_BESOINS_QUALITE,
  ART_CROQUETTES_CHIOT_GRANDE_RACE,
  ART_CHIEN_PEUT_MANGER_NOIX,
  ART_CHIEN_PEUT_MANGER_LENTILLES,
  ART_RECETTE_POULET_SECHE_CHIEN,
  ART_CHIEN_PEUT_MANGER_KIWI,
  ART_RECETTE_FRIANDISES_FOIE_SECHE_CHIEN,
  ART_MEILLEURES_CROQUETTES_CHIEN_SENIOR,
  ART_CHIEN_PEUT_MANGER_AVOINE,
  ART_ADDITIFS_CROQUETTES_CHIEN_CONSERVATEURS_COLORANTS,
  ART_CHIEN_PEUT_MANGER_MELON,
  ART_CHIEN_MANGE_XYLITOL_URGENCE,
  ART_CHARDON_MARIE_CHIEN_BIENFAITS_DOSAGE,
  ART_CHIEN_TOUJOURS_FAIM_CAUSES_SOLUTIONS,
  ART_CHIEN_PEUT_MANGER_CAROTTES,
  ART_CROQUETTES_A_VOLONTE_OU_RATIONNEES,
  ART_RECETTE_PATEE_MAISON_POULET_CHIEN,
  ART_CHIEN_PEUT_MANGER_POMME,
  ART_GAMELLE_SURELEVEE_CHIEN,
  ART_RECETTE_PATATE_DOUCE_SECHEE_CHIEN,
  ART_CHIEN_PEUT_MANGER_HARICOTS_VERTS,
  ART_QUELLE_QUANTITE_PATEE_CHIEN_PAR_JOUR,
  ART_GLUCIDES_CROQUETTES_CHIEN,
  ART_CHIEN_PEUT_MANGER_THON,
  ART_FIBRES_ALIMENTAIRES_CHIEN_ROLE_SOURCES_DOSAGE,
  ART_CHOISIR_TAILLE_CROQUETTES_CHIEN,
  ART_RECETTE_FRIANDISES_BANANE_AVOINE_CHIEN,
  ART_NOURRITURE_BRAQUE_DE_WEIMAR,
  ART_CHIEN_PEUT_MANGER_PRUNES,
  ART_MEILLEURES_CROQUETTES_PETIT_CHIEN,
  ART_CHIEN_A_BU_EAU_DE_MER_QUE_FAIRE,
  ART_CONSERVER_PATEE_CHIEN_APRES_OUVERTURE,
  ART_CHIEN_PEUT_MANGER_PATES,
  ART_CHIEN_BOIT_BEAUCOUP_EAU_CAUSES,
  ART_RECETTE_BISCUITS_SARDINE_CHIEN,
  ART_NOURRITURE_AMERICAN_STAFFORDSHIRE_TERRIER,
  ART_RECETTE_FRIANDISES_EDUCATION_CHIEN,
  ART_FRIANDISES_RECOMPENSE_CHIEN,
  ART_PICA_CHIEN_CAUSES_SOLUTIONS,
  ART_RECETTE_FRIANDISES_DENTAIRES_MAISON_CHIEN,
  ART_RECETTE_PATEE_MAISON_POISSON_CHIEN,
  ART_RECETTE_PATEE_MAISON_BOEUF_CHIEN,
  ART_NOURRITURE_COTON_DE_TULEAR,
  ART_NOURRITURE_MALAMUTE_ALASKA,
  ART_COUP_DE_CHALEUR_CHIEN_SYMPTOMES_PREMIERS_GESTES,
  ART_RECETTE_PATEE_MAISON_AGNEAU_CHIEN,
  ART_RECETTE_FRIANDISES_MAISON_OCCUPER_CHIEN_RENTREE,
  ART_CHUTE_POILS_CHIEN_CAUSES_ALIMENTATION,
  ART_CHIEN_PEUT_MANGER_CANNELLE,
  ART_COMMENT_NOURRIR_CHIEN_SANS_DENTS,
  // Social (1)
  OG_DEFAULT,
] as const

export function getSlotById(id: string): ImageSlot | undefined {
  return imageSlots.find((s) => s.id === id)
}

export function getSlotsByGroup(group: ImageGroup): readonly ImageSlot[] {
  return imageSlots.filter((s) => s.group === group)
}
