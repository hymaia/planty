import { useApp } from "../contexts/AppContext";
import { BottomNav } from "../components/BottomNav";
import { Trophy, Award, Sprout, Droplet, TrendingUp, LogOut } from "lucide-react";

export default function ProfileScreen() {
  const { currentScreen, setCurrentScreen, userStats, plants, setIsAuthenticated, setPlants, setUserStats } = useApp();

  const totalWaterings = plants.reduce((acc, plant) => {
    const daysSinceAdded = Math.floor(
      (new Date().getTime() - new Date(plant.addedDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    return acc + Math.floor(daysSinceAdded / plant.wateringFrequencyDays);
  }, 0);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('signin');
  };

  const handleReset = () => {
    if (confirm("Êtes-vous sûr de vouloir réinitialiser toutes vos données?")) {
      localStorage.clear();
      setPlants([]);
      setUserStats({
        totalPoints: 0,
        level: 1,
        plantsOwned: 0,
        perfectWaterings: 0,
        badges: [],
      });
      setCurrentScreen('garden');
    }
  };

  const achievements = [
    {
      id: "first-plant",
      name: "Premier Pas",
      description: "Ajoutez votre première plante",
      icon: "🌱",
      earned: plants.length > 0,
    },
    {
      id: "five-plants",
      name: "Collectionneur",
      description: "Possédez 5 plantes",
      icon: "🌿",
      earned: plants.length >= 5,
    },
    {
      id: "perfect-watering",
      name: "Timing Parfait",
      description: "Arrosez une plante au moment idéal",
      icon: "💧",
      earned: userStats.perfectWaterings > 0,
    },
    {
      id: "ten-perfect",
      name: "Expert en Arrosage",
      description: "10 arrosages parfaits",
      icon: "🏆",
      earned: userStats.perfectWaterings >= 10,
    },
    {
      id: "level-5",
      name: "Jardinier Confirmé",
      description: "Atteignez le niveau 5",
      icon: "⭐",
      earned: userStats.level >= 5,
    },
    {
      id: "500-points",
      name: "Maître Jardinier",
      description: "Gagnez 500 points",
      icon: "👑",
      earned: userStats.totalPoints >= 500,
    },
  ];

  return (
    <div className="bg-[#fcfff8] relative size-full min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1f4e20] to-[#003300] px-[16px] pt-[24px] pb-[80px]">
        <div className="flex items-center justify-between mb-6">
          <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] not-italic text-white text-[28px]">
            Mon Profil
          </p>
          <button
            className="bg-white/20 backdrop-blur-sm p-2 rounded-full"
            onClick={handleLogout}
          >
            <LogOut className="size-5 text-white" />
          </button>
        </div>

        {/* Level Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-[24px] p-6 border border-white/20">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-[#ffd966] rounded-full size-16 flex items-center justify-center">
              <Trophy className="size-8 text-[#003300]" />
            </div>
            <div className="flex-1">
              <p className="font-['Poppins:Bold',sans-serif] text-white text-[24px]">
                Niveau {userStats.level}
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-white/80 text-[14px]">
                {userStats.totalPoints} points
              </p>
            </div>
          </div>
          
          <div className="bg-white/20 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-[#ffd966] h-full rounded-full transition-all"
              style={{ width: `${(userStats.totalPoints % 500) / 5}%` }}
            />
          </div>
          <p className="font-['Poppins:Light',sans-serif] text-white/60 text-[12px] mt-2 text-right">
            {500 - (userStats.totalPoints % 500)} points pour le niveau suivant
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-[16px] -mt-14 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-[20px] p-4 shadow-lg">
            <div className="bg-[#e5f7cf] rounded-full size-12 flex items-center justify-center mb-3">
              <Sprout className="size-6 text-[#1f4e20]" />
            </div>
            <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[24px]">
              {plants.length}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px]">
              Plantes
            </p>
          </div>
          
          <div className="bg-white rounded-[20px] p-4 shadow-lg">
            <div className="bg-[#e5f7cf] rounded-full size-12 flex items-center justify-center mb-3">
              <Droplet className="size-6 text-[#1f4e20]" />
            </div>
            <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[24px]">
              {totalWaterings}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px]">
              Arrosages
            </p>
          </div>
          
          <div className="bg-white rounded-[20px] p-4 shadow-lg">
            <div className="bg-[#ffd966] rounded-full size-12 flex items-center justify-center mb-3">
              <Award className="size-6 text-[#003300]" />
            </div>
            <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[24px]">
              {userStats.perfectWaterings}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px]">
              Parfaits
            </p>
          </div>
          
          <div className="bg-white rounded-[20px] p-4 shadow-lg">
            <div className="bg-[#ffd966] rounded-full size-12 flex items-center justify-center mb-3">
              <TrendingUp className="size-6 text-[#003300]" />
            </div>
            <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[24px]">
              {achievements.filter(a => a.earned).length}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px]">
              Badges
            </p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="px-[16px]">
        <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[18px] mb-4">
          🏆 Succès
        </p>
        
        <div className="space-y-3 mb-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`rounded-[16px] p-4 flex items-center gap-4 border ${
                achievement.earned
                  ? "bg-white border-[#e5f7cf]"
                  : "bg-gray-50 border-gray-200 opacity-60"
              }`}
            >
              <div className={`text-[40px] shrink-0 ${achievement.earned ? "" : "grayscale"}`}>
                {achievement.icon}
              </div>
              
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#1f4e20] text-[16px]">
                  {achievement.name}
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px]">
                  {achievement.description}
                </p>
              </div>
              
              {achievement.earned && (
                <div className="bg-[#e5f7cf] text-[#1f4e20] rounded-full px-3 py-1">
                  <p className="font-['Poppins:Bold',sans-serif] text-[12px]">
                    ✓
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Reset Button */}
        <button
          className="w-full bg-red-100 text-red-600 font-['Poppins:SemiBold',sans-serif] py-3 rounded-[50px] text-[14px] mb-4"
          onClick={handleReset}
        >
          Réinitialiser les données
        </button>
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}
