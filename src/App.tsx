import { AppProvider, useApp } from "./contexts/AppContext";
import SignInScreen from "./screens/SignInScreen";
import GardenScreen from "./screens/GardenScreen";
import AddPlantScreen from "./screens/AddPlantScreen";
import PlantDetailScreen from "./screens/PlantDetailScreen";
import CameraScreen from "./screens/CameraScreen";
import TasksScreen from "./screens/TasksScreen";
import ProfileScreen from "./screens/ProfileScreen";
import { Toaster } from "./components/ui/sonner";

function AppContent() {
  const { currentScreen } = useApp();

  const renderScreen = () => {
    if (currentScreen === 'signin') {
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
      {renderScreen()}
      <Toaster />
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
