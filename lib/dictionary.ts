// Dictionnaire français étendu — 1500+ mots sur 15 catégories
// Couvre toutes les lettres praticables de l'alphabet

export const FRENCH_DICTIONARY: Record<string, Record<string, string[]>> = {
  animal: {
    A: ["Aigle","Alouette","Alligator","Alpaga","Âne","Antilope","Ara","Araignée","Autruche","Axolotl","Abeille","Albatros","Anguille"],
    B: ["Baleine","Bison","Blaireau","Bœuf","Brebis","Buffle","Belette","Bouc","Bouquetin","Brochet","Boa","Buffalo"],
    C: ["Canard","Castor","Cerf","Chameau","Chat","Cheval","Chèvre","Chien","Cigogne","Cobra","Coccinelle","Coq","Coyote","Crocodile","Chouette","Colibri","Caméléon","Cétacé"],
    D: ["Dauphin","Dindon","Dingo","Dromadaire","Dinde"],
    E: ["Écureuil","Éléphant","Élan","Émeu","Escargot","Épervier"],
    F: ["Faucon","Flamant","Fourmilier","Fourmi","Furet","Fennec"],
    G: ["Gazelle","Girafe","Gorille","Grizzly","Grenouille","Guépard"],
    H: ["Hamster","Hibou","Hippopotame","Hyène","Héron","Hérisson"],
    I: ["Ibis","Iguane","Impala"],
    J: ["Jaguar","Jument","Jars"],
    L: ["Lapin","Lézard","Libellule","Lièvre","Lion","Loup","Loutre","Lynx","Llama"],
    M: ["Manchot","Mante","Marsouin","Merle","Moufette","Mouton","Mule","Mulet","Moustique","Marmotte","Morse"],
    N: ["Narval","Nilgai"],
    O: ["Ocelot","Okapi","Orque","Ours","Oie","Otarie","Orang-outan"],
    P: ["Panda","Panthère","Paon","Perroquet","Phoque","Pieuvre","Pingouin","Piranha","Porc","Poulpe","Puma","Papillon","Pigeon","Poule"],
    R: ["Raton","Renard","Requin","Rhinocéros","Rat"],
    S: ["Salamandre","Sardine","Serpent","Singe","Souris","Suricate","Sanglier","Scorpion","Saumon"],
    T: ["Taupe","Taureau","Tigre","Tortue","Toucan","Truite"],
    V: ["Vache","Vautour","Vison","Vipère","Ver"],
  },
  fruit: {
    A: ["Abricot","Acerola","Airelle","Amande","Ananas","Avocat","Arbouse"],
    B: ["Banane","Bergamote","Brugnon","Baie","Bigarade"],
    C: ["Carambole","Cassis","Cerise","Citron","Clémentine","Coing","Cranberry","Coco","Canneberge"],
    D: ["Datte","Durian"],
    F: ["Figue","Fraise","Framboise"],
    G: ["Goyave","Grenade","Griotte","Groseille"],
    K: ["Kaki","Kiwi","Kumquat"],
    L: ["Litchi","Longan","Lime"],
    M: ["Mandarine","Mangoustan","Mangue","Melon","Mirabelle","Mûre","Myrtille"],
    N: ["Nectarine","Nèfle","Noix","Noisette"],
    O: ["Olive","Orange"],
    P: ["Pamplemousse","Papaye","Pastèque","Pêche","Poire","Pomme","Prune","Pomelo"],
    R: ["Raisin","Rambutan"],
    T: ["Tangelo","Tomate"],
    V: ["Vigne"],
  },
  pays: {
    A: ["Afghanistan","Afrique du Sud","Albanie","Algérie","Allemagne","Andorre","Angola","Argentine","Arménie","Australie","Autriche","Azerbaïdjan"],
    B: ["Bangladesh","Belgique","Bénin","Birmanie","Bolivie","Bosnie","Botswana","Brésil","Bulgarie","Burkina Faso","Burundi","Bélarus"],
    C: ["Cambodge","Cameroun","Canada","Chili","Chine","Chypre","Colombie","Congo","Corée du Sud","Costa Rica","Croatie","Cuba"],
    D: ["Danemark","Djibouti"],
    E: ["Équateur","Érythrée","Espagne","Estonie","Éthiopie","Égypte"],
    F: ["Fidji","Finlande","France"],
    G: ["Gabon","Gambie","Ghana","Géorgie","Grèce","Guatemala","Guinée"],
    H: ["Haïti","Honduras","Hongrie"],
    I: ["Inde","Indonésie","Irak","Iran","Irlande","Islande","Israël","Italie"],
    J: ["Jamaïque","Japon","Jordanie"],
    K: ["Kazakhstan","Kenya","Kirghizstan","Kosovo","Koweit"],
    L: ["Laos","Lettonie","Liban","Liberia","Libye","Liechtenstein","Lituanie","Luxembourg"],
    M: ["Macédoine","Madagascar","Malaisie","Mali","Malte","Maroc","Mauritanie","Mexique","Moldavie","Monaco","Mongolie","Mozambique"],
    N: ["Namibie","Népal","Nicaragua","Niger","Nigeria","Norvège","Nouvelle-Zélande"],
    O: ["Oman","Ouganda"],
    P: ["Pakistan","Panama","Paraguay","Pays-Bas","Pérou","Philippines","Pologne","Portugal"],
    R: ["République tchèque","Roumanie","Russie","Rwanda"],
    S: ["Sénégal","Serbie","Singapour","Slovaquie","Slovénie","Somalie","Soudan","Suède","Suisse","Syrie","Sri Lanka"],
    T: ["Tadjikistan","Tanzanie","Tchad","Thaïlande","Togo","Tunisie","Turquie","Taiwan"],
    V: ["Venezuela","Viêtnam"],
  },
  ville: {
    A: ["Aberdeen","Abidjan","Abuja","Accra","Addis Abeba","Alger","Amsterdam","Ankara","Anvers","Athènes","Auckland"],
    B: ["Bagdad","Bangkok","Barcelone","Belgrade","Berlin","Berne","Bogota","Bordeaux","Brasilia","Bruxelles","Budapest","Buenos Aires"],
    C: ["Caire","Casablanca","Chicago","Copenhague"],
    D: ["Dakar","Dallas","Damas","Delhi","Doha","Dubai","Dublin","Dijon"],
    E: ["Édimbourg"],
    F: ["Florence","Francfort"],
    G: ["Genève","Glasgow","Guadalajara"],
    H: ["Hambourg","Hanoï","Havane","Helsinki","Hong Kong"],
    I: ["Istanbul"],
    J: ["Jakarta","Jérusalem","Johannesburg"],
    K: ["Kaboul","Karachi","Katmandou","Kiev","Kinshasa","Kuala Lumpur","Kyoto"],
    L: ["Lagos","Lahore","Lisbonne","Liverpool","Londres","Los Angeles","Luxembourg","Lyon","Lima","Lille"],
    M: ["Madrid","Manila","Marseille","Melbourne","Mexico","Milan","Minsk","Montréal","Moscou","Munich","Montpellier"],
    N: ["Nairobi","Naples","New York","Nice","Nantes"],
    O: ["Osaka","Oslo","Ottawa"],
    P: ["Paris","Pékin","Prague","Porto"],
    R: ["Rabat","Riyad","Rome","Rotterdam","Rio","Rennes"],
    S: ["Santiago","Séoul","Shanghai","Singapour","Sofia","Stockholm","Sydney","Seville","Strasbourg"],
    T: ["Taipei","Tanger","Tokyo","Tunis","Toronto","Toulouse","Tel Aviv"],
    V: ["Varsovie","Vienne","Venise","Vancouver"],
  },
  prenom: {
    A: ["Aaron","Adèle","Adrien","Alexis","Alice","Alicia","Anaïs","André","Antoine","Arthur","Axel","Aya","Alexandre","Amélie","Anna"],
    B: ["Baptiste","Benjamin","Bérengère","Benoît","Béatrice","Bastien","Barbara","Bruno","Brigitte"],
    C: ["Camille","Charles","Charlotte","Chloé","Clara","Clément","Clothilde","Constance","Corentin","Céline","Christophe","Claire"],
    D: ["Damien","David","Delphine","Denis","Diane","Dimitri","Dylan","Dominique","Daniel"],
    E: ["Edgar","Édouard","Elisa","Elise","Elodie","Émile","Emilie","Emma","Éric","Estelle","Eva","Étienne"],
    F: ["Fabien","Fanny","Florent","Florine","François","Frédéric","Flora","Florence","Félix"],
    G: ["Gabriel","Gaëlle","Gauthier","Gilles","Grégoire","Guillaume","Georges"],
    H: ["Hélène","Henri","Hugo","Hector"],
    I: ["Inès","Iris","Ivan","Isabelle"],
    J: ["Jacques","Jean","Joëlle","Jonas","Jonathan","Julien","Juliette","Justine","Julie","Joséphine"],
    K: ["Karine","Kevin","Kilian","Karim"],
    L: ["Laetitia","Laura","Laurent","Laure","Léa","Léo","Liam","Lise","Louise","Lucie","Lucas","Luc","Luna","Lola"],
    M: ["Maëlle","Maëva","Manon","Marc","Marie","Martin","Mathieu","Mathilde","Maxime","Mélissa","Morgane","Marion","Margaux"],
    N: ["Nathan","Nicolas","Nina","Noé","Noémie","Nora","Nathalie","Nadia","Noël"],
    O: ["Océane","Olivia","Olivier"],
    P: ["Paul","Pierre","Pauline","Perrine","Philippe","Priscilla","Patricia"],
    R: ["Raphaël","Renaud","Romain","Rose","Rosalie"],
    S: ["Sarah","Simon","Soline","Sophie","Sébastien","Sylvie","Samuel","Stéphane"],
    T: ["Théo","Thomas","Thibault","Tiphaine","Tom","Tristan","Timothée"],
    V: ["Valentine","Valentin","Victoire","Victor","Violette","Virginie","Valerie","Vincent"],
  },
  metier: {
    A: ["Acteur","Agriculteur","Architecte","Archiviste","Artisan","Astronaute","Avocat","Analyste","Artiste"],
    B: ["Boulanger","Boucher","Botaniste","Bibliothécaire","Banquier","Biologiste"],
    C: ["Carreleur","Chanteur","Charpentier","Chef","Chimiste","Chirurgien","Coiffeur","Comptable","Conducteur","Cuisinier","Chauffeur"],
    D: ["Danseur","Dentiste","Designer","Détective","Diplomate","Directeur","Documentariste"],
    E: ["Écrivain","Économiste","Éducateur","Électricien","Enseignant","Épicier","Ergothérapeute"],
    F: ["Facteur","Fleuriste","Footballeur","Forgeron","Formateur","Fermier"],
    G: ["Géologue","Gendarme","Gestionnaire","Graphiste","Guide"],
    H: ["Historien","Horloger","Humoriste"],
    I: ["Illustrateur","Infirmier","Ingénieur","Interprète","Informaticien"],
    J: ["Jardinier","Journaliste","Juge","Juriste"],
    K: ["Kinésithérapeute"],
    L: ["Libraire","Logisticien"],
    M: ["Maçon","Magistrat","Médecin","Menuisier","Mécanicien","Musicien","Maire"],
    N: ["Navigateur","Notaire","Nutritionniste"],
    O: ["Opticien","Orthophoniste","Ostéopathe"],
    P: ["Pâtissier","Peintre","Pharmacien","Photographe","Pilote","Plombier","Policier","Pompier","Professeur","Psychologue"],
    R: ["Radiologue","Réalisateur","Restaurateur"],
    S: ["Sculpteur","Sociologue","Soldat","Serveur","Styliste","Sapeur","Scientifique"],
    T: ["Technicien","Traducteur","Tailleur"],
    V: ["Vétérinaire","Vendeur"],
  },
  couleur: {
    A: ["Abricot","Acajou","Améthyste","Anthracite","Ardoise","Argent","Ambre","Azur","Argent","Argenté"],
    B: ["Beige","Bistre","Bleu","Bordeaux","Bronze","Blanc"],
    C: ["Cannelle","Carmin","Champagne","Chocolat","Citron","Cobalt","Corail","Cramoisi","Crème","Cyan","Caramel"],
    D: ["Doré"],
    E: ["Écarlate","Écru","Emeraude","Ébène"],
    F: ["Fauve","Framboise","Fuchsia"],
    G: ["Garance","Gris","Grenat","Glauque"],
    I: ["Indigo","Ivoire"],
    J: ["Jade","Jaune"],
    K: ["Kaki"],
    L: ["Lavande","Lilas"],
    M: ["Magenta","Maïs","Mandarine","Marron","Menthe","Moutarde","Mauve"],
    N: ["Noisette","Noir","Nacre"],
    O: ["Ocre","Olive","Or","Orange"],
    P: ["Paille","Parme","Pêche","Perle","Pistache","Platine","Pourpre","Prune"],
    R: ["Rose","Rouge","Rouille","Rubis"],
    S: ["Sable","Saphir","Saumon","Sépia","Safran"],
    T: ["Taupe","Terre","Topaze","Turquoise"],
    V: ["Vanille","Vert","Violet","Vermeil"],
  },
  plante: {
    A: ["Absinthe","Acacia","Agave","Airelle","Aloès","Amarante","Armoise","Artichaut","Asperge","Aster","Azalée"],
    B: ["Bambou","Basilic","Bégonia","Belladone","Bouleau","Bruyère","Bleuet"],
    C: ["Cactus","Camomille","Capucine","Carotte","Chêne","Chrysanthème","Clématite","Colza","Coriandre","Cyprès","Coquelicot"],
    D: ["Dahlia","Digitale"],
    E: ["Eglantier","Épinard","Eucalyptus","Érable"],
    F: ["Fougère","Fraisier","Frêne","Ficus","Fusain"],
    G: ["Gingembre","Glaïeul","Glycine","Géranium","Ginseng"],
    H: ["Herbe","Hibiscus","Hortensia","Houblon"],
    I: ["Iris","If"],
    J: ["Jasmin","Jonquille"],
    K: ["Kentia"],
    L: ["Lavande","Lierre","Lilas","Lis","Lotus"],
    M: ["Maïs","Marguerite","Marjolaine","Menthe","Mimosa","Magnolia","Mûrier"],
    N: ["Narcisse","Nénuphar","Noyer"],
    O: ["Olivier","Origan","Ortie","Orchidée"],
    P: ["Palmier","Pavot","Persil","Peuplier","Pin","Pissenlit","Pivoine","Platane"],
    R: ["Romarin","Rose","Rosier","Ronce"],
    S: ["Sapin","Sauge","Séquoia","Sureau","Saule"],
    T: ["Thym","Tilleul","Tournesol","Trèfle","Tulipe"],
    V: ["Valériane","Vigne","Violette","Vanille"],
  },
  sport: {
    A: ["Aïkido","Alpinisme","Athlétisme","Aviron"],
    B: ["Badminton","Baseball","Basketball","Biathlon","Billard","Boxe","Bobsleigh","Bowling"],
    C: ["Canoë","Catch","Cricket","Cross","Curling","Cyclisme","Course"],
    D: ["Danse","Décathlon","Deltaplane"],
    E: ["Équitation","Escalade","Escrime"],
    F: ["Football","Fléchettes","Frisbee","Fitness"],
    G: ["Golf","Gymnastique","Gym"],
    H: ["Handball","Haltérophilie","Hockey"],
    J: ["Judo","Jogging"],
    K: ["Karaté","Kayak","Kitesurf"],
    L: ["Lutte"],
    M: ["Marathon","Motocross","Musculation","MMA"],
    N: ["Natation","Nage"],
    P: ["Parachutisme","Patinage","Pétanque","Ping-pong","Plongée","Polo"],
    R: ["Roller","Rugby","Randonnée"],
    S: ["Saut","Ski","Snowboard","Squash","Surf"],
    T: ["Tennis","Tir","Triathlon"],
    V: ["Volley","Voile"],
  },
  objet: {
    A: ["Agenda","Alarme","Armoire","Aspirateur","Assiette"],
    B: ["Balai","Balance","Ballon","Batterie","Biberon","Boîte","Bougie","Brosse","Bureau","Bouteille"],
    C: ["Calculatrice","Carnet","Casque","Chaise","Ciseau","Clavier","Clé","Coffre","Crayon","Couteau","Coussin","Cahier","Casserole"],
    D: ["Dictionnaire","Divan","Drap"],
    E: ["Écouteur","Étui","Éponge","Étagère"],
    F: ["Fenêtre","Fourchette","Fouet"],
    G: ["Gant","Gobelet","Gomme"],
    H: ["Horloge"],
    I: ["Imprimante"],
    J: ["Jouet"],
    L: ["Lampe","Loupe","Livre","Lunettes"],
    M: ["Mallette","Marteau","Matelas","Miroir","Montre","Mouchoir"],
    N: ["Nappe"],
    O: ["Ordinateur","Oreiller"],
    P: ["Parapluie","Peigne","Pince","Plateau","Porte","Pot","Poêle"],
    R: ["Règle","Réveil","Rideau"],
    S: ["Sac","Serviette","Stylo","Souris","Savon","Scanner"],
    T: ["Table","Tablette","Téléphone","Tiroir","Torche","Trousse","Tapis","Tabouret"],
    V: ["Valise","Verre","Vase","Ventilateur"],
  },
  vetement: {
    A: ["Anorak","Armure"],
    B: ["Bas","Bermuda","Bikini","Blouse","Blouson","Bob","Bonnet","Bottines","Bottes","Boxer"],
    C: ["Caleçon","Cape","Cardigan","Casquette","Chapeau","Chaussettes","Chemise","Chaussures","Combinaison","Costume","Cravate","Collant"],
    D: ["Débardeur","Déguisement","Doudoune"],
    E: ["Écharpe","Ensemble"],
    F: ["Foulard"],
    G: ["Gants","Gilet"],
    H: ["Hoodie"],
    I: ["Imperméable"],
    J: ["Jeans","Jupe","Jogging"],
    K: ["Kilt"],
    L: ["Legging"],
    M: ["Maillot","Manteau","Mocassins"],
    N: ["Nœud papillon"],
    P: ["Pantalon","Pardessus","Peignoir","Polo","Pull","Pyjama"],
    R: ["Robe"],
    S: ["Sandales","Short","Slip","Smoking","Sneakers","Sweat"],
    T: ["Tablier","Top","Training","Trench","T-shirt","Tunique"],
    V: ["Veste","Voile"],
  },
  nourriture: {
    A: ["Andouillette","Aïoli","Artichaut"],
    B: ["Baguette","Baklava","Beignet","Blanquette","Brandade","Brioche","Brocoli","Brochette","Burger","Beurre"],
    C: ["Camembert","Cannelloni","Carbonara","Cassoulet","Caviar","Choucroute","Chorizo","Crêpe","Croissant","Curry","Couscous"],
    D: ["Dahl","Dorade","Donut"],
    E: ["Éclair","Enchiladas","Escargot"],
    F: ["Fallafel","Fondue","Foie gras","Frites","Fromage","Flan"],
    G: ["Gaspacho","Gâteau","Gratin","Guacamole","Galette"],
    H: ["Hamburger","Harissa","Houmous"],
    I: ["Île flottante"],
    J: ["Jambon","Jarret"],
    K: ["Kebab","Kimchi"],
    L: ["Lasagne","Lobster"],
    M: ["Macarons","Mousse","Mozzarella","Melon","Merguez"],
    N: ["Naan","Nems","Nougat","Nuggets"],
    O: ["Omelette","Osso buco"],
    P: ["Paella","Pain","Panini","Pâtes","Pavlova","Pesto","Pizza","Profiterole","Purée","Pot-au-feu"],
    R: ["Raclette","Ratatouille","Risotto","Rôti"],
    S: ["Salade","Sashimi","Soufflé","Soupe","Spaghetti","Sushi"],
    T: ["Tapenade","Tartare","Tarte","Tiramisu","Tofu","Tajine"],
    V: ["Viennoiserie","Vinaigrette","Vol-au-vent"],
  },
  marque: {
    A: ["Adidas","Airbus","Airbnb","Amazon","Apple","Audi"],
    B: ["BMW","Balenciaga","Bic","Burberry"],
    C: ["Cartier","Chanel","Citroën","Coca-Cola","Colgate","Converse"],
    D: ["Dior","Disney","Dell","Danone"],
    E: ["Easyjet","eBay"],
    F: ["Facebook","Ferrari","Fiat","Ford"],
    G: ["Givenchy","Google","Gucci"],
    H: ["H&M","Hermès","Honda","Huawei"],
    I: ["IKEA","Instagram","Intel"],
    J: ["Jaguar","Jordan"],
    K: ["Kenzo","Kia","Kodak"],
    L: ["Lacoste","Lego","Lenovo","L'Oréal","Louis Vuitton"],
    M: ["Mercedes","Microsoft","Michelin","McDonald"],
    N: ["Nestlé","Netflix","Nike","Nivea","Nokia","Nintendo"],
    O: ["Orange","Oracle"],
    P: ["Peugeot","Pinterest","PlayStation","Porsche","Prada"],
    R: ["Renault","Rolex","Red Bull"],
    S: ["Samsung","Sephora","Snapchat","Sony","Spotify","Starbucks"],
    T: ["Tesla","TikTok","Toyota"],
    V: ["Valentino","Vans","Versace","Volkswagen","Volvo"],
  },
  celebrite: {
    A: ["Adele","Alain Delon","Angelina Jolie","Albert Einstein","Amélie Poulain"],
    B: ["Beyoncé","Bob Marley","Brigitte Bardot","Bruno Mars","Brad Pitt"],
    C: ["Coco Chanel","Cristiano Ronaldo","Coluche","Charles de Gaulle"],
    D: ["David Bowie","David Beckham","Drake","Dalida"],
    E: ["Edith Piaf","Einstein","Elon Musk","Eminem"],
    F: ["Freddie Mercury","François Hollande","Frida Kahlo"],
    G: ["Gandhi","Georges Brassens","Gérard Depardieu"],
    H: ["Harry Styles"],
    I: ["Ingrid Bergman"],
    J: ["Jamel Debbouze","Jay-Z","Jean-Paul Sartre","Johnny Hallyday","Julien Doré"],
    K: ["Karl Lagerfeld"],
    L: ["Lady Gaga","Léonard de Vinci","Louis de Funès"],
    M: ["Madonna","Marie Curie","Marilyn Monroe","Michael Jackson","Messi","Molière","Mozart"],
    N: ["Napoleon","Neymar","Neil Armstrong","Nelson Mandela"],
    O: ["Obama","Omar Sy","Oprah Winfrey"],
    P: ["Pablo Picasso","Paris Hilton"],
    R: ["Rihanna","Roger Federer","Rimbaud"],
    S: ["Salvador Dali","Serena Williams","Shakira","Steve Jobs","Simone de Beauvoir"],
    T: ["Taylor Swift","Tom Hanks","Tintin"],
    V: ["Voltaire","Venus Williams","Van Gogh"],
  },
  instrument: {
    A: ["Accordéon","Alphorn","Alto"],
    B: ["Balalaïka","Banjo","Basson","Batterie","Bongo"],
    C: ["Castagnettes","Célesta","Cithare","Clarinette","Clavecin","Contrebasse","Cor","Cornet","Cornemuse","Cymbales"],
    D: ["Didgeridoo","Djembé"],
    F: ["Fifre","Flûte"],
    G: ["Guitare","Glockenspiel"],
    H: ["Harmonica","Harpe","Hautbois"],
    K: ["Kazoo","Kora","Kalimba"],
    L: ["Luth","Lyre"],
    M: ["Mandoline","Maracas","Marimba"],
    N: ["Nay"],
    O: ["Ocarina","Orgue"],
    P: ["Piano","Piccolo"],
    S: ["Saxophone","Sitar","Synthétiseur"],
    T: ["Tabla","Tambour","Tambourin","Triangle","Trompette","Trombone","Tuba"],
    V: ["Vibraphone","Violon","Violoncelle"],
  },
}

// ----------- Normalisation -----------

export function normalize(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

/**
 * Validation hors ligne — approche tolérante :
 * 1. Le mot doit commencer par la bonne lettre (accents gérés)
 * 2. Vérification dans le dictionnaire avec matching normalisé + préfixe
 * 3. Catégories "souples" (célébrité, marque) : accepté dès que la lettre est bonne
 */
export function validateWord(word: string, categoryId: string, letter: string): boolean {
  if (!word || word.trim().length < 2) return false
  const normWord = normalize(word)
  const normLetter = normalize(letter)

  if (!normWord.startsWith(normLetter)) return false

  const catDict = FRENCH_DICTIONARY[categoryId]
  if (!catDict) return true // Catégorie personnalisée → acceptée

  const words = catDict[letter.toUpperCase()] ?? []
  if (words.length === 0) return true // Pas d'entrées pour cette lettre → accepté

  // Match exact normalisé
  if (words.some((w) => normalize(w) === normWord)) return true

  // Match préfixe (gère pluriels, féminins, conjugaisons légères)
  if (words.some((w) => {
    const nw = normalize(w)
    return nw.startsWith(normWord) || normWord.startsWith(nw)
  })) return true

  // Catégories souples
  if (["celebrite","marque"].includes(categoryId)) return true

  return false
}

export function isExactDictionaryMatch(word: string, categoryId: string, letter: string): boolean {
  const catDict = FRENCH_DICTIONARY[categoryId]
  if (!catDict) return false
  const words = catDict[letter.toUpperCase()] ?? []
  return words.some((w) => normalize(w) === normalize(word))
}

export function getWordForCategory(categoryId: string, letter: string): string | null {
  const catDict = FRENCH_DICTIONARY[categoryId]
  if (!catDict) return null
  const words = catDict[letter.toUpperCase()] ?? []
  if (words.length === 0) return null
  return words[Math.floor(Math.random() * words.length)]
}

export function getAIWords(
  categories: { id: string; name: string }[],
  letter: string,
  difficulty: "facile" | "moyen" | "difficile"
): Record<string, string> {
  const result: Record<string, string> = {}
  const failRate = difficulty === "facile" ? 0.35 : difficulty === "moyen" ? 0.12 : 0

  categories.forEach(({ id }) => {
    if (Math.random() < failRate) {
      result[id] = ""
      return
    }
    const word = getWordForCategory(id, letter)
    result[id] = word ?? ""
  })

  return result
}
