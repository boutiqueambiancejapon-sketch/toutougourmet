// @cdc marques — friandises, produits à mâcher et compléments Dog Chef (catalogue officiel relevé le 20/12/2026,
// ~/docs/dogchef-catalogue-20261220.json). Ni constituants analytiques ni prix publics : pas de note sur 100, juste la
// liste et la composition. Aucune promesse de santé reprise du site (règle du propriétaire et du cahier des charges).
export interface DogChefExtra { nom: string; famille: 'Friandise' | 'À mâcher' | 'Complément'; compo: string }

export const DOGCHEF_EXTRAS: DogChefExtra[] = [
  { nom: 'Beefy', famille: 'Friandise', compo: 'Tendons de bœuf séchés, 100 % bœuf' },
  { nom: 'Chicky', famille: 'Friandise', compo: 'Filets de poulet séchés, 100 % poulet' },
  { nom: 'Beefy crunchy', famille: 'Friandise', compo: 'Bœuf séché à l’air, 100 % bœuf' },
  { nom: 'Deery softy', famille: 'Friandise', compo: 'Petites bouchées tendres, 99 % cerf' },
  { nom: 'Ducky softy', famille: 'Friandise', compo: 'Petites bouchées tendres, 99 % canard' },
  { nom: 'Chicky Tasty', famille: 'Friandise', compo: 'Poulet frais lyophilisé, 98 % poulet' },
  { nom: 'Bois d’olivier (os ou bâton)', famille: 'À mâcher', compo: 'Bois d’olivier enrichi en huile d’olive' },
  { nom: 'Bois de cerf', famille: 'À mâcher', compo: 'Bois de cerf tranché, en 3 tailles' },
  { nom: 'Puppy Booster', famille: 'Complément', compo: 'Poudre pour chiot : phosphate de calcium, levure de bière, choline, églantier, spiruline' },
  { nom: 'Senior Booster', famille: 'Complément', compo: 'Poudre pour chien âgé : levure de bière, spiruline, glucosamine, curcuma' },
  { nom: 'ProTransit Booster', famille: 'Complément', compo: 'Poudre : levures et produits de fermentation, FOS, gingembre' },
  { nom: 'Mobility Booster', famille: 'Complément', compo: 'Poudre : églantier, levure de bière, glucosamine, MSM, chondroïtine' },
  { nom: 'Skin & Hair Booster', famille: 'Complément', compo: 'Huile : poisson, carthame, bourrache, lin' },
  { nom: 'Joint & Activity Booster', famille: 'Complément', compo: 'Huile : poisson, colza, lin, algues, curcuma' },
  { nom: 'Calm & Brain Booster', famille: 'Complément', compo: 'Huile : poisson, TCM de coco, chanvre, krill' },
]
