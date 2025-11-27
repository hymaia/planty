import { useState } from "react";
import { Search, ArrowLeft } from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { Plant } from "../types/plant";
import { PLANT_DATABASE } from "../types/plant";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function AddPlantScreen() {
  const { setCurrentScreen, plants, setPlants, userStats, setUserStats } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredPlants = PLANT_DATABASE.filter(plant =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const plantImages: { [key: string]: string } = {
    "Green Money Plant": "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
    "Pothos": "https://images.unsplash.com/photo-1596724878582-76f1a8fdc24f?w=400",
    "Snake Plant": "https://images.unsplash.com/photo-1668426231244-1827c29ef8e1?w=400",
    "Monstera": "https://images.unsplash.com/photo-1626929252164-27c26d107b00?w=400",
    "Peace Lily": "https://images.unsplash.com/photo-1621923164562-21d3118adae4?w=400",
    "Aloe Vera": "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400",
    "Ficus": "https://images.unsplash.com/photo-1604998103924-89e012e5265a?w=400",
    "Spider Plant": "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400",
  };

  const addPlant = (plantData: typeof PLANT_DATABASE[0]) => {
    const newPlant: Plant = {
      id: `plant-${Date.now()}`,
      name: plantData.name,
      scientificName: plantData.scientificName,
      image: plantImages[plantData.name] || "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
      wateringFrequencyDays: plantData.wateringFrequencyDays,
      lastWatered: new Date(),
      addedDate: new Date(),
      healthScore: 100,
      level: 1,
    };

    const updatedPlants = [...plants, newPlant];
    setPlants(updatedPlants);
    
    const updatedStats = {
      ...userStats,
      plantsOwned: updatedPlants.length,
      totalPoints: userStats.totalPoints + 10, // Bonus for adding a plant
    };
    setUserStats(updatedStats);
    
    localStorage.setItem('plants', JSON.stringify(updatedPlants));
    localStorage.setItem('userStats', JSON.stringify(updatedStats));
    
    setCurrentScreen('garden');
  };

  return (
    <div className="bg-[#fcfff8] relative size-full min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-[#e5e5e5] sticky top-0 z-10">
        <div className="box-border content-stretch flex gap-[16px] items-center px-[16px] py-[20px]">
          <button
            className="bg-white box-border content-stretch flex flex-col gap-[14px] items-center justify-center p-[10px] relative rounded-[40px] shrink-0 size-[44px] border border-[#e5e5e5]"
            onClick={() => setCurrentScreen('garden')}
          >
            <ArrowLeft className="size-5 text-[#003300]" />
          </button>
          <p className="font-['Poppins:Bold',sans-serif] leading-[28px] text-[#003300] text-[20px]">
            Ajouter une plante
          </p>
        </div>

        {/* Search Bar */}
        <div className="px-[16px] pb-[16px]">
          <div className="bg-white relative rounded-[50px] w-full border border-[#e5e5e5]">
            <div className="flex flex-row items-center size-full">
              <div className="box-border content-stretch flex gap-[12px] items-center px-[20px] py-[14px] relative w-full">
                <Search className="size-5 text-[#707b81]" />
                <input
                  type="text"
                  placeholder="Rechercher une plante..."
                  className="flex-1 font-['Poppins:Regular',sans-serif] text-[16px] text-[#1a3025] outline-none bg-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-[16px] py-[20px] flex gap-3">
        <button
          className="flex-1 bg-[#e5f7cf] px-4 py-3 rounded-[16px] flex items-center justify-center gap-2"
          onClick={() => setCurrentScreen('camera')}
        >
          <Search className="size-5 text-[#003300]" />
          <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-[#003300]">
            Scanner
          </p>
        </button>
      </div>

      {/* Plants List */}
      <div className="px-[16px] pb-[20px]">
        <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-3">
          {searchQuery ? "Résultats de recherche" : "Plantes populaires"}
        </p>
        
        <div className="flex flex-col gap-3">
          {filteredPlants.map((plant, index) => (
            <div
              key={index}
              className="bg-white rounded-[16px] p-4 flex items-center gap-4 cursor-pointer hover:bg-[#f9f9f9] transition-colors border border-[#e5e5e5]"
              onClick={() => addPlant(plant)}
            >
              <div className="size-[80px] rounded-[12px] overflow-hidden shrink-0">
                <ImageWithFallback
                  alt={plant.name}
                  className="size-full object-cover"
                  src={plantImages[plant.name] || "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400"}
                />
              </div>
              
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#1f4e20] text-[16px]">
                  {plant.name}
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#828a89] text-[12px] italic">
                  {plant.scientificName}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="bg-[#e5f7cf] px-2 py-1 rounded-[8px]">
                    <p className="font-['Poppins:Medium',sans-serif] text-[#1f4e20] text-[10px]">
                      {plant.category}
                    </p>
                  </div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[10px]">
                    Arrosage tous les {plant.wateringFrequencyDays} jours
                  </p>
                </div>
              </div>
              
              <button className="bg-[#1f4e20] text-white rounded-full size-[40px] flex items-center justify-center shrink-0">
                <span className="text-[24px] leading-none">+</span>
              </button>
            </div>
          ))}
        </div>

        {filteredPlants.length === 0 && (
          <div className="text-center py-12">
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
              Aucune plante trouvée
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
