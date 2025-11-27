import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Plant, UserStats } from '../types/plant';

interface AppContextType {
  plants: Plant[];
  setPlants: (plants: Plant[]) => void;
  userStats: UserStats;
  setUserStats: (stats: UserStats) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [userStats, setUserStats] = useState<UserStats>({
    totalPoints: 0,
    level: 1,
    plantsOwned: 0,
    perfectWaterings: 0,
    badges: [],
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('signin');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedPlants = localStorage.getItem('plants');
    const savedStats = localStorage.getItem('userStats');
    const savedAuth = localStorage.getItem('isAuthenticated');

    if (savedPlants) {
      const parsedPlants = JSON.parse(savedPlants);
      // Convert date strings back to Date objects
      const plantsWithDates = parsedPlants.map((p: any) => ({
        ...p,
        lastWatered: new Date(p.lastWatered),
        addedDate: new Date(p.addedDate),
        wateringHistory: p.wateringHistory?.map((entry: any) => ({
          ...entry,
          date: new Date(entry.date)
        })) || []
      }));
      setPlants(plantsWithDates);
    }

    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }

    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      setCurrentScreen('garden');
    }
  }, []);

  // Save plants to localStorage when they change
  useEffect(() => {
    if (plants.length > 0) {
      localStorage.setItem('plants', JSON.stringify(plants));
    }
  }, [plants]);

  // Save userStats to localStorage when they change
  useEffect(() => {
    localStorage.setItem('userStats', JSON.stringify(userStats));
  }, [userStats]);

  // Save auth state to localStorage
  useEffect(() => {
    localStorage.setItem('isAuthenticated', isAuthenticated.toString());
  }, [isAuthenticated]);

  return (
    <AppContext.Provider
      value={{
        plants,
        setPlants,
        userStats,
        setUserStats,
        isAuthenticated,
        setIsAuthenticated,
        currentScreen,
        setCurrentScreen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};