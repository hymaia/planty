import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Plant, UserStats } from '../types/plant';
import { Achievement } from '../utils/achievements';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { calculateLevel } from '../utils/plantUtils';

interface AppContextType {
  plants: Plant[];
  setPlants: (plants: Plant[]) => void;
  userStats: UserStats;
  setUserStats: (stats: UserStats) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  showAchievementAnimation: boolean;
  setShowAchievementAnimation: (show: boolean) => void;
  currentAchievement: Achievement | null;
  setCurrentAchievement: (achievement: Achievement | null) => void;
  unlockedAchievements: string[];
  setUnlockedAchievements: (achievements: string[]) => void;
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  userId: string | null;
  setUserId: (id: string | null) => void;
  userName: string | null;
  setUserName: (name: string | null) => void;
  saveToBackend: () => Promise<void>;
  loadFromBackend: () => Promise<void>;
  logout: () => void;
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
  const [currentScreen, setCurrentScreen] = useState('login');
  const [showAchievementAnimation, setShowAchievementAnimation] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState<Achievement | null>(null);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Function to save data to backend
  const saveToBackend = async () => {
    if (!accessToken || !userId) return;

    try {
      // Save plants with timeout
      const savePlantsPromise = fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/save-plants`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ plants }),
          signal: AbortSignal.timeout(10000), // 10 second timeout
        }
      );

      // Save stats with timeout
      const saveStatsPromise = fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/save-stats`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ stats: userStats }),
          signal: AbortSignal.timeout(10000), // 10 second timeout
        }
      );

      // Save achievements with timeout
      const saveAchievementsPromise = fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/save-achievements`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ achievements: unlockedAchievements }),
          signal: AbortSignal.timeout(10000), // 10 second timeout
        }
      );

      // Wait for all saves to complete
      await Promise.all([savePlantsPromise, saveStatsPromise, saveAchievementsPromise]);
      
      console.log("✅ Data saved to backend successfully");
    } catch (error) {
      // Silently fail - data is still saved in localStorage
      console.warn("⚠️ Backend save failed (data still safe in localStorage):", error instanceof Error ? error.message : error);
      
      // Save to localStorage as backup
      try {
        localStorage.setItem('plants', JSON.stringify(plants));
        localStorage.setItem('userStats', JSON.stringify(userStats));
        localStorage.setItem('unlockedAchievements', JSON.stringify(unlockedAchievements));
      } catch (storageError) {
        console.error("❌ localStorage save failed:", storageError);
      }
    }
  };

  // Function to load data from backend
  const loadFromBackend = async () => {
    if (!accessToken || !userId) return;

    try {
      // Load plants with timeout
      const plantsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/load-plants`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
          signal: AbortSignal.timeout(10000), // 10 second timeout
        }
      );

      if (plantsResponse.ok) {
        const plantsData = await plantsResponse.json();
        if (plantsData.plants && plantsData.plants.length > 0) {
          const plantsWithDates = plantsData.plants.map((p: any) => ({
            ...p,
            lastWatered: new Date(p.lastWatered),
            addedDate: new Date(p.addedDate),
            wateringHistory: p.wateringHistory?.map((entry: any) => ({
              ...entry,
              date: new Date(entry.date)
            })) || []
          }));
          setPlants(plantsWithDates);
          console.log("✅ Plants loaded from backend");
        }
      }

      // Load stats with timeout
      const statsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/load-stats`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
          signal: AbortSignal.timeout(10000), // 10 second timeout
        }
      );

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        if (statsData.stats) {
          // Recalculate level based on new system
          const updatedStats = {
            ...statsData.stats,
            level: calculateLevel(statsData.stats.totalPoints)
          };
          setUserStats(updatedStats);
          console.log("✅ Stats loaded from backend");
        }
      }

      // Load achievements with timeout
      const achievementsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/load-achievements`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
          signal: AbortSignal.timeout(10000), // 10 second timeout
        }
      );

      if (achievementsResponse.ok) {
        const achievementsData = await achievementsResponse.json();
        if (achievementsData.achievements) {
          setUnlockedAchievements(achievementsData.achievements);
          console.log("✅ Achievements loaded from backend");
        }
      }
    } catch (error) {
      console.warn("⚠️ Backend load failed, using localStorage:", error instanceof Error ? error.message : error);
      
      // Fallback to localStorage
      try {
        const savedPlants = localStorage.getItem('plants');
        const savedStats = localStorage.getItem('userStats');
        const savedAchievements = localStorage.getItem('unlockedAchievements');
        
        if (savedPlants) {
          const parsedPlants = JSON.parse(savedPlants);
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
          console.log("✅ Plants loaded from localStorage");
        }
        
        if (savedStats) {
          const parsedStats = JSON.parse(savedStats);
          // Recalculate level based on new system
          const updatedStats = {
            ...parsedStats,
            level: calculateLevel(parsedStats.totalPoints)
          };
          setUserStats(updatedStats);
          console.log("✅ Stats loaded from localStorage");
        }
        
        if (savedAchievements) {
          setUnlockedAchievements(JSON.parse(savedAchievements));
          console.log("✅ Achievements loaded from localStorage");
        }
      } catch (storageError) {
        console.error("❌ Failed to load from localStorage:", storageError);
      }
    }
  };

  // Function to logout
  const logout = async () => {
    try {
      const { createClient } = await import("@supabase/supabase-js@2.39.3");
      const supabase = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey
      );
      
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }

    // Clear state
    setAccessToken(null);
    setUserId(null);
    setUserName(null);
    setIsAuthenticated(false);
    setPlants([]);
    setUserStats({
      totalPoints: 0,
      level: 1,
      plantsOwned: 0,
      perfectWaterings: 0,
      badges: [],
    });
    setUnlockedAchievements([]);
    
    // Clear localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    
    setCurrentScreen('login');
  };

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      const savedToken = localStorage.getItem('accessToken');
      const savedUserId = localStorage.getItem('userId');
      const savedUserName = localStorage.getItem('userName');

      if (savedToken && savedUserId) {
        try {
          const { createClient } = await import("@supabase/supabase-js@2.39.3");
          const supabase = createClient(
            `https://${projectId}.supabase.co`,
            publicAnonKey
          );

          const { data: { session }, error } = await supabase.auth.getSession();

          if (!error && session?.access_token) {
            setAccessToken(session.access_token);
            setUserId(savedUserId);
            setUserName(savedUserName || null);
            setIsAuthenticated(true);
            setCurrentScreen('garden');
            
            // Update token in localStorage if it changed
            localStorage.setItem('accessToken', session.access_token);
          } else {
            // Session invalid, clear everything
            logout();
          }
        } catch (error) {
          console.error("Error checking session:", error);
          logout();
        }
      }
      setIsInitialLoad(false);
    };

    checkSession();
  }, []);

  // Load data from backend when authenticated
  useEffect(() => {
    if (isAuthenticated && accessToken && userId && !isInitialLoad) {
      loadFromBackend();
    }
  }, [isAuthenticated, accessToken, userId]);

  // Save to backend when data changes (debounced)
  useEffect(() => {
    if (isAuthenticated && accessToken && userId && !isInitialLoad) {
      const timeoutId = setTimeout(() => {
        saveToBackend();
      }, 1000); // Debounce 1 second

      return () => clearTimeout(timeoutId);
    }
  }, [plants, userStats, unlockedAchievements, isAuthenticated, accessToken, userId]);

  // Save auth info to localStorage
  useEffect(() => {
    if (accessToken) {
      localStorage.setItem('accessToken', accessToken);
    }
    if (userId) {
      localStorage.setItem('userId', userId);
    }
    if (userName) {
      localStorage.setItem('userName', userName);
    }
  }, [accessToken, userId, userName]);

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
        showAchievementAnimation,
        setShowAchievementAnimation,
        currentAchievement,
        setCurrentAchievement,
        unlockedAchievements,
        setUnlockedAchievements,
        accessToken,
        setAccessToken,
        userId,
        setUserId,
        userName,
        setUserName,
        saveToBackend,
        loadFromBackend,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};