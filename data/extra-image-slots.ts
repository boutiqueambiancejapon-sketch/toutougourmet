import type { ImageSlot } from '@/data/images-manifest'

/**
 * Slots d'image additionnels, déclarés hors du manifest principal
 * `data/images-manifest.ts`.
 *
 * Ce fichier existe parce que le manifest principal est devenu trop volumineux
 * pour être réécrit intégralement via l'API GitHub (limite de taille) par la
 * tâche planifiée `toutougourmet-daily-article`. Les nouveaux slots featured
 * générés par cette tâche sont donc ajoutés ici, en append sûr, plutôt qu'en
 * réécrivant le gros fichier.
 *
 * `getSlotById` du composant Illustration consulte ce registre en second
 * recours (après `data/images-manifest.ts`). La structure d'un slot est
 * strictement identique à celle d'un `ImageSlot` du manifest.
 */
export const EXTRA_IMAGE_SLOTS: readonly ImageSlot[] = [
  {
    id: 'art-avis-royal-canin-bichon-frise-adulte',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Bichon Frise (fluffy curly pure white coat, rounded powder-puff head, dark round eyes, black nose, plumed tail curled over the back) sitting on a light wooden floor in a bright living room, looking up attentively beside a plain white ceramic bowl filled with small brown kibble, a shallow glass water bowl next to it. Soft daylight. No package, no bag, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, dog and bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2027-01-02 pour l'article avis-royal-canin-bichon-frise-adulte.",
  },
  {
    id: 'art-chien-peut-manger-citron',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Shiba Inu (red and cream coat, small upright triangular ears, curled tail, fox-like face) sitting on a light wooden kitchen floor and sniffing with a slightly puzzled, wrinkled-nose expression a whole bright yellow lemon and a lemon cut in half lying on the floor in front of its paws, a plain stainless steel water bowl beside it. Soft morning daylight, bright clean kitchen. No package, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, dog and lemons filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the lemons or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2027-01-01 pour l'article chien-peut-manger-citron.",
  },
  {
    id: 'art-avis-royal-canin-berger-allemand-chiot',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy German Shepherd puppy about four months old (black and tan coat, large ears half upright, one ear still floppy, dark eyes) lying relaxed on a light wooden kitchen floor next to a plain stainless steel bowl filled with brown kibble, a few kibbles scattered in front of its paws. Soft morning daylight, bright clean kitchen. No bag, no package, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2027-01-01 pour l'article avis-royal-canin-berger-allemand-chiot.",
  },
  {
    id: 'art-chien-avion-repas-avant-vol',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Bichon Frise (fluffy white curly coat, round dark eyes, black nose) lying relaxed inside an open soft-sided grey pet travel carrier bag placed on a light wooden floor in front of a large window with a blurred white airplane on the tarmac outside, a small stainless steel water bowl and a few kibbles in a tiny dish next to the bag. Soft morning daylight. No logo, no brand name, no label, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, dog, carrier bag and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the bag or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-31 pour l'article chien-avion-repas-avant-vol.",
  },
  {
    id: 'art-chien-peut-manger-beurre',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Pembroke Welsh Corgi (red and white coat, large upright ears, fox-like face, short legs) sitting politely on a light wooden kitchen floor beside a low wooden kitchen bench, looking up with a hopeful expression at a small block of pale yellow butter on a plain white butter dish resting on the bench, a slice of bread next to it. Soft morning daylight, bright clean kitchen. No package, no wrapper, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, dog and bench filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the butter or the dish. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-30 pour l'article chien-peut-manger-beurre.",
  },
  {
    id: 'art-avis-royal-canin-x-small-adult',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult smooth-coat Chihuahua (fawn coat, large upright ears, round dark eyes, tiny delicate build) standing on a light wooden kitchen floor in front of a small shallow light-blue ceramic bowl filled with very tiny round brown kibble, leaning forward to sniff the kibble with a curious, well-behaved expression. Soft morning daylight, bright clean kitchen. No package, no bag, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-30 pour l'article avis-royal-canin-x-small-adult.",
  },
  {
    id: 'art-chien-galette-des-rois',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Cavalier King Charles Spaniel (Blenheim coat: chestnut and white, long silky feathered ears, large dark round eyes) sitting politely on a light wooden floor next to a low coffee table, looking up with a hopeful expression at a whole French galette des rois (round golden puff pastry with a scored leaf pattern on top) resting on a plain white plate, a simple gold paper crown lying flat beside the plate. Soft winter daylight, cosy living room. No humans, no text, no letters, no numbers, no logo.",
    composition:
      "Full frame, subject edge to edge, dog, table and galette filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the cake. Exactly 8 small confetti, only in the corners, and one small orange star, no text, no numbers, no humans.",
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-29 pour l'article chien-galette-des-rois.",
  },
  {
    id: 'art-avis-royal-canin-sterilised-medium',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Australian Shepherd (blue merle coat with white collar and copper points, medium build, natural bobbed tail, gentle amber eyes) sitting upright and patient in a bright kitchen in front of a simple light-blue ceramic bowl filled with small round brown kibble, looking up with a hopeful, well-behaved expression. Clean light wooden floor, soft morning daylight. No package, no bag, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-29 pour l'article avis-royal-canin-sterilised-medium.",
  },
  {
    id: 'art-os-a-macher-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Golden Retriever (golden wavy coat, feathered ears, gentle dark brown eyes) lying on a light wooden living-room floor, holding a natural deer antler chew between its front paws and gnawing gently on it, eyes half closed with contentment. Next to it on the floor lie a short olive wood chew stick and a dried beef chew. Soft afternoon daylight. No package, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, dog and chews filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the chews. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-28 pour l'article os-a-macher-chien.",
  },
  {
    id: 'art-avis-pro-plan-large-athletic-puppy-sensitive-digestion',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy Belgian Malinois puppy about five months old (short fawn coat with black mask and black-tipped ears, ears half erect, long athletic legs, gentle brown eyes) sitting calmly on a light wooden kitchen floor next to a simple pale blue ceramic bowl filled with brown dry kibble, looking at the viewer, soft morning daylight from a window. Mouth closed. No bag, no package, no label, no logo, no brand name, no writing, no numbers, no humans.",
    composition:
      "Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-28 pour l'article avis-pro-plan-large-athletic-puppy-sensitive-digestion.",
  },
  {
    id: 'art-chien-a-bu-alcool-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Whippet (short smooth fawn and white coat, slender build, folded rose ears, gentle dark eyes) lying calmly on a soft cream rug in a living room on New Year's Eve, looking at the viewer, with a low wooden side table behind it holding one closed green champagne bottle and two empty champagne flutes placed well out of the dog's reach, a few gold paper streamers on the floor, warm soft evening light. Mouth closed. No humans, no label, no logo, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and side table filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the bottle or the glasses. Exactly 8 small confetti, only in the corners, one small orange star, no text, no numbers, no humans.",
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-27 pour l'article chien-a-bu-alcool-urgence.",
  },
  {
    id: 'art-avis-royal-canin-medium-starter',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult female English Springer Spaniel (liver and white coat with ticking, long feathered floppy ears, gentle brown eyes) lying calmly on a soft light grey blanket on a light wooden floor, with three sleeping six-week-old English Springer Spaniel puppies (liver and white) curled against her belly, and one plain small stainless steel bowl of small brown kibble softened with a little water placed in front of her, the mother looking at the viewer with a soft closed-mouth expression, bright room with soft daylight. Mouths closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, mother dog, puppies and bowl filling the whole width, no empty band. Photographic dogs with no drawn lines at all on their bodies, no outline, no contour strokes on the dogs or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-27 pour l'article avis-royal-canin-medium-starter.",
  },
  {
    id: 'art-chien-peut-manger-quinoa',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Samoyed (fluffy pure white double coat, black lips curved in a soft closed-mouth smile, dark almond eyes, upright triangular ears, plumed tail curled over the back) sitting calmly on a light wooden kitchen floor beside one plain small ceramic bowl filled with cooked white quinoa grains, a small wooden spoon of cooked quinoa resting next to the bowl, looking at the viewer, in a bright kitchen with soft daylight. Mouth closed. No humans, no packaging, no logo, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-26 pour l'article chien-peut-manger-quinoa.",
  },
  {
    id: 'art-avis-acana-adult-small-breed',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult smooth-haired miniature Dachshund (teckel nain: short glossy red coat, long low body, short legs, long floppy ears, dark brown eyes) lying calmly on a light wooden kitchen floor beside one plain small stainless steel bowl filled with small brown kibble, looking at the viewer with a gentle closed-mouth expression, in a bright kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-26 pour l'article avis-acana-adult-small-breed.",
  },
  {
    id: 'art-avis-royal-canin-maxi-adulte',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult fawn Boxer (short glossy fawn coat, white chest blaze and white paws, black mask on the muzzle, natural ears, muscular athletic body) lying calmly on a light wooden kitchen floor beside one plain stainless steel bowl filled with large brown kibble, looking at the viewer with a gentle closed-mouth expression, in a bright kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-25 pour l'article avis-royal-canin-maxi-adulte.",
  },
  {
    id: 'art-croquettes-chien-moyen',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Beagle (tricolour short coat: black saddle, tan head and sides, white muzzle, chest, legs and white tail tip, long soft drooping ears, kind brown eyes, medium sturdy body) sitting calmly on a light wooden kitchen floor beside one plain stainless steel bowl filled with medium-sized brown kibble, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-24 pour l'article croquettes-chien-moyen.",
  },
  {
    id: 'art-avis-eukanuba-west-highland',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult West Highland White Terrier (bright white harsh double coat, short erect pointed ears, dark almond eyes, black nose, carrot-shaped tail, compact sturdy body) sitting calmly on a light wooden kitchen floor beside one plain white ceramic bowl filled with small brown kibble, looking at the viewer with a gentle closed-mouth expression, in a bright kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-24 pour l'article avis-eukanuba-west-highland.",
  },
  {
    id: 'art-avis-royal-canin-golden-retriever-chiot',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy Golden Retriever puppy about four months old (soft cream-gold fluffy coat, feathered ears, dark kind eyes, black nose, chunky paws) lying calmly on a light wooden kitchen floor beside one plain white ceramic bowl filled with small brown kibble, looking at the viewer with a gentle closed-mouth expression, in a bright kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-23 pour l'article avis-royal-canin-golden-retriever-chiot.",
  },
  {
    id: 'art-croquettes-grand-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Bernese Mountain Dog (bouvier bernois: tricolour coat, black body, rust legs and cheeks, white blaze and chest, broad head, dark kind eyes, large sturdy body) lying calmly on a light wooden kitchen floor beside one large plain stainless steel bowl placed on the floor and filled with large brown kibble, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers, no raised bowl stand.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-22 pour l'article croquettes-grand-chien.",
  },
  {
    id: 'art-avis-ultima-petit-junior-poulet',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy Shih Tzu puppy about three months old (soft gold and white fluffy coat, short muzzle, round dark eyes, small floppy ears, tiny body) sitting calmly on a light wooden kitchen floor next to one small plain stainless steel bowl filled with very small brown puppy kibble, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-22 pour l'article avis-ultima-petit-junior-poulet.",
  },
  {
    id: 'art-chien-sterilise-changer-croquettes',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Brittany Spaniel (épagneul breton: orange and white coat with freckles on the muzzle, short tail, floppy ears, amber eyes, fit athletic body) lying calmly on a soft beige cushion on a light wooden kitchen floor next to one plain stainless steel bowl filled with brown kibble and a small white kitchen scale, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers, no cone, no bandage.",
    composition:
      "Full frame, subject edge to edge, dog, cushion, scale and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the scale or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-21 pour l'article chien-sterilise-changer-croquettes.",
  },
  {
    id: 'art-croquettes-senior-quel-age',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy senior Cavalier King Charles Spaniel about nine years old (Blenheim chestnut and white silky coat, a few grey hairs on the muzzle, long feathered ears, soft dark eyes) lying calmly on a soft beige cushion on a light wooden kitchen floor beside one plain stainless steel bowl filled with small brown kibble, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog, cushion and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-21 pour l'article croquettes-senior-quel-age.",
  },
  {
    id: 'art-croquettes-light-ou-sterilise-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult yellow Labrador Retriever (short dense pale yellow coat, broad head, kind brown eyes, slim fit waist) sitting calmly on a light wooden kitchen floor between two plain stainless steel bowls filled with small brown kibble, one bowl slightly fuller than the other, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and both bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-21 pour l'article croquettes-light-ou-sterilise-chien.",
  },
  {
    id: 'art-quantite-croquettes-chiot',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy Pembroke Welsh Corgi puppy about three months old (red and white coat, large upright ears, short legs, dark eyes) sitting calmly on a light wooden kitchen floor next to a small kitchen scale holding a plain stainless steel bowl filled with small brown puppy kibble, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers on the scale.",
    composition:
      "Full frame, subject edge to edge, puppy, scale and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the scale or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-20 pour l'article quantite-croquettes-chiot.",
  },
  {
    id: 'art-edgard-cooper-vs-royal-canin',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Whippet (short smooth fawn and white coat, slim deep chest, folded rose ears, dark eyes) sitting calmly on a light wooden kitchen floor between two plain stainless steel bowls filled with small brown kibble of slightly different shapes, looking at the viewer with a gentle closed-mouth expression, in a bright warm kitchen with soft daylight. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing.",
    composition:
      "Full frame, subject edge to edge, dog and both bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-20 pour l'article edgard-cooper-vs-royal-canin.",
  },
  {
    id: 'art-avis-real-nature-wilderness-pure-salmon',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Samoyed (thick fluffy pure white double coat, black lips and nose, dark almond eyes) lying calmly on a light wooden kitchen floor beside one plain stainless steel bowl filled with small brown kibble, a raw salmon fillet on a small wooden board just behind the bowl, in a bright Scandinavian-style kitchen with soft daylight, looking at the viewer with a gentle closed-mouth expression. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing.",
    composition:
      "Full frame, subject edge to edge, dog, bowl and board filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the bowl or the fish. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-19 pour l'article avis-real-nature-wilderness-pure-salmon.",
  },
  {
    id: 'art-chien-peut-manger-saucisson',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Beagle (tricolour short coat, white muzzle and chest, long soft brown ears, dark brown eyes) sitting calmly on a light wooden floor next to a low wooden coffee table holding a small wooden cutting board with a whole dry French saucisson sausage (white bloom on the skin) and a few thin round slices, looking at the viewer with a gentle closed-mouth expression, in a bright cosy living room with soft daylight. Mouth closed. No humans, no packaging, no logo, no brand name, no writing, no knife.",
    composition:
      "Full frame, subject edge to edge, dog and cutting board filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the sausage or the board. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-18 pour l'article chien-peut-manger-saucisson.",
  },
  {
    id: 'art-eukanuba-vs-pro-plan',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Golden Retriever (rich golden medium-length coat, feathered ears and chest, soft brown eyes) lying calmly on a light wooden kitchen floor between two identical plain stainless steel bowls filled with brown kibble, in a bright kitchen with soft daylight, looking at the viewer with a gentle closed-mouth expression. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing.",
    composition:
      "Full frame, subject edge to edge, dog and both bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-18 pour l'article eukanuba-vs-pro-plan.",
  },
  {
    id: 'art-chien-peut-manger-moules',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Brittany Spaniel (orange and white coat, freckled muzzle, amber eyes, short tail, feathered ears) sitting calmly next to a small plain white ceramic bowl holding a few shelled cooked mussels (orange flesh, no shells in the bowl), with a few closed dark blue mussel shells lying on a wooden table beside the bowl, in a bright seaside kitchen with soft daylight, looking at the viewer with a gentle closed-mouth expression. Mouth closed. No humans, no packaging, no logo, no brand name, no writing.",
    composition:
      "Full frame, subject edge to edge, dog, bowl and mussels filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the mussels or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-17 pour l'article chien-peut-manger-moules.",
  },
  {
    id: 'art-avis-royal-canin-giant-junior',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy young Great Dane about ten months old (fawn short coat, black mask, natural floppy ears, long legs, lean adolescent body), sitting calmly next to a large plain stainless steel bowl filled with brown kibble placed on the floor, in a bright kitchen with soft daylight, looking at the viewer with a gentle closed-mouth expression. Mouth closed. No humans, no packaging, no bag, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-17 pour l'article avis-royal-canin-giant-junior.",
  },
  {
    id: 'art-chien-maigrit-perte-de-poids',
    group: 'articles',
    ratio: '3:2',
    tone: 'green',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Border Collie (black and white medium-length coat, white blaze and white chest, soft brown eyes, semi-erect ears) standing calmly on a flat grey veterinary floor scale with a blank screen, in a bright clean room with soft daylight, looking at the viewer with a gentle closed-mouth expression. Mouth closed. No humans, no packaging, no logo, no brand name, no writing, no numbers on the scale.',
    composition:
      'Full frame, subject edge to edge, dog and scale filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the scale. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-16 pour l'article chien-maigrit-perte-de-poids.",
  },
  {
    id: 'art-pro-plan-vs-hills',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Bernese Mountain Dog (tricolor coat: black body, rust markings on cheeks and legs, white chest blaze and white muzzle, thick glossy fur) lying relaxed on a light wooden floor in soft daylight, between two plain white ceramic bowls filled with small round brown dry kibbles, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no box, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and the two bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-16 pour l'article pro-plan-vs-hills.",
  },
  {
    id: 'art-chien-mange-nougat',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Cavalier King Charles Spaniel (Blenheim coat: chestnut and white, long silky feathered ears, large dark round eyes) lying relaxed on a light wooden floor in soft winter daylight, next to a small plain wooden board holding a few cut pieces of white French nougat studded with whole almonds and green pistachios. Mouth closed, not eating, looking at the viewer with a gentle expression. No humans, no packaging, no wrapper, no box, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and board filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the nougat or the board. Exactly 8 small confetti and one small orange star, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-15 pour l'article chien-mange-nougat.",
  },
  {
    id: 'art-avis-natures-variety-no-grain-mini',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Bichon Frise (fluffy white curly coat, round rounded head trim, dark round eyes, black nose) sitting relaxed on a light wooden kitchen floor in soft daylight next to a plain white ceramic bowl filled with small brown dry kibble, a few loose kibbles on the floor near the bowl. Mouth closed, not eating, looking at the viewer with a gentle expression. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the kibble or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-15 pour l'article avis-natures-variety-no-grain-mini.",
  },
  {
    id: 'art-chien-peut-manger-pois-chiches',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Whippet (fawn and white short smooth coat, slender build, folded rose ears, soft brown eyes) lying relaxed on a light wooden kitchen floor in soft daylight next to a plain white ceramic bowl filled with cooked beige chickpeas, a few loose chickpeas on the floor near the bowl. Mouth closed, not eating, looking at the viewer with a gentle expression. No humans, no packaging, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the chickpeas or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-14 pour l'article chien-peut-manger-pois-chiches.",
  },
  {
    id: 'art-complement-alimentaire-chien-senior',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm senior Beagle (tricolour coat with a greying white muzzle and grey around the eyes, long soft ears, gentle brown eyes) lying relaxed on a light wooden kitchen floor in soft morning daylight, chin resting next to a simple ceramic food bowl of kibble, a small plain glass dropper bottle of golden fish oil with no label beside the bowl, a few golden oil drops glistening on the kibble. No packaging, no logo, no brand name, no text.",
    composition:
      "Full frame, subject edge to edge, dog, bowl and bottle filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the bowl or the bottle. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-14 pour l'article complement-alimentaire-chien-senior.",
  },
  {
    id: 'art-fromage-a-macher-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Shiba Inu (red sesame coat, cream markings on the cheeks and chest, curled tail, small triangular ears) lying relaxed on a light wooden floor in soft daylight, holding between its front paws a single pale ivory hard cheese chew stick shaped like a small rough bar, gently gnawing one end, eyes half closed. No packaging, no logo, no brand name.',
    composition:
      'Full frame, subject edge to edge, dog and chew filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the chew. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-13 pour l'article fromage-a-macher-chien.",
  },
  {
    id: 'art-avis-royal-canin-giant-chiot',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Saint Bernard puppy about four months old (white coat with reddish-brown patches, dark mask around the eyes, big paws, soft floppy ears) lying relaxed on a light wooden floor in soft daylight next to a plain white ceramic bowl filled with large brown dry kibbles, looking at the viewer with a gentle expression. No packaging, no logo, no brand name.',
    composition:
      'Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-13 pour l'article avis-royal-canin-giant-chiot.",
  },
  {
    id: 'art-chien-peut-manger-grenade',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, healthy adult Brittany spaniel (orange and white coat, freckled muzzle, short tail, soft amber eyes, floppy ears) lying relaxed on a light wooden floor in soft daylight next to a plain white ceramic plate holding a pomegranate cut in half showing bright red seeds, and a few loose red seeds on the plate. Looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no logo, no brand name, no writing, no numbers.",
    composition:
      "Full frame, subject edge to edge, dog and plate filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the fruit or the plate. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-11 pour l'article chien-peut-manger-grenade.",
  },
  {
    id: 'art-avis-select-gold-complete-senior-maxi-poulet',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy senior Boxer dog about nine years old (fawn coat with white chest, greying muzzle, gentle dark eyes, natural ears) lying relaxed on a light wooden floor in soft daylight next to a plain white ceramic bowl filled with medium brown dry kibbles, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no box, no logo, no brand name, no writing, no numbers.',
    composition:
      "Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-11 pour l'article avis-select-gold-complete-senior-maxi-poulet.",
  },
  {
    id: 'art-croquettes-chiot-petite-race',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Toy Poodle puppy about three months old (apricot curly coat, small round head, dark eyes, floppy ears) sitting on a light wooden floor in soft daylight next to a small plain white ceramic bowl filled with very small round brown dry kibbles, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no box, no logo, no brand name, no writing, no numbers.',
    composition:
      "Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic puppy with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.",
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-10 pour l'article croquettes-chiot-petite-race.",
  },
  {
    id: 'art-royal-canin-vs-hills',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Golden Retriever (rich golden coat, soft feathering on the chest and ears, glossy healthy fur) lying relaxed on a light wooden floor in soft daylight, between two plain white ceramic bowls filled with small round brown dry kibbles, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no box, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and the two bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-10 pour l'article royal-canin-vs-hills.",
  },
  {
    id: 'art-chien-mange-sel-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Bernese Mountain Dog (tricolour coat: black, rust and white, white blaze and chest, fluffy healthy fur) lying relaxed on a light wooden floor in soft winter daylight, next to a small plain wooden tray holding a few unpainted homemade salt-dough Christmas ornaments shaped like stars and hearts, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no box, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and tray filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the tray. Exactly 8 small confetti and one small orange star, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-09 pour l'article chien-mange-sel-urgence.",
  },
  {
    id: 'art-avis-royal-canin-dermacomfort-mini',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Shih Tzu (gold and white coat, neatly trimmed short puppy cut, glossy healthy fur, small topknot) lying relaxed on a light wooden floor in soft daylight, chin resting beside a plain white ceramic bowl filled with small round brown dry kibbles, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no box, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-09 pour l'article avis-royal-canin-dermacomfort-mini.",
  },
  {
    id: 'art-chien-peut-manger-dattes',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Cavalier King Charles Spaniel (Blenheim coat, chestnut and white, long silky ears) lying relaxed on a light wooden floor in soft daylight, chin resting near a small plain white ceramic dish holding a few pitted brown dried dates, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no box, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and dish filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the dish. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-08 pour l'article chien-peut-manger-dattes.",
  },
  {
    id: 'art-repas-frais-chien-senior',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy senior yellow Labrador Retriever (about 12 years old, light grey hairs on the muzzle and around the eyes, soft kind expression) lying relaxed on a light wooden kitchen floor in soft daylight, next to a plain white ceramic bowl filled with a fresh home-style dog meal: small pieces of cooked chicken, diced carrots, green courgette and a little rice, the dog looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no box, no label, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-08 pour l'article repas-frais-chien-senior.",
  },
  {
    id: 'art-combien-coute-chien-par-an',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Pembroke Welsh Corgi (red and white coat, upright ears) sitting on a light wooden floor in soft daylight, next to a plain white ceramic bowl of brown dry kibble and a small plain pink ceramic piggy bank, a red leash coiled beside them, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers, no coins with text.',
    composition:
      'Full frame, subject edge to edge, corgi, bowl and piggy bank filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the objects. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-07 pour l'article combien-coute-chien-par-an.",
  },
  {
    id: 'art-avis-natures-variety-healthy-grains-chiot-mini',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Bichon Frise puppy about four months old (fluffy white curly coat, round dark eyes, black nose) sitting on a light wooden kitchen floor in soft daylight, next to a small plain white ceramic bowl filled with very small brown dry kibble, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-07 pour l'article avis-natures-variety-healthy-grains-chiot-mini.",
  },
  {
    id: 'art-chien-peut-manger-boudin',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult tricolour Beagle (black, tan and white coat) lying relaxed on a light wooden floor in soft winter daylight, next to a small wooden cutting board holding two pale French white sausages (boudin blanc) and one dark blood sausage (boudin noir), the dog looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating, not licking. No humans, no packaging, no label, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and cutting board filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the sausages. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-06 pour l'article chien-peut-manger-boudin.",
  },
  {
    id: 'art-complement-alimentaire-chien-demangeaisons',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult white Samoyed dog with a thick fluffy coat lying relaxed on a light wooden floor in soft daylight, next to a plain white ceramic bowl of brown dry kibble with a small plain glass bottle of golden fish oil standing beside the bowl, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating, not scratching. No humans, no packaging, no label, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog, bowl and bottle filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the bowl or the bottle. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-06 pour l'article complement-alimentaire-chien-demangeaisons.",
  },
  {
    id: 'art-chien-allergique-poulet-dinde',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult Golden Retriever lying on a light wooden floor in soft daylight, chin resting near a plain white ceramic bowl holding a few pieces of plain cooked white turkey breast, looking at the bowl with curious, patient eyes, mouth closed, not eating. No humans, no bag, no packaging, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-02 pour l'article chien-allergique-poulet-dinde.",
  },
  {
    id: 'art-orijen-vs-acana',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult blue merle Australian Shepherd dog lying on a light wooden floor, chin raised, between two plain white ceramic bowls of brown dry kibble, one bowl on its left and one on its right, glancing from one to the other as if comparing them, mouth closed, not eating. No humans, no bag, no packaging, no logo, no brand name, no writing, no numbers.',
    composition:
      'Full frame, subject edge to edge, dog and the two bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-02 pour l'article orijen-vs-acana.",
  },
  {
    id: 'art-esperance-vie-chien-race-poids',
    group: 'articles',
    ratio: '3:2',
    tone: 'green',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy senior Border Collie (black and white coat, greying muzzle, soft brown eyes) lying relaxed on a light wooden floor in soft daylight, next to a plain white ceramic bowl of brown dry kibble and a small round green rubber ball, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no logo, no brand name, no writing, no numbers, no birthday cake.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-01 pour l'article esperance-vie-chien-race-poids.",
  },
  {
    id: 'art-avis-eukanuba-berger-allemand',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy adult German Shepherd dog (classic black and tan saddle coat, upright ears, straight back) lying on a light wooden kitchen floor in soft daylight, next to a plain white ceramic bowl filled with brown hexagonal dry kibble, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-12-01 pour l'article avis-eukanuba-berger-allemand.",
  },
  {
    id: 'art-chien-peut-manger-saint-jacques',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Cavalier King Charles Spaniel (Blenheim chestnut and white coat, long silky ears) sitting on a warm light wooden kitchen floor in soft daylight, next to a small plain white ceramic plate holding two plain cooked white scallop meats cut in half, beside one empty open scallop shell lying flat on the floor, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, dog, plate and the shell filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the scallops. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-30 pour l'article chien-peut-manger-saint-jacques.",
  },
  {
    id: 'art-repas-frais-chiot-age-quantite',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Bernese Mountain Dog puppy about three months old (tricolour black, white and rust coat, fluffy, round paws) sitting on a light wooden kitchen floor in soft daylight, next to a plain white ceramic bowl filled with a fresh cooked meal of shredded chicken pieces, small diced carrot and a few green peas, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no tray, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-30 pour l'article repas-frais-chiot-age-quantite.",
  },
  {
    id: 'art-chien-peut-manger-litchi',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy red Shiba Inu dog (red and cream coat, curled tail, upright triangular ears) lying on a light wooden kitchen floor in soft daylight, next to a small plain white ceramic plate holding three peeled white lychee fruits, with two whole lychees with bumpy red-pink skin beside the plate, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no logo, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and plate filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the fruit. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-29 pour l'article chien-peut-manger-litchi.",
  },
  {
    id: 'art-avis-royal-canin-chihuahua-puppy',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy tiny Chihuahua puppy (fawn short smooth coat, large upright ears, round dark eyes) sitting on a light wooden kitchen floor in soft daylight, next to a small plain white ceramic bowl filled with very small brown kibble, looking at the viewer with a gentle closed-mouth expression. Mouth closed, not eating. No humans, no packaging, no bag, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-29 pour l'article avis-royal-canin-chihuahua-puppy.",
  },
  {
    id: 'art-croquettes-premium-ou-supermarche',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, fluffy white Samoyed dog sitting on a light wooden kitchen floor in soft daylight, looking at the viewer with a gentle closed-mouth expression, between two plain ceramic bowls of dry kibble: the left bowl holds small pale beige kibble, the right bowl holds darker brown kibble. Mouth closed, not eating. No humans, no packaging, no bag, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and both bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-28 pour l'article croquettes-premium-ou-supermarche.",
  },
  {
    id: 'art-complement-alimentaire-articulation-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy senior yellow Labrador Retriever (slightly grey muzzle, short dense coat) lying relaxed on a soft beige dog cushion on a light wooden floor in warm autumn daylight, head up, looking at the viewer, beside a small ceramic bowl of brown dry kibble with a few small round beige tablets placed on a little wooden saucer next to it. Mouth closed, not eating. No humans, no packaging, no bottle label, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, dog, cushion and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-28 pour l'article complement-alimentaire-articulation-chien.",
  },
  {
    id: 'art-chien-peut-manger-foie-gras',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, elegant fawn and white Whippet (short smooth coat, slim body, folded rose ears) sitting on a light wooden floor in a cosy winter dining room with soft warm daylight, looking up at the viewer beside a low wooden table on which sits a small wooden board with a slice of pale pink foie gras terrine and a few toasted bread slices, clearly out of the dog's mouth. Mouth closed, not eating. No humans, no packaging, no jar label, no logo, no brand name, no writing.",
    composition:
      'Full frame, subject edge to edge, dog and table filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the food. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-27 pour l'article chien-peut-manger-foie-gras.",
  },
  {
    id: 'art-avis-natures-variety-healthy-grains-mini',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy small Shih Tzu (gold and white coat, short puppy cut, round dark eyes) sitting on a light wooden kitchen floor in soft morning daylight, looking up at the viewer next to a small ceramic bowl filled with small brown dry kibble. Mouth closed, not eating. No humans, no packaging, no bag, no logo, no brand name, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-27 pour l'article avis-natures-variety-healthy-grains-mini.",
  },
  {
    id: 'art-fruits-chien-peut-manger-liste',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy Cavalier King Charles Spaniel (Blenheim coat, chestnut and white, long silky ears) sitting on a light wooden floor in soft daylight, head up, looking with curiosity at a low wooden board in front of its paws holding fresh fruit pieces: apple slices without seeds, a few blueberries, strawberries, watermelon cubes and banana rounds. Mouth closed, not eating. No humans, no packaging, no logo, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and fruit board filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the fruit. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-26 pour l'article fruits-chien-peut-manger-liste.",
  },
  {
    id: 'art-avis-select-gold-complete-adulte-medium-poulet',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Brittany spaniel (orange and white coat) sitting on a light wooden floor in soft daylight, head up, looking attentively at a full stainless steel bowl of brown dry kibble placed in front of its paws, mouth closed, not eating. No humans, no bag, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-26 pour l'article avis-select-gold-complete-adulte-medium-poulet.",
  },
  {
    id: 'art-partir-vacances-chien-liste-a-emporter',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy black and white Border Collie sitting on a light wooden floor in soft summer daylight next to an open canvas travel bag, with a folded travel water bowl, a small closed tin of dry kibble, a coiled leash and a rolled-up blanket placed beside the bag, head up, mouth closed, looking attentively ahead. No humans, no packaging text, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and travel bag filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the objects. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-25 pour l'article partir-vacances-chien-liste-a-emporter.",
  },
  {
    id: 'art-avis-real-nature-country-selection-scandinavia',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy white Samoyed with a fluffy thick coat lying on a light wooden floor in soft winter daylight, head up, looking attentively at a full stainless steel bowl of brown dry kibble placed in front of its paws, mouth closed, not eating. No humans, no bag, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-25 pour l'article avis-real-nature-country-selection-scandinavia.",
  },
  {
    id: 'art-chien-peut-manger-panais',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy tricolour Bernese Mountain Dog (black coat, rust and white markings) lying on a warm wooden kitchen floor in soft winter daylight, head up, looking with interest at a small white ceramic plate of peeled, cooked parsnip slices in front of its paws, with two whole raw cream-coloured parsnips lying beside the plate. Mouth closed, not eating. No humans, no packaging, no logo, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and plate filling the whole width, no empty band. Photographic dog with no drawn lines on its body, no outline or contour strokes around the dog or the vegetables. At most 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-24 pour l'article chien-peut-manger-panais.",
  },
  {
    id: 'art-quelles-croquettes-choisir-maxi-zoo',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Belgian Malinois (fawn coat with black mask) lying on a light wooden floor in soft daylight, head up, looking attentively at a full stainless steel bowl of brown dry kibble placed in front of its paws, mouth closed, not eating. No humans, no bag, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-24 pour l'article quelles-croquettes-choisir-maxi-zoo.",
  },
  {
    id: 'art-chien-peut-manger-pain-epices',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      "A calm, happy red and white Pembroke Welsh Corgi sitting on a warm wooden kitchen floor in soft winter daylight, looking with interest at a low wooden board holding a French loaf of pain d'épices (brown honey spice bread) with two slices cut, a cinnamon stick and a star anise beside it, mouth closed, not eating. No humans, no packaging, no logo, no brand, no writing.",
    composition:
      'Full frame, subject edge to edge, dog and the board filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the food. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-23 pour l'article chien-peut-manger-pain-epices.",
  },
  {
    id: 'art-avis-pro-plan-puppy-medium-sensitive-digestion',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy tricolour Beagle puppy about four months old (tan, black and white coat, soft floppy ears) sitting on a light wooden kitchen floor in soft daylight, looking with interest at a plain white ceramic bowl filled with small brown dry kibble, mouth closed, not eating. No humans, no packaging, no bag, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, puppy and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-23 pour l'article avis-pro-plan-puppy-medium-sensitive-digestion.",
  },
  {
    id: 'art-chien-bien-nourri-signes',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy Golden Retriever with a glossy, shining golden coat and a lean athletic silhouette, sitting on a warm wooden kitchen floor in soft daylight, looking with interest at a plain white ceramic bowl filled with dry kibble beside a small plain white ceramic bowl of water, mouth closed, not eating. No humans, no packaging, no logo, no brand, no writing, no scale display.',
    composition:
      'Full frame, subject edge to edge, dog and bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the food. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-22 pour l'article chien-bien-nourri-signes.",
  },
  {
    id: 'art-prix-repas-frais-chien-par-mois',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy white Bichon Frise with a fluffy curly coat sitting on a light wooden kitchen floor, looking with interest at a plain white ceramic bowl filled with a fresh home-style meal of cooked chicken pieces, diced carrots and green beans, beside a closed small cool box and a few plain unlabeled vacuum-sealed food pouches, mouth closed, not eating. No humans, no packaging text, no logo, no brand, no writing, no price tags.',
    composition:
      'Full frame, subject edge to edge, dog, bowl and pouches filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the food. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-22 pour l'article prix-repas-frais-chien-par-mois.",
  },
  {
    id: 'art-chien-peut-manger-huitres',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy orange and white Brittany Spaniel (épagneul breton) sitting on a warm wooden kitchen floor, looking with interest at a plain white ceramic bowl holding two small cooked oyster meats, beside a low wooden board with a few closed whole oysters in their shells and half a lemon, mouth closed, not eating. No humans, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog, bowl and the oysters filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the oysters. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-21 pour l'article chien-peut-manger-huitres.",
  },
  {
    id: 'art-avis-edgard-cooper-barquette',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy Blenheim Cavalier King Charles Spaniel (chestnut and white, long silky ears) sitting on a warm wooden kitchen floor in front of a plain white ceramic bowl filled with chunky moist meat pâté with a few small pieces of carrot and pumpkin, looking at the bowl with interest, mouth closed, not eating. No humans, no packaging, no tray, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and the bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-21 pour l'article avis-edgard-cooper-barquette.",
  },
  {
    id: 'art-chien-peut-manger-choux-de-bruxelles',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy apricot Miniature Poodle (caniche) with a neatly groomed curly coat sitting on a warm wooden kitchen floor, looking with interest at a plain ceramic bowl of a few steamed green Brussels sprouts cut in quarters, with a few whole fresh Brussels sprouts on a small plain wooden board placed on a low wooden stool beside it, mouth closed, not eating. No humans, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog, bowl and the Brussels sprouts filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the vegetables. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-20 pour l'article chien-peut-manger-choux-de-bruxelles.",
  },
  {
    id: 'art-complement-alimentaire-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, healthy German Shorthaired Pointer (braque allemand) with a liver and white ticked coat sitting on a warm wooden kitchen floor next to a plain ceramic bowl of kibble, beside a small amber glass bottle of fish oil without any label and a small plain ceramic dish of a few round capsules, looking at the bowl with interest, mouth closed, not eating. No humans, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog, bowl and the small bottle filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the objects. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-20 pour l'article complement-alimentaire-chien.",
  },
  {
    id: 'art-chien-peut-manger-kaki',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy red Shiba Inu sitting on a warm wooden kitchen floor, looking with interest at two whole glossy orange persimmon fruits with their green calyx and one persimmon cut into wedges on a plain wooden board placed on a low wooden stool beside it, mouth closed, not eating. No humans, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and the persimmons filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the fruit. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-18 pour l'article chien-peut-manger-kaki.",
  },
  {
    id: 'art-royal-canin-vs-pro-plan',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm fawn Boxer dog with a white chest sitting on a light wooden kitchen floor, right between two identical plain ceramic bowls filled with dry kibble, one bowl on its left and one on its right, head slightly tilted as if hesitating between the two, mouth closed, not eating. No humans, no bag, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and the two bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-18 pour l'article royal-canin-vs-pro-plan.",
  },  {
    id: 'art-pourquoi-chien-se-gratte',
    group: 'articles',
    ratio: '3:2',
    tone: 'green',
    imageReady: true,
    ext: 'webp',
    subject:
      'A friendly medium-sized tan and white mixed-breed dog sitting on a light living-room rug, scratching behind its ear with its hind leg, eyes half closed, relaxed. Healthy coat, no lesions. No humans, no products, no logo, no writing.',
    composition: 'Full frame, subject edge to edge. Exactly 8 small confetti, only in the corners.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-20 pour l'article pourquoi-chien-se-gratte.",
  },

  {
    id: 'art-chien-peut-manger-ketchup',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, curious blue merle Australian Shepherd sitting on a warm wooden kitchen floor, looking with interest at a small white ceramic ramekin of glossy red tomato ketchup next to a few golden french fries on a plain plate placed on a low wooden stool beside it, mouth closed, not eating. No humans, no bottle, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the food. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-17 pour l'article chien-peut-manger-ketchup.",
  },
  {
    id: 'art-avis-whimzees',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy red smooth-haired Dachshund lying on a warm wooden floor, holding one plain green vegetable dental chew shaped like a small toothbrush with a knobbly head between its front paws, mouth closed, looking toward the camera. No humans, no packaging, no bag, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the chew. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-17 pour l'article avis-whimzees.",
  },
  {
    id: 'art-comment-savoir-si-chien-trop-gros',
    group: 'articles',
    ratio: '3:2',
    tone: 'green',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy yellow Labrador Retriever with a healthy lean silhouette standing in profile on a light wooden floor, visible waist and tucked belly, head turned toward the camera, a soft fabric measuring tape with no markings lying coiled on the floor beside its front paws. No humans, no scale display, no numbers, no writing, no logo.',
    composition:
      'Full frame, subject edge to edge, dog filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the tape. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-16 pour l'article comment-savoir-si-chien-trop-gros.",
  },
  {
    id: 'art-avis-dentalife',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy liver-and-white English Springer Spaniel lying on a light wooden floor, gently holding one plain pale-beige grooved dental chew stick with a porous texture between its front paws, mouth closed, looking toward the camera. No humans, no packaging, no bag, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the chew stick. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-16 pour l'article avis-dentalife.",
  },
  {
    id: 'art-chien-peut-manger-curry',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, curious fawn Whippet sitting on a warm wooden kitchen floor, looking up with interest at a simple ceramic bowl of golden-yellow chicken curry with white rice placed on a low wooden stool beside it, mouth closed, not eating. No humans, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-15 pour l'article chien-peut-manger-curry.",
  },
  {
    id: 'art-avis-dentastix',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, happy Cavalier King Charles Spaniel (Blenheim coat) lying on a warm wooden floor, holding one plain beige X-shaped dental chew stick between its front paws and looking at it with interest, mouth closed. No humans, no packaging, no bag, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the chew stick. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-15 pour l'article avis-dentastix.",
  },
  {
    id: 'art-chien-ne-mange-plus-reste-couche',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, tired Bernese Mountain Dog lying down on a soft round dog bed on a warm wooden floor, chin resting on its front paws, eyes open and gentle, next to a simple ceramic bowl full of brown kibble that is untouched. No humans, no packaging, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 8 small confetti and one small orange star, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-14 pour l'article chien-ne-mange-plus-reste-couche.",
  },
  {
    id: 'art-avis-cesar',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive white Bichon Frise sitting on a warm wooden kitchen floor beside a small simple ceramic bowl filled with moist wet dog food chunks in jelly, looking at the bowl with interest. No packaging, no tray, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-14 pour l'article avis-cesar.",
  },
  {
    id: 'art-combien-croquettes-chien-10-kg',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive red Shiba Inu sitting on a warm wooden kitchen floor beside a simple ceramic bowl filled with brown dog kibble and a small modern kitchen scale holding a few kibbles, the dog looking at the bowl with interest. No packaging, no bag, no logo, no brand, no writing, no numbers on the scale display.',
    composition:
      'Full frame, subject edge to edge, dog, bowl and scale filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the bowl or the scale. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-13 pour l'article combien-croquettes-chien-10-kg.",
  },
  {
    id: 'art-avis-advance',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive black and white border collie sitting on a warm wooden kitchen floor beside a simple ceramic bowl filled with brown dog kibble, looking at the bowl with interest. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-13 pour l'article avis-advance.",
  },
  {
    id: 'art-chien-peut-manger-skyr',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive white Samoyed dog sitting on a warm wooden kitchen floor beside a small ceramic bowl of thick plain white skyr with a wooden spoon resting in it, the dog looking at the bowl with interest. No packaging, no pot, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-12 pour l'article chien-peut-manger-skyr.",
  },
  {
    id: 'art-avis-ultima',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive golden retriever sitting on a warm wooden kitchen floor beside a simple ceramic bowl filled with brown dog kibble, looking at the bowl with interest. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-12 pour l'article avis-ultima.",
  },
  {
    id: 'art-chien-peut-manger-merguez',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive red and white Pembroke Welsh corgi sitting on a wooden garden terrace beside a small plate holding three thin, dark red grilled merguez sausages. The dog looks at the plate without eating. No packaging, no label, no logo, no writing, no fire, no flames.',
    composition:
      'Full frame, subject edge to edge, dog and plate filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the plate or the sausages. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-11 pour l'article chien-peut-manger-merguez.",
  },
  {
    id: 'art-avis-pedigree',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive tricolor beagle sitting on a warm wooden kitchen floor beside a simple ceramic bowl filled with brown dog kibble, looking at the bowl with interest. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-11 pour l'article avis-pedigree.",
  },
  {
    id: 'art-avis-natures-variety',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive gold and white shih tzu sitting on a warm wooden kitchen floor beside a small simple ceramic bowl filled with brown dog kibble, looking at the bowl with interest. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-10 pour l'article avis-natures-variety.",
  },
  {
    id: 'art-avis-carnilove',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive orange and white Brittany spaniel (épagneul breton) sitting on a warm wooden kitchen floor beside a simple ceramic bowl filled with brown dog kibble, looking at the bowl with interest. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-10 pour l'article avis-carnilove.",
  },
  {
    id: 'art-avis-eukanuba',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive fawn boxer dog sitting on a warm wooden kitchen floor beside a simple ceramic bowl filled with brown dog kibble, looking at the bowl with interest. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-09 pour l'article avis-eukanuba.",
  },
  {
    id: 'art-avis-multifit',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive Bernese mountain dog lying on a warm wooden kitchen floor beside two simple ceramic bowls, one filled with brown dog kibble, the other with chunks of wet dog food. The dog looks at the bowls without eating. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-09 pour l'article avis-multifit.",
  },
  {
    id: 'art-avis-atavik',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive Belgian Malinois lying on a warm wooden kitchen floor beside two simple ceramic bowls, one filled with brown dog kibble, the other with chunks of wet dog food. The dog looks at the bowls without eating. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 7 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-08 pour l'article avis-atavik.",
  },
  {
    id: 'art-avis-select-gold',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive Samoyed sitting on a warm kitchen floor beside two simple ceramic bowls, one filled with brown dog kibble, the other with chunks of wet dog food. The dog looks at the bowls without eating. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 6 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-08 pour l'article avis-select-gold.",
  },
  {
    id: 'art-chien-peut-manger-choucroute',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive tricolor Cavalier King Charles spaniel sitting on a warm kitchen floor beside a small ceramic bowl of pale shredded sauerkraut and a glass jar of fermented cabbage. The dog looks at the bowl without eating. No sausages, no meat, no packaging, no label, no logo, no writing.',
    composition:
      'Full frame, subject edge to edge, dog, bowl and jar filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog, the bowl or the jar. Exactly 8 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-07 pour l'article chien-peut-manger-choucroute.",
  },
  {
    id: 'art-avis-real-nature',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive border collie sitting on a warm kitchen floor beside two simple ceramic bowls, one filled with brown dog kibble, the other with chunks of wet dog food. The dog looks at the bowls without eating. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 6 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-07 pour l'article avis-real-nature.",
  },
  {
    id: 'art-avis-premiere',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive whippet sitting on a warm kitchen floor beside two simple ceramic bowls, one filled with brown dog kibble, the other with chunks of wet dog food. The dog looks at the bowls without eating. No packaging, no bag, no tin, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowls filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowls. Exactly 6 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-06 pour l'article avis-premiere.",
  },
  {
    id: 'art-avis-edgard-cooper',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive Pembroke Welsh corgi sitting on a warm kitchen floor beside a simple ceramic bowl filled with brown round dog kibble, a few kibbles on the floor. The dog looks at the bowl without eating. No packaging, no bag, no logo, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band. Photographic dog with no drawn lines at all on its body, no outline, no contour strokes on the dog or the bowl. Exactly 6 small confetti, only in the corners, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-06 pour l'article avis-edgard-cooper.",
  },
  {
    id: 'art-chien-peut-manger-paprika',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive beagle sitting on a warm kitchen floor beside a low wooden board holding a small wooden bowl of bright red paprika powder and two dried red peppers. The dog looks at the bowl with curiosity, without eating it. No packaging, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and board filling the whole width, no empty band, no outline drawn around the dog or the food, at most 6 to 8 small confetti, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-05 pour l'article chien-peut-manger-paprika.",
  },
  {
    id: 'art-friandises-franklin-avis-composition',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive Brittany spaniel sitting on a kitchen floor beside a wooden board holding small dog treats: a few strips of dried meat, some chewy green dental sticks and a handful of tiny soft training bites. The dog looks at the treats without eating. No packaging, no brand, no writing.',
    composition:
      'Full frame, subject edge to edge, dog and board filling the whole width, no empty band, no outline drawn around the dog or the food, at most 6 to 8 small confetti, no text, no numbers, no humans.',
    decorations: ['confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-05 pour l'article friandises-franklin-avis-composition.",
  },
  {
    id: 'art-calendrier-avent-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive Bernese mountain dog sitting beside a large handmade wooden advent box with small open square compartments, a few of them showing small brown dog treats, a pine sprig on the side. The compartments carry no numbers and no writing. The dog is not eating.',
    composition:
      'Full frame, subject edge to edge, dog and box filling the whole width, no empty band, no outline drawn around the dog or the food, at most 6 to 8 small confetti, no text, no numbers, no humans.',
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-04 pour l'article calendrier-avent-chien.",
  },
  {
    id: 'art-zinc-chien-carence-besoins-sources',
    group: 'articles',
    ratio: '3:2',
    tone: 'green',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm Siberian Husky lying down, healthy shiny coat, next to a ceramic bowl filled with cooked lamb pieces and a small slice of liver, a few pumpkin seeds scattered nearby.',
    composition:
      'Full frame, subject edge to edge, dog and bowl filling the whole width, no empty band, no outline drawn around the dog or the food, at most 6 to 8 small confetti, no text, no humans.',
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-03 pour l'article zinc-chien-carence-besoins-sources.",
  },
  {
    id: 'art-chien-mange-cafe-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, attentive apricot miniature poodle lying on a warm cream kitchen floor next to a knocked-over small cup of coffee beans and a little heap of used coffee grounds, looking up. The dog is not eating.',
    composition:
      'Full frame, dog on the right half, coffee beans and grounds lower-left foreground, soft cream kitchen background. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food.',
    decorations: ['confetti', 'sparkle'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini) le 2026-11-02 pour l'article chien-mange-cafe-urgence.",
  },
  {
    id: 'art-chien-mange-raisin-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm, curious beagle sitting on a warm cream kitchen floor, looking down at a small bunch of fresh red and green grapes and a few single grapes in front of its paws. The dog has not eaten them.',
    composition:
      'Medium shot, dog on the right third, grapes lower-left foreground, crisp focus on grapes and the dog\'s face, soft cream kitchen bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-raisin-urgence.",
  },
  {
    id: 'art-chien-mange-ail-oignon-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm golden retriever sniffing with curiosity towards a wooden kitchen board with whole garlic bulbs, a few peeled garlic cloves and a halved yellow onion, on a light kitchen counter edge.',
    composition:
      'Close-medium shot from the side, dog\'s muzzle entering from the right, garlic and onion crisp in the lower centre, soft cream kitchen bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-ail-oignon-urgence.",
  },
  {
    id: 'art-aliments-toxiques-chien-liste-complete',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm attentive border collie lying on a cream linen floor rug looking at an editorial flat-lay of common foods that are toxic for dogs: a few squares of dark chocolate, a small bunch of grapes, a halved onion, garlic cloves, a few macadamia nuts and an avocado half.',
    composition:
      'Slightly elevated three-quarter view, foods arranged loosely in the foreground across the frame, dog in the background on the right, shallow depth of field. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article aliments-toxiques-chien-liste-complete.",
  },
  {
    id: 'art-chien-mange-noix-cajou',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A curious small French bulldog sitting next to a small ceramic bowl of plain cashew nuts on a cream wooden floor, a few cashews spilled near its paws.',
    composition:
      'Low angle at dog height, bowl lower-left, dog right third, soft daylight. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-noix-cajou.",
  },
  {
    id: 'art-chien-mange-crapaud-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A curious young Jack Russell terrier in a sunny green garden at golden hour, looking at a small brown common toad sitting on a stone at a safe distance.',
    composition:
      'Low angle at grass level, toad crisp in the lower-left foreground, dog slightly out of focus on the right, warm creamy garden bokeh, calm mood. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-crapaud-urgence.",
  },
  {
    id: 'art-chien-mange-pistaches',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm cocker spaniel sitting by a low coffee table on which a small bowl of pistachios in their shells sits, a few shells on the floor.',
    composition:
      'Medium shot, bowl and pistachios crisp in the foreground left, dog on the right third, cream living-room bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-pistaches.",
  },
  {
    id: 'art-chien-mange-limace-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A curious labrador puppy on a damp green lawn in soft morning light, looking down at a small garden slug on a lettuce leaf.',
    composition:
      'Low angle at grass level, slug and leaf crisp in the lower-left, puppy on the right, soft green and cream garden bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-limace-urgence.",
  },
  {
    id: 'art-chien-mange-os-cuit-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm German shepherd sitting in a bright kitchen looking at a plate with leftover cooked roast bones (beef rib bones) on a cream countertop edge.',
    composition:
      'Medium shot from slightly below the counter, plate of cooked bones crisp at upper left, dog\'s head right, warm daylight. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-os-cuit-urgence.",
  },
  {
    id: 'art-chien-mange-glands-chene-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm brown and white springer spaniel walking in an autumn oak forest path, sniffing a scatter of fallen acorns with caps and oak leaves on the ground.',
    composition:
      'Low angle at ground level, acorns crisp in the foreground, dog on the right, warm autumn cream and amber bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-glands-chene-urgence.",
  },
  {
    id: 'art-chien-mange-mort-aux-rats-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm beagle in a tidy bright garden shed doorway, sniffing towards a closed plastic bait box placed against the wall, a broom and garden tools softly blurred behind.',
    composition:
      'Medium shot, closed bait box crisp lower-left (no pellets visible), dog right third, warm daylight, reassuring mood. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-mort-aux-rats-urgence.",
  },
  {
    id: 'art-chien-mange-os-poulet-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm golden retriever sitting next to a kitchen table looking up at a plate with a roast chicken carcass and small cooked chicken bones.',
    composition:
      'Low angle from the dog\'s height, plate at the table edge upper-left crisp, dog\'s face right, cream kitchen bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-mange-os-poulet-urgence.",
  },
  {
    id: 'art-chien-peut-manger-oignons',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A curious dachshund sitting on a cream kitchen floor looking at a wicker basket of whole yellow and red onions, one red onion halved beside it.',
    composition:
      'Low angle, basket and onions crisp left, dog right third, soft daylight. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-peut-manger-oignons.",
  },
  {
    id: 'art-chien-peut-manger-piment',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A curious shiba inu sniffing towards a small ceramic dish of fresh red and green chili peppers on a low wooden table.',
    composition:
      'Close-medium shot, chilies crisp lower-left, shiba\'s face entering from the right, warm cream bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article chien-peut-manger-piment.",
  },
  {
    id: 'art-halloween-chien-bonbons-citrouille-dangers',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A happy calm corgi sitting next to a small carved Halloween pumpkin and a little pile of wrapped candies and chocolate bars spilled on a cream wooden floor, soft autumn daylight, cosy and friendly mood (not spooky).',
    composition:
      'Medium shot, pumpkin and candies crisp in the left foreground, corgi right third, warm amber and cream bokeh. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article halloween-chien-bonbons-citrouille-dangers.",
  },
  {
    id: 'art-os-poulet-chien-danger',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'webp',
    subject:
      'A calm Labrador retriever lying on a cream rug looking at a small ceramic plate holding cooked chicken drumstick bones.',
    composition:
      'Low angle at floor level, plate crisp in the lower-left foreground, dog lying on the right, soft daylight. Only a few scattered confetti pieces (6 to 10 maximum). Do NOT trace any outline or contour line around the dog or the food: the photo subjects stay purely photographic, only the small decorative elements are drawn.',
    decorations: ['sparkle', 'confetti'],
    notes: "Cover générée par scripts/generate-images.mjs (Gemini 3.1 Flash Image) le 2026-11-01 pour l'article os-poulet-chien-danger.",
  },
  {
    id: 'art-nourriture-berger-blanc-suisse',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of a White Swiss Shepherd (Berger Blanc Suisse), pure white medium-length coat, large erect pointed ears, black nose, dark almond eyes, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['party-hat'],
    notes:
      "Featured image auto-générée pour l'article nourriture-berger-blanc-suisse le 2026-07-15. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-manger-noix-de-coco',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'An editorial lifestyle scene: a fresh coconut split in half showing white flesh, with a few pieces of coconut meat and light shavings on a pale cream surface next to a small ceramic dog bowl, and a friendly golden-coated dog head leaning in from the right to sniff the coconut, warm natural daylight from the upper-left.',
    composition:
      'Full-bleed: the photographic scene fills the entire frame edge-to-edge, cream tones from real photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['food-bowl', 'sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-manger-noix-de-coco le 2026-07-16. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-dogue-de-bordeaux',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of a Dogue de Bordeaux (French Mastiff), massive brachycephalic head with deep symmetrical wrinkles, short fawn-to-mahogany self-coloured coat, brown mask and brown nose, hazel eyes set wide, loose pendulous jowls and small drooping ears, powerful neck, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['paw-print'],
    notes:
      "Featured image auto-générée pour l'article nourriture-dogue-de-bordeaux le 2026-07-17. Race brachycéphale, empreinte de patte au lieu du chapeau. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-avis-butternut-box',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'An editorial lifestyle food-photography scene: a pale ceramic dog bowl filled with gently cooked fresh dog food (minced meat with visible diced carrots, green beans and peas, light steam), a few fresh ingredients beside it (carrot, green beans, rosemary sprig), and a friendly curious dog head leaning in from the right to sniff the bowl, warm natural daylight from the upper-left.',
    composition:
      'Full-bleed: the photographic scene fills the entire frame edge-to-edge, bowl slightly off-centre per rule-of-thirds, shallow depth of field with warm cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article avis-butternut-box le 2026-07-18. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-donner-comprime-chien-refuse-medicament',
    group: 'articles',
    ratio: '3:2',
    tone: 'green',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'An editorial lifestyle scene on a warm cream surface: a small pale cheese cube and a soft dog treat with a single round white tablet tucked inside it held by out-of-focus fingertips, a tiny ceramic dish holding one white pill, and a friendly light-coated dog leaning its head in from the right with a calm curious expression to sniff the treat, warm natural daylight from the upper-left.',
    composition:
      'Full-bleed: the photographic scene fills the entire frame edge-to-edge, treat and dog on rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['food-bowl', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article donner-comprime-chien-refuse-medicament le 2026-07-19. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-braque-allemand',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of a German Shorthaired Pointer (Braque allemand, Deutsch Kurzhaar), short dense liver-and-white ticked roan coat on the body, solid liver-brown head, long soft floppy brown ears, warm amber-brown eyes, brown nose, lean athletic chest, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['party-hat'],
    notes:
      "Featured image auto-générée pour l'article nourriture-braque-allemand le 2026-07-20. Portrait race unique (règle Race), pas de fallback breed générique. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-manger-jambon',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'An editorial lifestyle food-photography scene on a warm cream linen tablecloth: a few folded slices of cooked pink white ham beside a small empty cream ceramic dog bowl, and a friendly beige-and-white dog leaning its head in from the right, curious, looking down at the ham, warm natural daylight from the upper-left.',
    composition:
      'Full-bleed: the photographic scene fills the entire frame edge-to-edge, ham and bowl slightly off-centre per rule-of-thirds, shallow depth of field with warm cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['food-bowl', 'paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-manger-jambon le 2026-07-21. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-collagene-chien-bienfaits-dosage',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'An editorial lifestyle scene on a warm cream surface about a joint-support collagen supplement for dogs: a small pale ceramic dish holding a heap of fine cream-coloured collagen powder with a wooden measuring scoop beside it, a small cream dog bowl nearby, and a friendly light-golden-coated dog leaning its head in from the right with a calm curious expression to sniff the powder, warm natural daylight from the upper-left.',
    composition:
      'Full-bleed: the photographic cream-surface scene fills the entire frame edge-to-edge, dish of powder and scoop slightly off-centre per rule-of-thirds, dog head entering from the right, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['food-bowl', 'sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article collagene-chien-bienfaits-dosage le 2026-07-26. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-alimentation-poisson-chien-guide',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo on a warm cream linen surface: a fresh cooked salmon fillet on a light wooden board, flaked slightly to show texture, with fresh dill and lemon wedges beside it, a small empty pale ceramic dog bowl nearby, and a friendly curious light-golden-coated dog leaning its head in from the right, sniffing toward the fish. Mixed-media editorial style: lifestyle photo with subtle hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, soft rose #FFD6E3 accent, hints of blue #C8DCFF and amber #FFE8B5 on confetti, small drawn paw-print and sparkle.',
    composition:
      'Full-bleed: the fish, board, bowl and dog fill the entire frame edge-to-edge, touching all four borders; subject slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle', 'confetti'],
    notes:
      "Featured image auto-générée pour l'article alimentation-poisson-chien-guide le 2026-08-03. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-meilleure-gamelle-anti-glouton-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo: a happy golden retriever eating from a textured slow-feeder dog bowl with maze ridges, snout lowered close to the bowl, kibble scattered on a warm sunlit wooden floor. Mixed-media editorial style: photorealistic dog and bowl with subtle hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, amber #FFE8B5 confetti burst, rose #FFD6E3 paw print, small orange #E8622A sparkle accent.',
    composition:
      'Full-bleed: the dog, the slow-feeder bowl and the sunlit wooden floor fill the entire frame edge-to-edge, touching all four borders; dog and bowl slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['confetti', 'paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article meilleure-gamelle-anti-glouton-chien le 2026-08-04. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-mange-noix-macadamia-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo shot from a slightly elevated angle on a wooden kitchen table: a small ceramic bowl of whole macadamia nuts, shells cracked open with pale cream kernels visible, sits close to camera, and just behind it a curious golden-coated dog leans in with head tilted, nose close to the bowl, alert but not eating. Mixed-media editorial style: photorealistic dog and bowl with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, rose #FFD6E3 paw print, small orange #E8622A sparkle as a gentle alert accent.',
    composition:
      'Full-bleed: the dog, the bowl of nuts and the wooden table fill the entire frame edge-to-edge, touching all four borders; bowl and dog slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article chien-mange-noix-macadamia-urgence le 2026-08-09. Catégorie Urgences & Intoxications — ton rose + accent orange. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-setter-irlandais',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of an Irish Setter dog, glossy mahogany-red silky coat, long feathered drooping ears, elegant narrow head with a long refined muzzle, dark almond-shaped eyes, black nose, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight 3/4 angle.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['party-hat'],
    notes:
      "Featured image auto-générée pour l'article nourriture-setter-irlandais le 2026-08-10. Portrait race unique (règle Race), pas de fallback breed générique. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-alimentation-chien-sportif-avant-apres-effort',
    group: 'articles',
    ratio: '3:2',
    tone: 'blue',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo on a rustic light wood table: homemade oat-and-chicken recovery bites for an active dog, stacked and scattered, next to rolled oats, a halved sweet potato, shredded cooked chicken, a cracked egg, a small ceramic jug of oil, and a softly coiled dog leash in the background suggesting sport and activity. Mixed-media editorial style: photorealistic food scene with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, blue #C8DCFF pill, rose #FFD6E3 paw print, green #C2F0D5 running-dog silhouette, small orange #E8622A sparkle accent.',
    composition:
      'Full-bleed: the food, ingredients and leash fill the entire frame edge-to-edge, touching all four borders; subject slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle', 'confetti'],
    notes:
      "Featured image auto-générée pour l'article alimentation-chien-sportif-avant-apres-effort le 2026-08-12. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-bull-terrier',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of a Bull Terrier dog, distinctive long egg-shaped downward-sloping head profile, small deep-set dark triangular eyes set close together, small thin erect ears carried close together, short glossy pure-white coat, black nose, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight 3/4 angle.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['paw-print'],
    notes:
      "Featured image auto-générée pour l'article nourriture-bull-terrier le 2026-08-15. Portrait race unique (règle Race), pas de fallback breed générique. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-recette-biscuits-pomme-cannelle-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo shot from a slightly elevated angle on a warm rustic light wood table: a small baking tray of freshly baked round dog biscuits in a warm golden-oat color, next to a halved red apple showing its core removed, a cinnamon stick, a scattering of rolled oats, and a cracked egg, and leaning in from the right a friendly curious light-golden-coated dog with head tilted, nose close to the tray, calm and inquisitive. Mixed-media editorial style: photorealistic lifestyle photo base combined with subtle hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, amber #FFE8B5 on the biscuits and oats, soft rose #FFD6E3 paw-print accent, small orange #E8622A sparkle accent, hint of green #C2F0D5 on a small drawn leaf.',
    composition:
      'Full-bleed: the tray, apple, ingredients and dog fill the entire frame edge-to-edge, touching all four borders; subject slightly off-centre per rule-of-thirds; shallow depth of field with soft warm cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle', 'confetti'],
    notes:
      "Featured image auto-générée pour l'article recette-biscuits-pomme-cannelle-chien le 2026-08-16. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-alimentation-chien-grande-race-adulte-guide',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo in a sunlit warm cream kitchen: a large adult German-Shepherd-type dog with tan-and-black coat standing beside a large round cream ceramic bowl generously filled with kibble, calm attentive expression, natural daylight from the upper-left, soft film grain, shallow depth of field. Mixed-media editorial style: photorealistic dog and bowl with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, amber #FFE8B5 drawn bone near the bowl, small orange #E8622A sparkle accent above the bowl.',
    composition:
      'Full-bleed: the dog, the bowl and the sunlit kitchen scene fill the entire frame edge-to-edge, touching all four borders; dog slightly off-centre per rule-of-thirds, bowl in the lower third; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['bone', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article alimentation-chien-grande-race-adulte-guide le 2026-08-17. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-braque-hongrois',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of a Vizsla (Braque Hongrois), sleek short golden-rust copper coat, lean elegant athletic build, refined long muzzle, medium-set rounded drop ears held close to the head, warm amber-hazel eyes, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight 3/4 angle.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['party-hat'],
    notes:
      "Featured image auto-générée pour l'article nourriture-braque-hongrois le 2026-08-18. Portrait race unique (règle Race), pas de fallback breed générique. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-boire-lait',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo in a warm sunlit kitchen: a happy calm friendly dog sitting beside a small ceramic bowl filled with milk on a light wooden table, a few drops of milk visible on the table surface, soft natural daylight from the side, warm cream kitchen backdrop softly blurred. Mixed-media editorial style: photorealistic dog and bowl with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, rose #FFD6E3 confetti scattered above, small amber #FFE8B5 sparkle accent near the bowl.',
    composition:
      'Full-bleed: the dog, the bowl of milk and the sunlit kitchen scene fill the entire frame edge-to-edge, touching all four borders; dog slightly off-centre per rule-of-thirds, bowl in the lower third; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['confetti', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-boire-lait le 2026-08-19. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-mange-poireau-urgence',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo in a warm home kitchen: a curious medium-sized tan dog with a tilted head sits beside a wooden countertop where whole fresh leeks and sliced leek rounds are laid out, a small kitchen knife nearby, soft natural daylight from a window, shallow depth of field. Mixed-media editorial style: photorealistic dog and leeks with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, rose #FFD6E3 paw print, small orange #E8622A sparkle as a gentle alert accent above the leeks.',
    composition:
      'Full-bleed: the dog, the countertop and the leeks fill the entire frame edge-to-edge, touching all four borders; dog and leeks slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article chien-mange-poireau-urgence le 2026-08-23. Catégorie Urgences & Intoxications — ton rose + accent orange. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-recette-patee-maison-dinde-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo in a warm sunlit kitchen: a rustic ceramic bowl filled with a homemade turkey stew for a dog (shredded cooked turkey breast, mashed sweet potato, chopped green beans) on a wooden countertop, with a curious golden-coated dog leaning in from the side, nose reaching toward the bowl, calm happy expression, soft natural daylight from the upper-left, shallow depth of field. Mixed-media editorial style: photorealistic dog and bowl with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, amber #FFE8B5 illustrated food bowl icon, rose #FFD6E3 paw print.',
    composition:
      'Full-bleed: the dog, the bowl of turkey stew and the sunlit kitchen counter fill the entire frame edge-to-edge, touching all four borders; dog and bowl on rule-of-thirds on opposite sides; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['food-bowl', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article recette-patee-maison-dinde-chien le 2026-08-24. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-fontaine-eau-chien-comment-choisir',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo in a warm sunlit kitchen corner: a friendly golden-coated dog drinking from a modern circulating pet water fountain, tongue touching a small flowing stream of water, water droplets caught mid-air, fountain on a light wood floor beside a pale rug. Mixed-media editorial style: photorealistic dog and fountain with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, blue #C8DCFF hand-drawn water-drop shapes, rose #FFD6E3 paw print, small orange #E8622A sparkle accent near the water stream.',
    composition:
      'Full-bleed: the dog, the fountain and the sunlit kitchen floor fill the entire frame edge-to-edge, touching all four borders; dog and fountain slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article fontaine-eau-chien-comment-choisir le 2026-08-28. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-recette-patee-maison-lapin-chien-2',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A single full-frame editorial lifestyle photograph: a rustic ceramic bowl filled with homemade dog food (shredded cooked rabbit meat mixed with mashed orange sweet potato) on a warm wooden table, a small glass bottle of oil beside it, and a curious golden-cream dog with floppy ears resting its chin on the table edge next to the bowl. Mixed-media editorial style: photorealistic lifestyle photo base combined with hand-drawn gouache decorations layered on top (paw print, stylised bone, sparkle), contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, soft rose #FFD6E3 paw print, amber #FFE8B5 bone doodle, small orange #E8622A sparkle accent.',
    composition:
      'Full-bleed: the bowl, oil bottle and dog fill the entire frame edge-to-edge, touching all four borders; subject slightly off-centre per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'bone', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article recette-patee-maison-lapin-chien le 2026-08-30. Filename suffixé -2 (collision de nom locale côté outil Nano Banana lors de la régénération pour obtenir un cadrage plein-cadre correct). Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-manger-figue',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo on a warm sunlit wooden table: a few ripe purple figs, one cut in half showing pink flesh, arranged next to a small pale ceramic dog bowl, and a friendly curious light-golden-coated dog leaning its head in from the right, sniffing toward the figs, calm happy expression, soft natural daylight from the upper-left, shallow depth of field. Mixed-media editorial style: photorealistic dog and figs with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, rose #FFD6E3 paw print, amber #FFE8B5 sparkle accent, green #C2F0D5 drawn leaf.',
    composition:
      'Full-bleed: the figs, bowl and dog fill the entire frame edge-to-edge, touching all four borders; figs and bowl slightly off-centre per rule-of-thirds, dog entering frame from the right; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-manger-figue le 2026-08-31. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-bichon-havanais',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of a Bichon Havanese dog (Bichon Havanais), long silky wavy cream-and-fawn coat cascading over the head, ears and body, drop ears covered in long soft fur framing the face, dark round expressive eyes, small black nose, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight 3/4 angle, head-and-shoulders framing.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['party-hat'],
    notes:
      "Featured image auto-générée pour l'article nourriture-bichon-havanais le 2026-09-09. Portrait race unique (règle Race), pas de fallback breed générique. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-recette-croquettes-maison-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo on a warm rustic light-wood kitchen table: a parchment-lined baking tray covered in small homemade golden-brown square dog kibble cubes, freshly oven-dried, a small cream ceramic dog bowl filled with the same cubes, a halved carrot, courgette slices, a cracked egg shell and a light dusting of rice flour, and a friendly curious light-golden-coated dog leaning its head in from the right, nose close to the tray, soft natural daylight from the upper-left. Mixed-media editorial style: photorealistic scene with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant background bokeh, amber #FFE8B5 bone doodle, rose #FFD6E3 paw print, small orange #E8622A sparkle accent.',
    composition:
      'Full-bleed: the tray, bowl, ingredients and dog fill the entire frame edge-to-edge, touching all four borders; tray left-of-centre and dog on the right third per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['bone', 'paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article recette-croquettes-maison-chien le 2026-09-23. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-megaoesophage-chien-alimentation',
    group: 'articles',
    ratio: '3:2',
    tone: 'green',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo in a warm sunlit home kitchen: a calm friendly light-golden Labrador-type dog sitting fully upright inside a simple light-wood upright feeding chair (Bailey-chair style), front paws resting on a wooden ledge, and on the ledge a small cream ceramic bowl holding a few round soft meatball-shaped portions of wet dog food, warm natural daylight from the upper-left, shallow depth of field. Mixed-media editorial style: photorealistic photo base with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant, rose #FFD6E3 paw print, amber #FFE8B5 sparkle with a tiny orange #E8622A accent.',
    composition:
      'Full-bleed: the dog, the wooden feeding chair, the bowl and the sunlit kitchen fill the entire frame edge-to-edge, touching all four borders; dog slightly right of centre per rule-of-thirds, bowl in the lower-left third; shallow depth of field with soft photographic kitchen bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article megaoesophage-chien-alimentation le 2026-09-24. Catégorie Santé — ton green. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-manger-clementine-orange',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photo on a warm sunlit light-wood kitchen table: a few fresh clementines and a halved orange, one clementine peeled and opened into segments with the peel set aside, two or three single segments placed in a small cream ceramic dog bowl, and a friendly curious light-golden-coated dog leaning its head in from the right, nose close to the bowl, calm inquisitive expression, soft natural daylight from the upper-left. Mixed-media editorial style: photorealistic photo base with hand-drawn gouache decorations layered on top, contour #1A1109. Palette: cream #FAFAF8 dominant, soft rose #FFD6E3 paw print, amber #FFE8B5 confetti, green #C2F0D5 drawn leaf, tiny orange #E8622A sparkle accent.',
    composition:
      'Full-bleed: the table, fruit, bowl and dog fill the entire frame edge-to-edge, touching all four borders; bowl slightly left of centre and dog on the right third per rule-of-thirds; shallow depth of field with warm cream photographic kitchen bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle', 'confetti'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-manger-clementine-orange le 2026-09-25. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-shar-pei',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of a Chinese Shar-Pei dog, deep wrinkled loose skin covering the face and shoulders, small triangular folded ears, broad hippopotamus-shaped muzzle with a blue-black tongue slightly visible, short bristly sandy coat, small dark almond eyes framed by skin folds, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight 3/4 angle, head-and-shoulders framing.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['paw-print'],
    notes:
      "Featured image auto-générée pour l'article nourriture-shar-pei le 2026-09-25. Portrait race unique (règle Race), pas de fallback breed générique. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-distributeur-croquettes-automatique-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      "Editorial mixed-media lifestyle photograph: a curious golden-cream medium-size dog sits attentively on a warm wooden kitchen floor watching croquettes drop from a white-and-cream automatic pet food dispenser into its bowl, warm natural daylight from the upper-left, cozy home interior with soft cream cabinetry. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, rose #FFD6E3 paw print near the dog's paws, amber #FFE8B5 sparkle above the dispenser chute.",
    composition:
      'Full-bleed: the dog, dispenser and kitchen scene fill the entire frame edge-to-edge, dog framed left-of-centre per rule-of-thirds, dispenser and falling croquettes in the right third at bowl height, soft cream photographic bokeh spread across the whole frame. No reserved blank cream band, column or margin for text.',
    decorations: ['paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article distributeur-croquettes-automatique-chien le 2026-09-26. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-congeler-repas-maison-chien-guide',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      "Editorial mixed-media lifestyle photograph on a warm kitchen counter: several labeled resealable freezer bags and small stackable freezer-safe glass containers filled with visible portions of home-cooked dog food (shredded meat, rice, diced carrots and green beans), a light dusting of frost visible on one bag, arranged next to an open chest freezer drawer softly blurred in the background, and a curious light-golden-coated dog leaning its head in from the right, nose close to the containers, calm attentive expression, warm natural daylight from the upper-left. Mixed-media: photographic lifestyle base with hand-drawn gouache decorations, contour #1A1109. Palette: cream #FAFAF8 dominant, blue #C8DCFF hand-drawn snowflake-like sparkle above the frost, rose #FFD6E3 illustrated food bowl icon, amber #FFE8B5 paw print.",
    composition:
      'Full-bleed: the counter, bags, containers and dog fill the entire frame edge-to-edge, touching all four borders; containers and bags slightly off-centre per rule-of-thirds, dog entering frame from the right at container height; shallow depth of field with soft warm cream photographic bokeh spread across the whole frame; no reserved blank cream band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['sparkle', 'food-bowl', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article congeler-repas-maison-chien-guide le 2026-09-27. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-manger-petits-pois',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph in a warm cream kitchen: a curious golden-coated dog with soft floppy ears and a calm inquisitive expression rests a paw on a rustic oak table beside a white ceramic bowl filled with bright green fresh peas, a few loose peas and an open pea pod on the table, soft natural daylight from the upper-left. Hand-drawn gouache overlay with contour #1A1109: small amber party hat on the dog, sparkle and pastel green and pink confetti dots near the bowl.',
    composition:
      'Full-bleed: the dog, the bowl of peas and the cream kitchen fill the entire frame edge-to-edge, dog slightly left of centre and bowl in the lower-right third per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['party-hat', 'sparkle', 'confetti'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-manger-petits-pois le 2026-10-11. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-recette-muffins-sales-poulet-courgette-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph shot from a slightly elevated angle on a warm rustic light-wood kitchen table: a metal muffin tin holding freshly baked golden-brown savory mini muffins for dogs with flecks of grated courgette, carrot and shredded chicken visible in the crumb, one muffin broken open in the foreground, a halved courgette, a carrot, a cracked egg and a small bowl of rolled oats beside the tin, and a friendly curious light-golden-coated dog leaning its head in from the right, nose close to the muffins, calm inquisitive expression, soft natural daylight from the upper-left. Hand-drawn gouache overlay with contour #1A1109: amber paw print, orange sparkle above the muffins, pastel rose and green confetti dots.',
    composition:
      'Full-bleed: the tin, ingredients and dog fill the entire frame edge-to-edge, touching all four borders; tin left-of-centre and dog on the right third per rule-of-thirds; shallow depth of field with warm cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle', 'confetti'],
    notes:
      "Featured image auto-générée pour l'article recette-muffins-sales-poulet-courgette-chien le 2026-10-11. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-gamelle-chien-inox-ceramique-plastique-silicone',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph on a warm sunlit light-wood kitchen counter: four empty dog bowls in a gentle row, each in a different material (brushed stainless steel, cream glazed ceramic, pale blue plastic, sage-green foldable silicone), and a friendly curious light-golden-coated dog leaning its head in from the right with a calm inquisitive expression, nose near the bowls. Hand-drawn gouache overlay with contour #1A1109: rose paw print, amber sparkle above the steel bowl, small blue and amber confetti.',
    composition:
      'Full-bleed: the counter, the four bowls and the dog fill the entire frame edge-to-edge, touching all four borders; bowls left-of-centre and dog on the right third per rule-of-thirds; shallow depth of field with soft cream photographic kitchen bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle', 'confetti'],
    notes:
      "Featured image auto-générée pour l'article gamelle-chien-inox-ceramique-plastique-silicone le 2026-10-12. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chataignes-marrons-inde-chien-difference-danger',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph on a warm sunlit rustic light-wood table in autumn: a small cream ceramic dog bowl holding a few peeled cooked golden-beige chestnuts, beside an open spiky green chestnut husk showing glossy brown chestnuts, dry autumn leaves, and a friendly curious light-golden-coated dog leaning its head in from the right with a calm inquisitive expression, nose close to the bowl, soft natural daylight from the upper-left. Hand-drawn gouache overlay with contour #1A1109: amber sparkle above the bowl, rose paw print, small pastel green drawn leaf, tiny orange accent.',
    composition:
      'Full-bleed: the table, bowl, chestnut husk and dog fill the entire frame edge-to-edge, touching all four borders; bowl and husk left-of-centre and dog on the right third per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article chataignes-marrons-inde-chien-difference-danger le 2026-10-13. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-recette-patee-maison-canard-chien',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph on a warm cream kitchen surface: a handmade ceramic bowl of homemade dog pâté (shredded cooked duck meat, mashed orange sweet potato, small carrot cubes) in the lower right, a golden retriever with head tilted looking curiously at the bowl from the left, a wooden board with a few cooked duck slices and a sprig of thyme behind, soft natural daylight from the upper-left. Hand-drawn gouache overlay with contour #1A1109: amber stylised bone, sparkle, rose paw print.',
    composition:
      'Full-bleed: the dog, the bowl and the wooden board fill the entire frame edge-to-edge, touching all four borders; dog on the left third and bowl in the lower right per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['bone', 'sparkle', 'paw-print'],
    notes:
      "Featured image auto-générée pour l'article recette-patee-maison-canard-chien le 2026-10-14. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-nourriture-springer-spaniel-anglais',
    group: 'articles',
    ratio: '3:2',
    tone: 'amber',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'A chest-up editorial portrait of an English Springer Spaniel, liver-and-white coat with a white blaze on the face and liver-brown patches around the eyes and ears, long soft feathered pendant ears, square muzzle, calm friendly inquisitive expression, warm cream studio backdrop, soft natural daylight from the upper-left, gentle catch-light in the eyes, slight 3/4 angle, head-and-shoulders framing.',
    composition:
      'Full-bleed: the dog and the warm cream studio scene fill the entire frame edge-to-edge, dog framed head-shoulders slightly off-centre per rule-of-thirds, shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin.',
    decorations: ['party-hat'],
    notes:
      "Featured image auto-générée pour l'article nourriture-springer-spaniel-anglais le 2026-10-15. Portrait race unique (règle Race), pas de fallback breed générique. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-biotine-chien-bienfaits-dosage-v2',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph: a glossy golden Labrador retriever sitting on a warm cream wooden floor at a 3/4 angle, shiny healthy short coat in soft natural daylight from the upper-left, calm curious expression, a small cream ceramic bowl in front holding egg yolks with a slice of beef liver beside it. Hand-drawn gouache overlay with contour #1A1109: small amber party hat on the dog, stylised rose bone floating near the bowl, tiny green and orange sparkles.',
    composition:
      'Full-bleed: the dog, the bowl and the sunlit cream wooden floor fill the entire frame edge-to-edge, dog left-of-centre and bowl in the lower-right third per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['party-hat', 'bone', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article biotine-chien-bienfaits-dosage le 2026-10-16. Filename suffixé -v2 (une image orpheline art-biotine-chien-bienfaits-dosage.jpeg existait déjà sur le repo). Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-manger-amandes',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph on a warm cream linen surface: a small rustic wooden bowl of whole raw almonds with a few almonds scattered in the foreground, and a curious light-golden-coated dog leaning in from the right with its nose close to the bowl, calm inquisitive expression, soft natural daylight from the upper-left. Hand-drawn gouache overlay with contour #1A1109: rose paw print and amber sparkle near the bowl, tiny orange accent.',
    composition:
      'Full-bleed: the bowl, almonds, linen surface and dog fill the entire frame edge-to-edge, touching all four borders; bowl slightly left of centre and dog on the right third per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-manger-amandes le 2026-10-17. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-recette-riz-poulet-chien-diete-legere',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph in a warm cream kitchen: a ceramic dog bowl filled with soft white rice and shredded chicken breast with gentle steam on a wooden table, and a calm friendly golden Labrador-type dog with a slightly tilted head sitting behind it, eyes on the bowl, soft natural daylight from the upper-left. Hand-drawn gouache overlay with contour #1A1109: small amber party hat on the dog, stylised bone and sparkle near the bowl.',
    composition:
      'Full-bleed: the dog, the bowl and the warm cream kitchen fill the entire frame edge-to-edge, touching all four borders; dog left-of-centre and bowl in the lower-right third per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['party-hat', 'bone', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article recette-riz-poulet-chien-diete-legere le 2026-10-18. Slot déclaré hors manifest principal (taille du fichier).",
  },
  {
    id: 'art-chien-peut-manger-cacahuetes',
    group: 'articles',
    ratio: '3:2',
    tone: 'rose',
    imageReady: true,
    ext: 'jpeg',
    subject:
      'Editorial mixed-media lifestyle photograph on a warm cream linen surface: a small rustic wooden bowl of shelled raw peanuts with a few peanuts scattered in the foreground, and a calm friendly golden-coated dog with a slightly tilted head leaning in from the right, nose near the bowl, curious inquisitive expression, soft natural daylight from the upper-left. Hand-drawn gouache overlay with contour #1A1109: rose paw print and amber sparkle near the bowl, tiny orange accent.',
    composition:
      'Full-bleed: the bowl, peanuts, linen surface and dog fill the entire frame edge-to-edge, touching all four borders; bowl slightly left of centre and dog on the right third per rule-of-thirds; shallow depth of field with soft cream photographic bokeh spread across the whole frame; no reserved blank band, column or text margin; composed to survive a centred 16:9 / 4:3 / square crop.',
    decorations: ['paw-print', 'sparkle'],
    notes:
      "Featured image auto-générée pour l'article chien-peut-manger-cacahuetes le 2026-10-19. Slot déclaré hors manifest principal (taille du fichier).",
  },
]

/** Résout un slot additionnel par id (fallback de `getSlotById`). */
export function getExtraSlotById(id: string): ImageSlot | undefined {
  return EXTRA_IMAGE_SLOTS.find((s) => s.id === id)
}
