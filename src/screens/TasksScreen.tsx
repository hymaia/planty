import { useApp } from "../contexts/AppContext";
import { BottomNav } from "../components/BottomNav";
import { calculateDaysUntilWatering } from "../utils/plantUtils";
import { Droplet, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

interface WateringTask {
  date: Date;
  plants: typeof plants;
}

export default function TasksScreen() {
  const { plants, currentScreen, setCurrentScreen } = useApp();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Get calendar data for the current month
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  const monthNames = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];

  const dayNames = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

  // Group plants by watering date (aggregate dates within 1 day)
  // Generate ALL future watering dates for each plant within the current month
  const wateringTasksByDate = new Map<string, typeof plants>();

  plants.forEach((plant) => {
    const lastWatered = new Date(plant.lastWatered);
    const frequency = plant.wateringFrequencyDays;
    
    // Calculate all watering dates from now until the end of the displayed month
    const endOfMonth = new Date(year, month + 1, 0);
    let currentWateringDate = new Date(lastWatered);
    
    // Find the first watering date that's in the future or today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    while (currentWateringDate < today) {
      currentWateringDate.setDate(currentWateringDate.getDate() + frequency);
    }
    
    // Add all watering dates until the end of the displayed month
    while (currentWateringDate <= endOfMonth) {
      const wateringDate = new Date(currentWateringDate);
      wateringDate.setHours(0, 0, 0, 0);
      
      // Check if there's already a task within 1 day to aggregate
      let foundNearbyDate = false;
      wateringTasksByDate.forEach((plantsOnDate, dateStr) => {
        const existingDate = new Date(dateStr);
        const daysDiff = Math.abs((wateringDate.getTime() - existingDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysDiff <= 1) {
          plantsOnDate.push(plant);
          foundNearbyDate = true;
        }
      });

      if (!foundNearbyDate) {
        const dateKey = wateringDate.toISOString().split('T')[0];
        if (!wateringTasksByDate.has(dateKey)) {
          wateringTasksByDate.set(dateKey, []);
        }
        wateringTasksByDate.get(dateKey)!.push(plant);
      }
      
      // Move to next watering date
      currentWateringDate.setDate(currentWateringDate.getDate() + frequency);
    }
  });

  // Create calendar grid
  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Get plants to water for a specific day
  const getPlantsForDay = (day: number) => {
    const date = new Date(year, month, day, 0, 0, 0, 0);
    const dateKey = date.toISOString().split('T')[0];
    return wateringTasksByDate.get(dateKey) || [];
  };

  // Check if a day is today
  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && 
           month === today.getMonth() && 
           year === today.getFullYear();
  };

  // Navigate months
  const previousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  // Selected day for details
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const selectedPlants = selectedDay ? getPlantsForDay(selectedDay) : [];

  return (
    <div className="bg-[#fcfff8] bg-gradient-to-b from-transparent via-transparent to-black/5 relative h-screen flex flex-col">
      {/* Header */}
      <div className="box-border content-stretch flex gap-[10px] items-center justify-between px-[16px] py-[24px] shrink-0">
        <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] not-italic text-[#003300] text-[28px]">
          Planning
        </p>
        
        <div className="bg-[#ffd966] px-3 py-1 rounded-full">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[14px]">
            {Array.from(wateringTasksByDate.values()).flat().length} arrosages
          </p>
        </div>
      </div>

      <div className="px-[16px] space-y-4 overflow-y-auto flex-1 pb-36">
        {plants.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-[#e5f7cf] rounded-full size-20 flex items-center justify-center mx-auto mb-4">
              <Droplet className="size-10 text-[#1f4e20]" />
            </div>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[18px] mb-2">
              Aucune tâche
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
              Ajoutez des plantes pour voir vos tâches
            </p>
          </div>
        ) : (
          <>
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={previousMonth}
                className="size-10 flex items-center justify-center rounded-full hover:bg-[#e5f7cf] transition-colors"
              >
                <ChevronLeft className="size-5 text-[#003300]" />
              </button>
              
              <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[18px]">
                {monthNames[month]} {year}
              </p>
              
              <button
                onClick={nextMonth}
                className="size-10 flex items-center justify-center rounded-full hover:bg-[#e5f7cf] transition-colors"
              >
                <ChevronRight className="size-5 text-[#003300]" />
              </button>
            </div>

            {/* Calendar */}
            <div className="bg-white rounded-[16px] p-4 border border-[#e5e5e5]">
              {/* Day names */}
              <div className="grid grid-cols-7 gap-2 mb-3">
                {dayNames.map((dayName) => (
                  <div key={dayName} className="text-center">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-[#707b81] text-[12px]">
                      {dayName}
                    </p>
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, index) => {
                  if (day === null) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
                  }

                  const plantsForDay = getPlantsForDay(day);
                  const hasWatering = plantsForDay.length > 0;
                  const isTodayDate = isToday(day);
                  const isSelected = selectedDay === day;

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(isSelected ? null : day)}
                      className={`
                        aspect-square rounded-lg flex flex-col items-center justify-center relative
                        transition-all
                        ${isTodayDate ? 'bg-[#003300] text-white' : ''}
                        ${hasWatering && !isTodayDate ? 'bg-[#e5f7cf]' : ''}
                        ${isSelected ? 'ring-2 ring-[#003300] scale-105' : ''}
                        ${!hasWatering && !isTodayDate ? 'hover:bg-[#f9f9f9]' : ''}
                      `}
                    >
                      <p className={`
                        font-['Poppins:SemiBold',sans-serif] text-[14px]
                        ${isTodayDate ? 'text-white' : 'text-[#003300]'}
                      `}>
                        {day}
                      </p>
                      
                      {hasWatering && (
                        <div className="flex items-center gap-0.5 mt-1">
                          {plantsForDay.slice(0, 3).map((_, i) => (
                            <div
                              key={i}
                              className={`size-1.5 rounded-full ${
                                isTodayDate ? 'bg-[#ffd966]' : 'bg-[#1f4e20]'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Day Details */}
            {selectedDay && selectedPlants.length > 0 && (
              <div className="bg-white rounded-[16px] p-4 border border-[#e5e5e5]">
                <div className="flex items-center gap-2 mb-3">
                  <Droplet className="size-5 text-[#1f4e20]" />
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px]">
                    {selectedDay} {monthNames[month]} - {selectedPlants.length} plante{selectedPlants.length > 1 ? 's' : ''}
                  </p>
                </div>

                <div className="space-y-2">
                  {selectedPlants.map((plant) => (
                    <div
                      key={plant.id}
                      onClick={() => setCurrentScreen(`plant-${plant.id}`)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f9f9f9] transition-colors cursor-pointer"
                    >
                      <div className="size-[50px] rounded-[10px] overflow-hidden shrink-0">
                        <ImageWithFallback
                          alt={plant.name}
                          className="size-full object-cover"
                          src={plant.image}
                        />
                      </div>
                      
                      <div className="flex-1">
                        <p className="font-['Poppins:SemiBold',sans-serif] text-[#1f4e20] text-[14px]">
                          {plant.name}
                        </p>
                        <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px]">
                          {plant.species}
                        </p>
                      </div>

                      <div className="bg-[#e5f7cf] rounded-full p-2">
                        <Droplet className="size-4 text-[#1f4e20]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Legend */}
            <div className="flex items-center justify-center gap-4 text-[12px]">
              <div className="flex items-center gap-2">
                <div className="size-6 rounded-lg bg-[#003300]" />
                <p className="font-['Poppins:Regular',sans-serif] text-[#707b81]">
                  Aujourd'hui
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-6 rounded-lg bg-[#e5f7cf]" />
                <p className="font-['Poppins:Regular',sans-serif] text-[#707b81]">
                  Arrosage
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}
