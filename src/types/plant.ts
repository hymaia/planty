export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  wateringFrequencyDays: number;
  lastWatered: Date;
  addedDate: Date;
  healthScore: number;
  level: number;
  wateringHistory?: WateringHistoryEntry[];
  // Detailed OpenAI information
  description?: string;
  lightRequirements?: string; // e.g., "Lumière indirecte vive", "Mi-ombre", etc.
  humidityLevel?: string; // e.g., "Humidité élevée (60-80%)"
  temperatureRange?: string; // e.g., "18-24°C"
  soilType?: string; // e.g., "Terreau bien drainant"
  careTips?: string[]; // Array of care tips
  commonProblems?: string[]; // Array of common issues and solutions
  toxicity?: string; // e.g., "Toxique pour les chats et chiens"
  fertilizing?: string; // e.g., "Toutes les 2 semaines en été"
  pruning?: string; // e.g., "Tailler les feuilles mortes régulièrement"
  propagation?: string; // e.g., "Bouturage dans l'eau"
}

export interface WateringHistoryEntry {
  date: Date;
  pointsEarned: number;
  status: 'perfect' | 'early' | 'late';
}

export interface WateringHistory {
  plantId: string;
  wateredAt: Date;
  pointsEarned: number;
}

export interface UserStats {
  totalPoints: number;
  level: number;
  plantsOwned: number;
  perfectWaterings: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: Date;
}

export const PLANT_DATABASE = [
  // Plantes tropicales populaires
  {
    name: "Pothos Doré",
    scientificName: "Epipremnum aureum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Monstera Deliciosa",
    scientificName: "Monstera deliciosa",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Philodendron",
    scientificName: "Philodendron hederaceum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Calathea",
    scientificName: "Calathea ornata",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Fougère de Boston",
    scientificName: "Nephrolepis exaltata",
    wateringFrequencyDays: 3,
    category: "Tropical",
  },
  {
    name: "Anthurium",
    scientificName: "Anthurium andraeanum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Bégonia Maculata",
    scientificName: "Begonia maculata",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Alocasia",
    scientificName: "Alocasia amazonica",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  
  // Succulentes et cactus
  {
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Plante Serpent",
    scientificName: "Sansevieria trifasciata",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Echeveria",
    scientificName: "Echeveria elegans",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Crassula Ovata",
    scientificName: "Crassula ovata",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Plante de Jade",
    scientificName: "Crassula argentea",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Haworthia",
    scientificName: "Haworthia fasciata",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Sedum",
    scientificName: "Sedum morganianum",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Cactus de Noël",
    scientificName: "Schlumbergera bridgesii",
    wateringFrequencyDays: 7,
    category: "Succulent",
  },
  
  // Plantes d'intérieur faciles
  {
    name: "Fleur de Lune",
    scientificName: "Spathiphyllum wallisii",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Plante Araignée",
    scientificName: "Chlorophytum comosum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Caoutchouc",
    scientificName: "Ficus elastica",
    wateringFrequencyDays: 7,
    category: "Tree",
  },
  {
    name: "Dracaena Marginata",
    scientificName: "Dracaena marginata",
    wateringFrequencyDays: 10,
    category: "Tree",
  },
  {
    name: "Pilea Peperomioides",
    scientificName: "Pilea peperomioides",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "ZZ Plant",
    scientificName: "Zamioculcas zamiifolia",
    wateringFrequencyDays: 14,
    category: "Tropical",
  },
  {
    name: "Peperomia",
    scientificName: "Peperomia obtusifolia",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Maranta",
    scientificName: "Maranta leuconeura",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  
  // Ficus et arbres
  {
    name: "Ficus Benjamina",
    scientificName: "Ficus benjamina",
    wateringFrequencyDays: 7,
    category: "Tree",
  },
  {
    name: "Figuier Lyre",
    scientificName: "Ficus lyrata",
    wateringFrequencyDays: 7,
    category: "Tree",
  },
  {
    name: "Schefflera",
    scientificName: "Schefflera arboricola",
    wateringFrequencyDays: 7,
    category: "Tree",
  },
  {
    name: "Yucca",
    scientificName: "Yucca elephantipes",
    wateringFrequencyDays: 10,
    category: "Tree",
  },
  
  // Plantes grimpantes
  {
    name: "Scindapsus",
    scientificName: "Scindapsus pictus",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Lierre Anglais",
    scientificName: "Hedera helix",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Chaîne des Cœurs",
    scientificName: "Ceropegia woodii",
    wateringFrequencyDays: 10,
    category: "Succulent",
  },
  {
    name: "Hoya",
    scientificName: "Hoya carnosa",
    wateringFrequencyDays: 10,
    category: "Succulent",
  },
  
  // Plantes fleuries
  {
    name: "Orchidée Phalaenopsis",
    scientificName: "Phalaenopsis amabilis",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Violette Africaine",
    scientificName: "Saintpaulia ionantha",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Broméliacée",
    scientificName: "Guzmania lingulata",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Kalanchoé",
    scientificName: "Kalanchoe blossfeldiana",
    wateringFrequencyDays: 10,
    category: "Succulent",
  },
  
  // Plantes aromatiques
  {
    name: "Basilic",
    scientificName: "Ocimum basilicum",
    wateringFrequencyDays: 3,
    category: "Herb",
  },
  {
    name: "Menthe",
    scientificName: "Mentha spicata",
    wateringFrequencyDays: 3,
    category: "Herb",
  },
  {
    name: "Romarin",
    scientificName: "Rosmarinus officinalis",
    wateringFrequencyDays: 7,
    category: "Herb",
  },
  {
    name: "Thym",
    scientificName: "Thymus vulgaris",
    wateringFrequencyDays: 7,
    category: "Herb",
  },
  {
    name: "Persil",
    scientificName: "Petroselinum crispum",
    wateringFrequencyDays: 3,
    category: "Herb",
  },
  {
    name: "Coriandre",
    scientificName: "Coriandrum sativum",
    wateringFrequencyDays: 3,
    category: "Herb",
  },
  {
    name: "Lavande",
    scientificName: "Lavandula angustifolia",
    wateringFrequencyDays: 7,
    category: "Herb",
  },
  
  // Plantes palmiers
  {
    name: "Palmier Areca",
    scientificName: "Dypsis lutescens",
    wateringFrequencyDays: 5,
    category: "Palm",
  },
  {
    name: "Palmier Kentia",
    scientificName: "Howea forsteriana",
    wateringFrequencyDays: 7,
    category: "Palm",
  },
  {
    name: "Chamaedorea",
    scientificName: "Chamaedorea elegans",
    wateringFrequencyDays: 7,
    category: "Palm",
  },
  
  // Plantes exotiques
  {
    name: "Strelitzia",
    scientificName: "Strelitzia reginae",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Dieffenbachia",
    scientificName: "Dieffenbachia seguine",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Croton",
    scientificName: "Codiaeum variegatum",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Aglaonema",
    scientificName: "Aglaonema commutatum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Cordyline",
    scientificName: "Cordyline fruticosa",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Syngonium",
    scientificName: "Syngonium podophyllum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
];