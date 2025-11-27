import { Plant, WateringHistory, UserStats } from "../types/plant";

export const calculateDaysUntilWatering = (plant: Plant): number => {
  const lastWatered = new Date(plant.lastWatered);
  const nextWatering = new Date(lastWatered);
  nextWatering.setDate(nextWatering.getDate() + plant.wateringFrequencyDays);
  
  const now = new Date();
  const diffTime = nextWatering.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

export const calculateHoursUntilWatering = (plant: Plant): number => {
  const lastWatered = new Date(plant.lastWatered);
  const nextWatering = new Date(lastWatered);
  nextWatering.setDate(nextWatering.getDate() + plant.wateringFrequencyDays);
  
  const now = new Date();
  const diffTime = nextWatering.getTime() - now.getTime();
  const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
  
  return diffHours;
};

export const getWateringStatus = (plant: Plant): {
  color: string;
  bgColor: string;
  message: string;
  progress: number;
} => {
  const daysUntil = calculateDaysUntilWatering(plant);
  const hoursUntil = calculateHoursUntilWatering(plant);
  const totalDays = plant.wateringFrequencyDays;
  const daysSinceWatered = totalDays - daysUntil;
  // Inverser la logique : 100% quand vient d'être arrosé, 0% quand il faut arroser
  const progress = Math.max(0, ((totalDays - daysSinceWatered) / totalDays) * 100);

  if (daysUntil < 0) {
    // En retard : rouge
    return {
      color: "#dc2626",
      bgColor: "#fee2e2",
      message: "Arrosage en retard!",
      progress: 0, // Barre vide
    };
  } else if (daysUntil === 0 || hoursUntil <= 24) {
    // Arroser aujourd'hui : orange
    return {
      color: "#f19408",
      bgColor: "#ffdfaf",
      message: hoursUntil <= 1 ? "Arroser maintenant!" : `${hoursUntil} heures avant arrosage`,
      progress: progress,
    };
  } else if (daysUntil <= 2) {
    // Bientôt : vert clair
    return {
      color: "#84cc16", // Vert lime
      bgColor: "#ecfccb",
      message: `${daysUntil} jours avant arrosage`,
      progress: progress,
    };
  } else {
    // En bonne santé : vert foncé
    return {
      color: "#16a34a", // Vert foncé
      bgColor: "#dcfce7",
      message: `${daysUntil} jours avant arrosage`,
      progress: progress,
    };
  }
};

export const calculatePointsForWatering = (plant: Plant): number => {
  const daysUntil = calculateDaysUntilWatering(plant);
  
  // Perfect timing (same day): 50 points
  if (daysUntil === 0) return 50;
  
  // 1 day early/late: 30 points
  if (Math.abs(daysUntil) === 1) return 30;
  
  // 2 days early/late: 10 points
  if (Math.abs(daysUntil) === 2) return 10;
  
  // Too early or too late: 0 points
  return 0;
};

export const waterPlant = (
  plant: Plant,
  plants: Plant[],
  setPlants: (plants: Plant[]) => void,
  userStats: UserStats,
  setUserStats: (stats: UserStats) => void
): number => {
  const points = calculatePointsForWatering(plant);
  const daysUntil = calculateDaysUntilWatering(plant);
  
  // Déterminer le statut de l'arrosage
  let status: 'perfect' | 'early' | 'late' = 'perfect';
  if (daysUntil > 0) status = 'early';
  else if (daysUntil < 0) status = 'late';
  
  // Calculer l'impact sur la santé de la plante
  let healthChange = 0;
  
  if (daysUntil === 0) {
    // Arrosage parfait: +10 santé
    healthChange = 10;
  } else if (daysUntil === 1 || daysUntil === -1) {
    // 1 jour d'écart: +5 santé
    healthChange = 5;
  } else if (daysUntil === 2 || daysUntil === -2) {
    // 2 jours d'écart: neutre
    healthChange = 0;
  } else if (daysUntil > 2) {
    // Trop en avance (sur-arrosage): dangereux pour la plante
    healthChange = -15;
  } else {
    // Trop en retard: la plante souffre
    healthChange = -10;
  }
  
  // Créer l'entrée d'historique
  const historyEntry = {
    date: new Date(),
    pointsEarned: points,
    status: status
  };
  
  // Update plant
  const updatedPlants = plants.map(p => 
    p.id === plant.id 
      ? { 
          ...p, 
          lastWatered: new Date(),
          healthScore: Math.max(0, Math.min(100, p.healthScore + healthChange)),
          level: p.level + (points === 50 ? 1 : 0),
          wateringHistory: [...(p.wateringHistory || []), historyEntry]
        }
      : p
  );
  
  // Update user stats
  const newStats = {
    ...userStats,
    totalPoints: userStats.totalPoints + points,
    perfectWaterings: points === 50 ? userStats.perfectWaterings + 1 : userStats.perfectWaterings,
    level: Math.floor((userStats.totalPoints + points) / 500) + 1,
  };
  
  setPlants(updatedPlants);
  setUserStats(newStats);
  
  // Save to localStorage
  localStorage.setItem('plants', JSON.stringify(updatedPlants));
  localStorage.setItem('userStats', JSON.stringify(newStats));
  
  return points;
};