import { Plant, UserStats } from "../types/plant";
import { Achievement, checkNewAchievements } from "./achievements";

interface AchievementCheckResult {
  newAchievements: Achievement[];
  bonusPoints: number;
}

export const checkAndTriggerAchievements = (
  userStats: UserStats,
  plants: Plant[],
  unlockedAchievements: string[],
  onAchievementUnlocked: (achievement: Achievement) => void
): AchievementCheckResult => {
  const newAchievements = checkNewAchievements(userStats, plants, unlockedAchievements);
  
  if (newAchievements.length > 0) {
    // Trigger animation for the first achievement
    // If multiple achievements unlocked at once, show them one by one
    setTimeout(() => {
      onAchievementUnlocked(newAchievements[0]);
      
      // Show additional achievements with delays
      newAchievements.slice(1).forEach((achievement, index) => {
        setTimeout(() => {
          onAchievementUnlocked(achievement);
        }, (index + 1) * 4500); // 4.5 seconds between each achievement
      });
    }, 500); // Small delay to let other animations/toasts finish
  }
  
  return {
    newAchievements,
    bonusPoints: newAchievements.length * 25, // 25 points per achievement
  };
};
