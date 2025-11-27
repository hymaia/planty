import { AppProvider, useApp } from "./contexts/AppContext";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import SignInScreen from "./screens/SignInScreen";
import GardenScreen from "./screens/GardenScreen";
import AddPlantScreen from "./screens/AddPlantScreen";
import PlantDetailScreen from "./screens/PlantDetailScreen";
import CameraScreen from "./screens/CameraScreen";
import TasksScreen from "./screens/TasksScreen";
import ProfileScreen from "./screens/ProfileScreen";
import { Toaster } from "./components/ui/sonner";
import AchievementUnlockedAnimation from "./components/AchievementUnlockedAnimation";
import Favicon from "./components/Favicon";

function AppContent() {
  const { 
    currentScreen, 
    showAchievementAnimation, 
    setShowAchievementAnimation, 
    currentAchievement,
    setCurrentScreen,
    setIsAuthenticated,
    setAccessToken,
    setUserId,
    setUserName
  } = useApp();

  const handleLoginSuccess = (accessToken: string, userId: string) => {
    setAccessToken(accessToken);
    setUserId(userId);
    setIsAuthenticated(true);
    setCurrentScreen('garden');
  };

  const handleSignupSuccess = () => {
    setCurrentScreen('login');
  };

  const renderScreen = () => {
    if (currentScreen === 'login') {
      return (
        <LoginScreen 
          onLoginSuccess={handleLoginSuccess}
          onNavigateToSignup={() => setCurrentScreen('signup')}
        />
      );
    } else if (currentScreen === 'signup') {
      return (
        <SignupScreen 
          onSignupSuccess={handleSignupSuccess}
          onNavigateToLogin={() => setCurrentScreen('login')}
        />
      );
    } else if (currentScreen === 'signin') {
      return <SignInScreen />;
    } else if (currentScreen === 'garden') {
      return <GardenScreen />;
    } else if (currentScreen === 'add-plant') {
      return <AddPlantScreen />;
    } else if (currentScreen === 'camera') {
      return <CameraScreen />;
    } else if (currentScreen === 'tasks') {
      return <TasksScreen />;
    } else if (currentScreen === 'profile') {
      return <ProfileScreen />;
    } else if (currentScreen.startsWith('plant-')) {
      const plantId = currentScreen.replace('plant-', '');
      return <PlantDetailScreen plantId={plantId} />;
    }
    
    return <GardenScreen />;
  };

  return (
    <div className="w-full h-screen overflow-auto">
      <Favicon />
      {renderScreen()}
      <Toaster />
      <AchievementUnlockedAnimation 
        show={showAchievementAnimation} 
        achievement={currentAchievement} 
        onClose={() => setShowAchievementAnimation(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}