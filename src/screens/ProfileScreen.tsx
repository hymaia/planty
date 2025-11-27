import { useApp } from "../contexts/AppContext";
import { BottomNav } from "../components/BottomNav";
import { Trophy, Award, Sprout, Droplet, TrendingUp, LogOut, User } from "lucide-react";
import { ACHIEVEMENTS } from "../utils/achievements";
import { getLevelProgress } from "../utils/plantUtils";

export default function ProfileScreen() {
  const { 
    currentScreen, 
    setCurrentScreen, 
    userStats, 
    plants,
    userName,
    logout,
    setShowAchievementAnimation,
    setCurrentAchievement,
    unlockedAchievements 
  } = useApp();

  const totalWaterings = plants.reduce((acc, plant) => {
    const daysSinceAdded = Math.floor(
      (new Date().getTime() - new Date(plant.addedDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    return acc + Math.floor(daysSinceAdded / plant.wateringFrequencyDays);
  }, 0);

  const handleLogout = () => {
    if (confirm("Êtes-vous sûr de vouloir vous déconnecter?")) {
      logout();
    }
  };

  // Use centralized achievements
  const achievementsToDisplay = ACHIEVEMENTS.map(achievement => ({
    ...achievement,
    earned: achievement.checkUnlocked(userStats, plants)
  }));
  
  return (
    <div className="bg-[#fcfff8] relative size-full min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1f4e20] to-[#003300] px-[16px] pt-[24px] pb-[80px]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 rounded-full size-12 flex items-center justify-center">
              <User className="size-6 text-white" />
            </div>
            <div>
              <p className="font-['Poppins:Bold',sans-serif] text-white text-[20px]">
                {userName || "Cactus Anonyme"}
              </p>
              <p className="font-['Poppins:Light',sans-serif] text-white/80 text-[12px]">
                Jardinier niveau {userStats.level}
              </p>
            </div>
          </div>
          <button
            className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-colors"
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
              style={{ 
                width: `${(() => {
                  const { pointsInCurrentLevel, pointsForNextLevel } = getLevelProgress(userStats.totalPoints);
                  return (pointsInCurrentLevel / pointsForNextLevel) * 100;
                })()}%` 
              }}
            />
          </div>
          <p className="font-['Poppins:Light',sans-serif] text-white/60 text-[12px] mt-2 text-right">
            {(() => {
              const { pointsInCurrentLevel, pointsForNextLevel } = getLevelProgress(userStats.totalPoints);
              return pointsForNextLevel - pointsInCurrentLevel;
            })()} points pour le niveau suivant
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
              {achievementsToDisplay.filter(a => a.earned).length}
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
          {achievementsToDisplay.map((achievement) => (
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

        {/* Test Animation Button */}
        <button
          className="w-full bg-[#ffd966] text-[#003300] font-['Poppins:Bold',sans-serif] py-3 rounded-[50px] text-[14px] mb-4"
          onClick={() => {
            setCurrentAchievement(ACHIEVEMENTS[0]);
            setShowAchievementAnimation(true);
          }}
        >
          🎉 Tester l'animation de succès
        </button>
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}