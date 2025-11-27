import { Plant, UserStats } from "../types/plant";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  checkUnlocked: (userStats: UserStats, plants: Plant[]) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-plant",
    name: "Premier Pas",
    description: "Ajoutez votre première plante",
    icon: "🌱",
    checkUnlocked: (userStats, plants) => plants.length >= 1,
  },
  {
    id: "five-plants",
    name: "Collectionneur",
    description: "Possédez 5 plantes",
    icon: "🌿",
    checkUnlocked: (userStats, plants) => plants.length >= 5,
  },
  {
    id: "ten-plants",
    name: "Jardin Luxuriant",
    description: "Possédez 10 plantes",
    icon: "🌳",
    checkUnlocked: (userStats, plants) => plants.length >= 10,
  },
  {
    id: "perfect-watering",
    name: "Timing Parfait",
    description: "Réalisez votre premier arrosage parfait",
    icon: "💧",
    checkUnlocked: (userStats) => userStats.perfectWaterings >= 1,
  },
  {
    id: "five-perfect",
    name: "Précision",
    description: "Réalisez 5 arrosages parfaits",
    icon: "💦",
    checkUnlocked: (userStats) => userStats.perfectWaterings >= 5,
  },
  {
    id: "ten-perfect",
    name: "Expert en Arrosage",
    description: "Réalisez 10 arrosages parfaits",
    icon: "🏆",
    checkUnlocked: (userStats) => userStats.perfectWaterings >= 10,
  },
  {
    id: "level-2",
    name: "En Progression",
    description: "Atteignez le niveau 2",
    icon: "⭐",
    checkUnlocked: (userStats) => userStats.level >= 2,
  },
  {
    id: "level-3",
    name: "Jardinier Débutant",
    description: "Atteignez le niveau 3",
    icon: "⭐⭐",
    checkUnlocked: (userStats) => userStats.level >= 3,
  },
  {
    id: "level-5",
    name: "Jardinier Confirmé",
    description: "Atteignez le niveau 5",
    icon: "⭐⭐⭐",
    checkUnlocked: (userStats) => userStats.level >= 5,
  },
  {
    id: "level-10",
    name: "Maître Jardinier",
    description: "Atteignez le niveau 10",
    icon: "👑",
    checkUnlocked: (userStats) => userStats.level >= 10,
  },
  {
    id: "100-points",
    name: "Premiers Points",
    description: "Gagnez 100 points",
    icon: "💯",
    checkUnlocked: (userStats) => userStats.totalPoints >= 100,
  },
  {
    id: "500-points",
    name: "Champion",
    description: "Gagnez 500 points",
    icon: "🏅",
    checkUnlocked: (userStats) => userStats.totalPoints >= 500,
  },
  {
    id: "1000-points",
    name: "Légende",
    description: "Gagnez 1000 points",
    icon: "🌟",
    checkUnlocked: (userStats) => userStats.totalPoints >= 1000,
  },
];

// Vérifie quels nouveaux succès ont été débloqués
export const checkNewAchievements = (
  userStats: UserStats,
  plants: Plant[],
  previouslyUnlocked: string[]
): Achievement[] => {
  const newlyUnlocked: Achievement[] = [];
  
  for (const achievement of ACHIEVEMENTS) {
    // Si le succès est débloqué mais n'était pas dans la liste précédente
    if (achievement.checkUnlocked(userStats, plants) && !previouslyUnlocked.includes(achievement.id)) {
      newlyUnlocked.push(achievement);
    }
  }
  
  return newlyUnlocked;
};

// Obtient tous les succès débloqués actuellement
export const getUnlockedAchievements = (
  userStats: UserStats,
  plants: Plant[]
): string[] => {
  return ACHIEVEMENTS
    .filter(achievement => achievement.checkUnlocked(userStats, plants))
    .map(achievement => achievement.id);
};
