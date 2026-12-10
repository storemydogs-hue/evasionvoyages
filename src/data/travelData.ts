export interface TravelPackage {
  id: string;
  location: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  price: string;
  category: string;
  highlights: string[];
  includes: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  rating: string;
  image: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  extendedDetails: string;
}

export interface DestinationSpot {
  id: string;
  name: string;
  country: string;
  region: string;
  image: string;
  tagline: string;
  bestSeason: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  author: string;
  date: string;
  readTime: string;
  destination: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
}

export const HERO_AVATARS = [
  "/assets/images/avatar_1.jpg",
  "/assets/images/avatar_2.jpg",
  "/assets/images/avatar_3.jpg",
  "/assets/images/avatar_4.jpg",
];

export const ABOUT_STATS = [
  { value: "4+", label: "Années d'excellence" },
  { value: "236+", label: "Voyageurs du monde" },
  { value: "40+", label: "Lieux sélectionnés" },
  { value: "98%", label: "Clients satisfaits" },
];

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: "bali",
    location: "Bali, Indonésie",
    title: "Forfait Évasion à Bali",
    description:
      "Profitez de la beauté de Bali avec une expérience relaxante et culturelle.",
    image: "/assets/images/pkg_bali.jpg",
    duration: "8 jours / 7 nuits",
    price: "1 890 €",
    category: "Asie",
    highlights: [
      "Visite privée du temple Ulun Danu Beratan au lever du jour",
      "Séjour en villa avec piscine privée au cœur des rizières d'Ubud",
      "Séance de bien-être balinais et dîner gastronomique face à l'océan",
    ],
    includes: [
      "Vols aller-retour avec bagages en soute",
      "Transferts privés avec chauffeur francophone",
      "Hébergement 5 étoiles et petits-déjeuners quotidiens",
      "Assistance conciergerie 24h/24 sur place",
    ],
  },
  {
    id: "singapour",
    location: "Singapour, Singapour",
    title: "Visite de la ville de Singapour",
    description:
      "Explorez les attractions modernes et la vie urbaine vibrante de Singapour.",
    image: "/assets/images/pkg_singapore.jpg",
    duration: "5 jours / 4 nuits",
    price: "1 650 €",
    category: "Asie",
    highlights: [
      "Accès panoramique à Marina Bay Sands SkyPark et Gardens by the Bay",
      "Découverte gastronomique des quartiers historiques de Chinatown et Kampong Glam",
      "Croisière nocturne sur la rivière Singapour avec spectacle lumineux",
    ],
    includes: [
      "Vols internationaux directs ou avec escale optimisée",
      "Hôtel design 4 étoiles supérieur au cœur de Marina Bay",
      "Pass transports et entrées prioritaires aux attractions",
      "Guide privé pour une demi-journée d'immersion urbaine",
    ],
  },
  {
    id: "tokyo",
    location: "Tokyo, Japon",
    title: "Voyage Aventure au Japon",
    description:
      "Découvrez le mélange unique de tradition et de culture moderne du Japon.",
    image: "/assets/images/pkg_tokyo.jpg",
    duration: "10 jours / 9 nuits",
    price: "2 790 €",
    category: "Asie",
    highlights: [
      "Immersion entre les sanctuaires millénaires d'Asakusa et le néon de Shibuya",
      "Excursion au Mont Fuji et traversée en train à grande vitesse Shinkansen",
      "Cérémonie du thé traditionnelle et balade sous les cerisiers en fleurs",
    ],
    includes: [
      "Vols aller-retour et Japan Rail Pass 7 jours inclus",
      "Hôtels boutique à Tokyo et ryokan traditionnel avec onsen",
      "Carnet de route personnalisé et carte Wi-Fi illimitée",
      "Accompagnement par un conseiller spécialiste du Japon",
    ],
  },
  {
    id: "dubai",
    location: "Dubaï, Émirats arabes unis",
    title: "Expérience Luxe à Dubaï",
    description:
      "Des expériences emblématiques à Dubaï pour un voyage inoubliable.",
    image: "/assets/images/pkg_dubai.jpg",
    duration: "6 jours / 5 nuits",
    price: "2 250 €",
    category: "Moyen-Orient",
    highlights: [
      "Croisière privée en yacht devant le Burj Al Arab au coucher du soleil",
      "Safari dans les dunes en 4x4 privé et dîner sous les étoiles dans le désert",
      "Montée VIP au sommet du Burj Khalifa et visite du Musée du Futur",
    ],
    includes: [
      "Vols directs en classe économique supérieure ou affaires sur demande",
      "Séjour en palace 5 étoiles en bord de mer à Jumeirah",
      "Transferts privés en berline climatisée",
      "Service de conciergerie dédié tout au long du séjour",
    ],
  },
  {
    id: "maldives",
    location: "Île de Meeru, Maldives",
    title: "Séjour Lune de Miel aux Maldives",
    description:
      "Offrez-vous une retraite sereine sur une île avec une vue imprenable sur l'océan.",
    image: "/assets/images/pkg_maldives.jpg",
    duration: "7 jours / 6 nuits",
    price: "3 150 €",
    category: "Asie",
    highlights: [
      "Villa sur pilotis avec accès direct au lagon turquoise cristallin",
      "Dîner romantique aux chandelles les pieds dans le sable",
      "Excursion plongée avec les raies manta et croisière avec les dauphins",
    ],
    includes: [
      "Vols internationaux et transferts en hors-bord ou hydravion",
      "Formule pension complète ou tout compris selon vos envies",
      "Accueil champagne, soins spa en duo et équipements de snorkeling",
      "Assurance voyage multirisque incluse",
    ],
  },
  {
    id: "lombok",
    location: "Lombok, Indonésie",
    title: "Évasion Nature à Lombok",
    description:
      "Explorez la beauté naturelle et l'atmosphère paisible de Lombok.",
    image: "/assets/images/pkg_lombok.jpg",
    duration: "8 jours / 7 nuits",
    price: "1 790 €",
    category: "Asie",
    highlights: [
      "Journée sur la célèbre Pink Beach aux eaux limpides et sables rosés",
      "Randonnée douce vers les cascades secrètes de Sendang Gile",
      "Échappée en bateau privé vers les îles Gili pour nager avec les tortues",
    ],
    includes: [
      "Vols internationaux et vols intérieurs inclus",
      "Écolodge raffiné niché face à la baie préservée",
      "Excursions guidées privées et location de bateau",
      "Support francophone disponible 7j/7",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "daniel",
    quote:
      "« Évasion Voyages a rendu mes vacances complètement sans stress. Tout était parfaitement organisé, des vols à l'hébergement. J'ai vraiment savouré chaque instant de mon voyage. »",
    name: "Daniel Collins",
    role: "Créateur de contenu",
    rating: "4.9 Avis clients",
    image: "/assets/images/testimonial_traveler.jpg",
  },
  {
    id: "claire",
    quote:
      "« Notre circuit au Japon dépassait toutes nos attentes. Les ryokans choisis, les trajets en Shinkansen et les conseils locaux ont transformé notre séjour en souvenir impérissable. »",
    name: "Claire Moreau",
    role: "Architecte d'intérieur",
    rating: "5.0 Avis clients",
    image: "/assets/images/testimonial_traveler.jpg",
  },
  {
    id: "thomas",
    quote:
      "« Un accompagnement d'une précision rare pour notre lune de miel aux Maldives. L'équipe d'Évasion Voyages a anticipé chaque détail avant même que nous ayons à le demander. »",
    name: "Thomas Laurent",
    role: "Directeur artistique",
    rating: "4.9 Avis clients",
    image: "/assets/images/testimonial_traveler.jpg",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01.",
    title: "Équipe d'Experts",
    description:
      "Nos professionnels expérimentés veillent à ce que chaque voyage soit bien planifié et sans tracas.",
    extendedDetails:
      "Chaque conseiller connaît personnellement les destinations proposées, visite les hôtels partenaires et sélectionne des guides locaux passionnés.",
  },
  {
    number: "02.",
    title: "Voyages Sur Mesure",
    description:
      "Nous concevons des séjours personnalisés adaptés à vos préférences et à vos besoins.",
    extendedDetails:
      "Rythme du voyage, adresses confidentielles, régimes alimentaires ou occasions spéciales : votre itinéraire est façonné à 100 % selon vos envies.",
  },
  {
    number: "03.",
    title: "Réservation Facile",
    description:
      "Un processus de réservation simple et rapide pour une expérience de voyage fluide.",
    extendedDetails:
      "Un interlocuteur unique, des devis clairs sous 24 heures, des documents centralisés et des modalités de paiement sécurisées et flexibles.",
  },
  {
    number: "04.",
    title: "Voyages Mémorables",
    description:
      "Nous créons des itinéraires remplis de moments et d'expériences inoubliables.",
    extendedDetails:
      "Accès privés, rencontres culturelles authentiques et hébergements d'exception pour que chaque journée reste gravée dans votre mémoire.",
  },
];

export const DESTINATIONS: DestinationSpot[] = [
  {
    id: "pyramides",
    name: "Pyramides de Gizeh",
    country: "Égypte",
    region: "Moyen-Orient",
    image: "/assets/images/dest_pyramids.jpg",
    tagline: "Les merveilles millénaires au cœur du désert doré",
    bestSeason: "Octobre à avril",
    description:
      "Explorez le plateau de Gizeh en visite privée aux premières lueurs de l'aube, avec accès privilégié aux sites archéologiques et croisière sur le Nil.",
  },
  {
    id: "caire",
    name: "Le Caire Historique",
    country: "Égypte",
    region: "Moyen-Orient",
    image: "/assets/images/dest_cairo.jpg",
    tagline: "Citadelles, minarets et souks vibrants d'histoire",
    bestSeason: "Novembre à mars",
    description:
      "Plongez dans l'atmosphère fascinante du vieux Caire, entre la citadelle de Saladin, le Grand Musée Égyptien et les ruelles animées de Khan el-Khalili.",
  },
  {
    id: "kyoto",
    name: "Kyoto & Jardins Impériaux",
    country: "Japon",
    region: "Asie",
    image: "/assets/images/dest_kyoto.jpg",
    tagline: "Temples zen, érables flamboyants et sérénité japonaise",
    bestSeason: "Mars-avril & octobre-novembre",
    description:
      "Découvrez l'âme culturelle du Japon à travers les pavillons historiques, les jardins de mousse et les ruelles préservées de Gion à Kyoto.",
  },
  {
    id: "paris",
    name: "Paris, Ville Lumière",
    country: "France",
    region: "Europe",
    image: "/assets/images/dest_eiffel.jpg",
    tagline: "Élégance intemporelle, art de vivre et haute gastronomie",
    bestSeason: "Avril à octobre",
    description:
      "Vivez un séjour parisien d'exception avec visites privées de musées, dîners croisières sur la Seine et hôtels de charme confidentiels.",
  },
  {
    id: "padar",
    name: "Île de Padar",
    country: "Indonésie",
    region: "Asie",
    image: "/assets/images/dest_padar_sm.jpg",
    tagline: "Crêtes volcaniques spectaculaires et trois baies turquoise",
    bestSeason: "Mai à septembre",
    description:
      "Naviguez à travers l'archipel de Komodo en goélette privée et contemplez l'un des panoramas côtiers les plus impressionnants d'Indonésie.",
  },
  {
    id: "santorin",
    name: "Santorin",
    country: "Grèce",
    region: "Europe",
    image: "/assets/images/dest_santorini_sm.jpg",
    tagline: "Villages blancs perchés face aux eaux de la mer Égée",
    bestSeason: "Mai à octobre",
    description:
      "Savourez la douceur méditerranéenne d'Oia et d'Imerovigli entre suites troglodytes avec vue sur la caldeira et couchers de soleil mythiques.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Comment réserver un voyage avec Évasion Voyages ?",
    answer:
      "Cliquez sur « Planifiez votre voyage » ou « Réserver une consultation » afin de nous indiquer vos envies, vos dates et votre budget. Un conseiller dédié vous recontacte sous 24 heures avec une proposition d'itinéraire sur mesure que vous validez en toute sérénité.",
  },
  {
    id: "faq-2",
    question: "Puis-je personnaliser mon forfait de voyage ?",
    answer:
      "Oui, absolument. Tous nos forfaits sont entièrement modulables : durée du séjour, catégorie d'hébergement, vols directs ou avec escale, excursions privées et rythme des journées peuvent être ajustés selon vos souhaits.",
  },
  {
    id: "faq-3",
    question: "Quels modes de paiement acceptez-vous ?",
    answer:
      "Nous acceptons les cartes bancaires (Visa, Mastercard, American Express), les virements SEPA ainsi que le règlement échelonné sans frais jusqu'à 30 jours avant le départ pour confirmer votre réservation en toute flexibilité.",
  },
  {
    id: "faq-4",
    question: "Proposez-vous des forfaits de voyage internationaux ?",
    answer:
      "Oui, Évasion Voyages conçoit des séjours aux quatre coins du monde : Asie (Bali, Japon, Maldives, Singapour), Europe (Italie, Grèce, France), Moyen-Orient (Dubaï, Égypte) et Australie, avec prise en charge complète de la logistique.",
  },
  {
    id: "faq-5",
    question: "Puis-je reporter ou annuler mon voyage ?",
    answer:
      "Nous proposons des conditions de modification flexibles jusqu'à 21 jours avant le départ selon les compagnies aériennes et établissements sélectionnés, ainsi que des assurances annulation multirisques complètes pour voyager l'esprit tranquille.",
  },
  {
    id: "faq-6",
    question: "Comment puis-je contacter le service client ?",
    answer:
      "Notre équipe est joignable du lundi au samedi de 9h à 19h au +33 1 42 68 55 00 ou par e-mail à bonjour@evasion-voyages.fr. Pendant votre voyage, une ligne d'assistance d'urgence francophone reste ouverte 24h/24 et 7j/7.",
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "padar-island",
    title: "Explorez la beauté de l'île de Padar avec nous",
    author: "Évasion Éditorial",
    date: "27 avril 2026",
    readTime: "4 min de lecture",
    destination: "Komodo, Indonésie",
    image: "/assets/images/journal_padar.jpg",
    excerpt:
      "Au cœur du parc national de Komodo, l'île de Padar dévoile des crêtes dorées plongeant dans trois baies aux eaux saphir, émeraude et sable rosé.",
    paragraphs: [
      "Située entre les îles de Komodo et de Rinca, l'île de Padar offre l'un des panoramas les plus spectaculaires de tout l'archipel indonésien. Dès les premières lueurs de l'aube, la montée vers le belvédère principal récompense les voyageurs par une vue à 360 degrés sur des collines sculptées par le vent et bordées de trois plages aux teintes contrastées.",
      "Avec Évasion Voyages, l'expérience se vit loin de la foule : nous privilégions les navigations privées en phinisi traditionnel permettant de jeter l'ancre face aux criques isolées avant l'arrivée des bateaux d'excursion, de plonger sur des récifs coralliens intacts et de dîner sous un ciel étoilé d'une pureté rare.",
      "Que vous souhaitiez combiner Padar avec une retraite paisible à Lombok ou une immersion culturelle à Bali, nos conseillers orchestrent chaque traversée selon les meilleures fenêtres météorologiques entre mai et octobre.",
    ],
  },
  {
    id: "sydney-harbour",
    title: "Pourquoi visiter le port de Sydney lors de votre voyage",
    author: "Évasion Éditorial",
    date: "27 avril 2026",
    readTime: "5 min de lecture",
    destination: "Sydney, Australie",
    image: "/assets/images/journal_sydney.jpg",
    excerpt:
      "Entre architecture iconique, promenades côtières baignées de soleil et art de vivre maritime, la baie de Sydney incarne la porte d'entrée idéale vers l'Australie.",
    paragraphs: [
      "Peu de villes au monde entretiennent un lien aussi vibrant avec leur front de mer que Sydney. Dès le premier regard sur les voiles blanches de l'Opéra et la silhouette d'acier du Harbour Bridge, la baie révèle une énergie à la fois cosmopolite et décontractée.",
      "Pour vivre le port autrement, nous recommandons une traversée matinale en voilier privé vers les criques secrètes de Watsons Bay, suivie d'une visite architecturale privée de l'Opéra de Sydney et d'un dîner gastronomique mettant à l'honneur les produits de la mer australiens.",
      "C'est également le point de départ rêvé pour prolonger votre découverte vers les Blue Mountains, la Grande Barrière de Corail ou les grands espaces rouges de l'Outback.",
    ],
  },
  {
    id: "rome-colosseum",
    title: "Découvrez l'histoire derrière l'emblématique Colisée d'Italie",
    author: "Évasion Éditorial",
    date: "27 avril 2026",
    readTime: "4 min de lecture",
    destination: "Rome, Italie",
    image: "/assets/images/journal_rome.jpg",
    excerpt:
      "Symbole éternel de la Rome antique, le Colisée révèle toute sa grandeur lorsque l'on pénètre dans ses galeries souterraines à la tombée du jour.",
    paragraphs: [
      "Érigé il y a près de deux mille ans, l'amphithéâtre Flavien demeure un chef-d'œuvre d'ingénierie romaine et un témoin fascinant de la vie publique de l'Empire. Sous ses arches de travertin dorées par la lumière de fin d'après-midi, chaque pierre raconte des siècles d'histoire et d'architecture monumentale.",
      "Évasion Voyages organise pour ses voyageurs des visites privées coupe-file en petit comité avec un historien d'art francophone, incluant l'accès exclusif au niveau de l'arène et aux souterrains où se préparaient jadis décors et gladiateurs.",
      "Prolongez ensuite votre soirée par une promenade dans les ruelles fleuries du Trastevere et une table confidentielle réservée sur une terrasse donnant sur les toits de la Ville Éternelle.",
    ],
  },
];
