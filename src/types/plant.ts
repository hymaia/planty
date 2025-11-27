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
  {
    name: "Green Money Plant",
    scientificName: "Epipremnum aureum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Pothos",
    scientificName: "Epipremnum aureum",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Snake Plant",
    scientificName: "Sansevieria trifasciata",
    wateringFrequencyDays: 14,
    category: "Succulent",
  },
  {
    name: "Monstera",
    scientificName: "Monstera deliciosa",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
  {
    name: "Peace Lily",
    scientificName: "Spathiphyllum",
    wateringFrequencyDays: 5,
    category: "Tropical",
  },
  {
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis",
    wateringFrequencyDays: 21,
    category: "Succulent",
  },
  {
    name: "Ficus",
    scientificName: "Ficus benjamina",
    wateringFrequencyDays: 7,
    category: "Tree",
  },
  {
    name: "Spider Plant",
    scientificName: "Chlorophytum comosum",
    wateringFrequencyDays: 7,
    category: "Tropical",
  },
];