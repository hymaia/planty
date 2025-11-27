import { Plant, UserStats } from "../types/plant";
import { Achievement } from "./achievements";
import { checkAndTriggerAchievements } from "./achievementChecker";

export const addPlantWithAchievementCheck = (
  newPlant: Plant,
  plants: Plant[],
  setPlants: (plants: Plant[]) => void,
  userStats: UserStats,
  setUserStats: (stats: UserStats) => void,
  unlockedAchievements: string[],
  onAchievementUnlocked: (achievement: Achievement) => void,
  bonusPoints: number = 10
) => {
  // Add plant
  const updatedPlants = [...plants, newPlant];
  setPlants(updatedPlants);

  // Update user stats with bonus points
  const updatedStats = {
    ...userStats,
    plantsOwned: updatedPlants.length,
    totalPoints: userStats.totalPoints + bonusPoints,
    level: Math.floor((userStats.totalPoints + bonusPoints) / 500) + 1,
  };
  setUserStats(updatedStats);

  // Save to localStorage
  localStorage.setItem('plants', JSON.stringify(updatedPlants));
  localStorage.setItem('userStats', JSON.stringify(updatedStats));

  // Check and trigger achievements
  const { newAchievements, bonusPoints: achievementBonus } = checkAndTriggerAchievements(
    updatedStats,
    updatedPlants,
    unlockedAchievements,
    onAchievementUnlocked
  );

  // Apply achievement bonus points if any
  if (achievementBonus > 0) {
    const statsWithBonus = {
      ...updatedStats,
      totalPoints: updatedStats.totalPoints + achievementBonus,
      level: Math.floor((updatedStats.totalPoints + achievementBonus) / 500) + 1,
    };
    setUserStats(statsWithBonus);
    localStorage.setItem('userStats', JSON.stringify(statsWithBonus));
  }
};
