import type { Sexe, Style } from './noms'

// @cdc V3 SEO noms — noms ajoutés pour les pages filles (lettres A, B, C de l'année, porte-bonheur, rigolo).
// Même format que lib/outils/noms.ts : « Nom sexe sens? » séparés par « ; ». Doublons ignorés à la fusion.

export const EXTRA: Partial<Record<Style, string>> = {
  anglais: 'Balto m;Bandit m;Banjo m;Baxter m;Benji m;Billie f;Blossom f;Bonnie f;Brandy f;Bubble f;Buster m;Buzz m;Byron m;Betty f;Blues m;Bobby m;Boss m;Brownie x;Barney m;Bentley m;Blake m;Bradley m;Brooklyn f;Bunny f;Beverly f;Bridget f;Archie m;Alfie m;Abby f;Ashley f;Aspen x;Austin m;Avery f;Ace m;Amber f;Angel f;Annie f;Apple f;Ariel f;Arthur m;Casper m;Chester m;Chloe f;Cindy f;Clyde m;Cody m;Cookie x;Cooper m;Copper m;Crystal f;Cupcake f;Curtis m;Candy f;Carter m;Cassie f;Chelsea f;Chip m;Cleo f;Clover f;Colby m',
  retro: 'Basile m;Bertrand m;Benoît m;Bernadette f;Berthe f;Blanche f;Babette f;Bérénice f;Bettina f;Boris m;Bruno m;Brutus m;Boudu m;Baron m;Barbara f;Barnabé m;Augustine f;Adèle f;Agathe f;Albane f;Alphonse m;Amédée m;Anatole m;Armand m;Arsène m;Auguste m;Aimé m;Alice f;Capucine f;Célestin m;César m;Charles m;Clémence f;Colombe f;Constance f;Corentin m;Cyprien m;Camille x;Cunégonde f;Cosette f;Clotaire m',
  court: 'Bob m;Bub x;Bea f;Bix m;Biba f;Bly x;Bop x;Brio m;Bud m;Bali f;Baya f;Bijou x;Bulle f;Bolt m;Boy m;Ali m;Ava f;Axe m;Aya f;Ady f;Abel m;Alma f;Ana f;Ayo m;Ari m;Cap m;Coco x;Cid m;Cali f;Cora f;Cléo f;Cox m;Cybèle f;Cuba x;Cara f',
  gourmand: 'Bambou m;Banane f;Basilic m;Beignet m;Berlingot m;Bergamote f;Biscotte f;Bounty m;Brownie x;Burger m;Bretzel m;Blinis m;Abricot m;Amande f;Anis x;Ananas m;Avocat m;Câpre f;Cacao m;Cajou m;Calisson m;Canelé m;Capuccino m;Carambar m;Cassis m;Cerise f;Chantilly f;Chocolat m;Churros m;Citron m;Clafoutis m;Crêpe f;Croquette f;Cupcake f',
  mythologie: 'Balder m;Bastet f;Bellérophon m;Borée m;Brigid f;Bragi m;Athos m;Aphrodite f;Ariane f;Arès m;Astrée f;Aurore f;Andromède f;Antigone f;Apis m;Asgard x;Cassandre f;Castor m;Céphée m;Cerbère m;Circé f;Clio f;Cupidon m;Cybèle f;Cyclope m;Callisto f',
  japonais: 'Botan f pivoine;Bunta m;Benkei m;Ayame f iris;Azuki x haricot rouge;Aki x automne;Ame f pluie;Chibi x petit;Chiyo f;Chika f',
  'porte-bonheur': 'Lucky x;Félix m heureux;Fortune f;Chance f;Trèfle x;Hope f espoir;Joy f joie;Jade f;Mazal x chance en hébreu;Felicity f;Bonheur m;Beatrix f celle qui rend heureuse;Benoît m béni;Benedict m béni;Baraka x bénédiction;Amulette f;Ambre f;Aurore f;Asher m heureux;Célestine f;Comète f;Cocagne f;Destiny f;Étoile f;Fétiche m;Gaïa f;Kiko f;Lys f;Merlin m;Mascotte f;Nirvana f;Oz m;Paix f;Pépite f;Prosper m;Sunny x soleil;Talisman m;Victoire f',
  rigolo: 'Patate x;Saucisse f;Cornichon m;Ravioli m;Chaussette f;Pantoufle f;Gribouille x;Bidule m;Bouboule m;Bouille f;Brindille f;Bigoudi m;Bulldozer m;Banjo m;Bolognaise f;Biscotte f;Andouille f;Asticot m;Arsouille m;Cacahuète f;Cachou m;Chips x;Choupette f;Cracotte f;Crapule f;Croquignol m;Pistou m;Pruneau m;Ratatouille f;Sushi x;Tartine f;Zigoto m;Moustique m;Pompon m;Grizzli m;Nugget m;Kebab m',
}

export const EXTRA_STYLES: { id: Style; label: string }[] = [
  { id: 'porte-bonheur', label: 'Porte-bonheur' },
  { id: 'rigolo', label: 'Rigolo' },
]

export type { Sexe }
