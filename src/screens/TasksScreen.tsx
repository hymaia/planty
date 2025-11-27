import { useApp } from "../contexts/AppContext";
import { BottomNav } from "../components/BottomNav";
import { calculateDaysUntilWatering, getWateringStatus } from "../utils/plantUtils";
import { Droplet, Calendar } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function TasksScreen() {
  const { plants, currentScreen, setCurrentScreen } = useApp();

  // Sort plants by watering urgency
  const sortedPlants = [...plants].sort((a, b) => {
    const daysA = calculateDaysUntilWatering(a);
    const daysB = calculateDaysUntilWatering(b);
    return daysA - daysB;
  });

  const tasksToday = sortedPlants.filter(p => calculateDaysUntilWatering(p) <= 0);
  const tasksUpcoming = sortedPlants.filter(p => {
    const days = calculateDaysUntilWatering(p);
    return days > 0 && days <= 3;
  });

  return (
    <div className="bg-[#fcfff8] relative size-full min-h-screen pb-24">
      {/* Header */}
      <div className="box-border content-stretch flex gap-[10px] items-center justify-between px-[16px] py-[24px]">
        <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] not-italic text-[#003300] text-[28px]">
          Mes Tâches
        </p>
        
        <div className="bg-[#ffd966] px-3 py-1 rounded-full">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[14px]">
            {tasksToday.length} aujourd'hui
          </p>
        </div>
      </div>

      <div className="px-[16px] space-y-6">
        {/* Today's Tasks */}
        {tasksToday.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Droplet className="size-5 text-[#f19408]" />
              <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[18px]">
                À arroser aujourd'hui
              </p>
            </div>
            
            <div className="space-y-3">
              {tasksToday.map((plant) => {
                const status = getWateringStatus(plant);
                return (
                  <div
                    key={plant.id}
                    className="bg-white rounded-[16px] p-4 flex items-center gap-4 cursor-pointer hover:bg-[#f9f9f9] transition-colors border border-[#e5e5e5]"
                    onClick={() => setCurrentScreen(`plant-${plant.id}`)}
                  >
                    <div className="size-[60px] rounded-[12px] overflow-hidden shrink-0">
                      <ImageWithFallback
                        alt={plant.name}
                        className="size-full object-cover"
                        src={plant.image}
                      />
                    </div>
                    
                    <div className="flex-1">
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[#1f4e20] text-[16px]">
                        {plant.name}
                      </p>
                      <p 
                        className="font-['Poppins:Medium',sans-serif] text-[12px] mt-1"
                        style={{ color: status.color }}
                      >
                        {status.message}
                      </p>
                    </div>
                    
                    <div className="bg-[#f19408] text-white rounded-full size-10 flex items-center justify-center shrink-0">
                      <Droplet className="size-5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Upcoming Tasks */}
        {tasksUpcoming.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="size-5 text-[#1f4e20]" />
              <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[18px]">
                Prochainement
              </p>
            </div>
            
            <div className="space-y-3">
              {tasksUpcoming.map((plant) => {
                const status = getWateringStatus(plant);
                const daysUntil = calculateDaysUntilWatering(plant);
                
                return (
                  <div
                    key={plant.id}
                    className="bg-white rounded-[16px] p-4 flex items-center gap-4 cursor-pointer hover:bg-[#f9f9f9] transition-colors border border-[#e5e5e5]"
                    onClick={() => setCurrentScreen(`plant-${plant.id}`)}
                  >
                    <div className="size-[60px] rounded-[12px] overflow-hidden shrink-0">
                      <ImageWithFallback
                        alt={plant.name}
                        className="size-full object-cover"
                        src={plant.image}
                      />
                    </div>
                    
                    <div className="flex-1">
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[#1f4e20] text-[16px]">
                        {plant.name}
                      </p>
                      <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px] mt-1">
                        Dans {daysUntil} jour{daysUntil > 1 ? 's' : ''}
                      </p>
                    </div>
                    
                    <div className="bg-[#e5f7cf] text-[#1f4e20] rounded-full px-3 py-1">
                      <p className="font-['Poppins:SemiBold',sans-serif] text-[12px]">
                        {daysUntil}j
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {plants.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-[#e5f7cf] rounded-full size-20 flex items-center justify-center mx-auto mb-4">
              <Calendar className="size-10 text-[#1f4e20]" />
            </div>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[18px] mb-2">
              Aucune tâche
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
              Ajoutez des plantes pour voir vos tâches
            </p>
          </div>
        )}

        {/* All tasks done state */}
        {plants.length > 0 && tasksToday.length === 0 && tasksUpcoming.length === 0 && (
          <div className="text-center py-12">
            <div className="text-[60px] mb-4">🎉</div>
            <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[20px] mb-2">
              Tout est à jour!
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
              Vos plantes sont bien entretenues
            </p>
          </div>
        )}
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}
