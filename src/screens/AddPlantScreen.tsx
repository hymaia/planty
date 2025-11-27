import { useState } from "react";
import { Search, ArrowLeft, Loader2 } from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { Plant } from "../types/plant";
import { PLANT_DATABASE } from "../types/plant";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { getPlantDetailedInfo } from "../utils/openaiPlantInfo";
import { toast } from "sonner@2.0.3";

export default function AddPlantScreen() {
  const { setCurrentScreen, plants, setPlants, userStats, setUserStats } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingPlantName, setLoadingPlantName] = useState<string | null>(null);
  
  const filteredPlants = PLANT_DATABASE.filter(plant =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const plantImages: { [key: string]: string } = {
    // Plantes tropicales
    "Pothos Doré": "https://images.unsplash.com/photo-1596724878582-76f1a8fdc24f?w=400",
    "Monstera Deliciosa": "https://images.unsplash.com/photo-1626929252164-27c26d107b00?w=400",
    "Philodendron": "https://images.unsplash.com/photo-1593482892290-f54927ae1bb8?w=400",
    "Calathea": "https://images.unsplash.com/photo-1598880940371-c756e015faf1?w=400",
    "Fougère de Boston": "https://images.unsplash.com/photo-1557500608-fecd8ace8b38?w=400",
    "Anthurium": "https://images.unsplash.com/photo-1608629163253-bb5a5c4ba89f?w=400",
    "Bégonia Maculata": "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400",
    "Alocasia": "https://images.unsplash.com/photo-1617892652592-44f0c4032b5d?w=400",
    
    // Succulentes et cactus
    "Aloe Vera": "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400",
    "Plante Serpent": "https://images.unsplash.com/photo-1668426231244-1827c29ef8e1?w=400",
    "Echeveria": "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400",
    "Crassula Ovata": "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=400",
    "Plante de Jade": "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=400",
    "Haworthia": "https://images.unsplash.com/photo-1524489001419-efdde351fa46?w=400",
    "Sedum": "https://images.unsplash.com/photo-1503511946849-f591e71c28e3?w=400",
    "Cactus de Noël": "https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=400",
    
    // Plantes d'intérieur faciles
    "Fleur de Lune": "https://images.unsplash.com/photo-1621923164562-21d3118adae4?w=400",
    "Plante Araignée": "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400",
    "Caoutchouc": "https://images.unsplash.com/photo-1614594895304-fe7116ac3b58?w=400",
    "Dracaena Marginata": "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400",
    "Pilea Peperomioides": "https://images.unsplash.com/photo-1568359957812-5338c8ab3e9a?w=400",
    "ZZ Plant": "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400",
    "Peperomia": "https://images.unsplash.com/photo-1616697689655-2e8f6de3f21c?w=400",
    "Maranta": "https://images.unsplash.com/photo-1591958911259-bee2173bddc6?w=400",
    
    // Ficus et arbres
    "Ficus Benjamina": "https://images.unsplash.com/photo-1604998103924-89e012e5265a?w=400",
    "Figuier Lyre": "https://images.unsplash.com/photo-1617807420253-ac17e1045604?w=400",
    "Schefflera": "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
    "Yucca": "https://images.unsplash.com/photo-1610008351822-e210d02aec1d?w=400",
    
    // Plantes grimpantes
    "Scindapsus": "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=400",
    "Lierre Anglais": "https://images.unsplash.com/photo-1534856966153-c86d43d53fe0?w=400",
    "Chaîne des Cœurs": "https://images.unsplash.com/photo-1607367583311-7f3a9f8c2a23?w=400",
    "Hoya": "https://images.unsplash.com/photo-1618859501165-30c3c9b46c3b?w=400",
    
    // Plantes fleuries
    "Orchidée Phalaenopsis": "https://images.unsplash.com/photo-1601313319266-e4b0c8b4e944?w=400",
    "Violette Africaine": "https://images.unsplash.com/photo-1559235038-1b0faec3d8e5?w=400",
    "Broméliacée": "https://images.unsplash.com/photo-1584589094551-7571f3c2b8d1?w=400",
    "Kalanchoé": "https://images.unsplash.com/photo-1602005815032-b4b5a02c5c71?w=400",
    
    // Plantes aromatiques
    "Basilic": "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=400",
    "Menthe": "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400",
    "Romarin": "https://images.unsplash.com/photo-1584090532963-33dc7c1d2c8b?w=400",
    "Thym": "https://images.unsplash.com/photo-1607184427062-c06df9a8c11c?w=400",
    "Persil": "https://images.unsplash.com/photo-1623890497991-a82f995c2b05?w=400",
    "Coriandre": "https://images.unsplash.com/photo-1565360952630-2c49f5d4eb51?w=400",
    "Lavande": "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=400",
    
    // Plantes palmiers
    "Palmier Areca": "https://images.unsplash.com/photo-1612363148951-15f16817648f?w=400",
    "Palmier Kentia": "https://images.unsplash.com/photo-1600411832986-5a4477dda040?w=400",
    "Chamaedorea": "https://images.unsplash.com/photo-1610411039410-fd636c99fba0?w=400",
    
    // Plantes exotiques
    "Strelitzia": "https://images.unsplash.com/photo-1608629163253-bb5a5c4ba89f?w=400",
    "Dieffenbachia": "https://images.unsplash.com/photo-1612363148992-09d84921de1a?w=400",
    "Croton": "https://images.unsplash.com/photo-1611211232932-64d7a7d62a7c?w=400",
    "Aglaonema": "https://images.unsplash.com/photo-1610411039655-02c8b2e97ca3?w=400",
    "Cordyline": "https://images.unsplash.com/photo-1617807420253-ac17e1045604?w=400",
    "Syngonium": "https://images.unsplash.com/photo-1612363148951-15f16817648f?w=400",
  };

  const addPlant = async (plantData: typeof PLANT_DATABASE[0]) => {
    try {
      setLoadingPlantName(plantData.name);
      toast.info("Récupération des informations...", {
        description: "Interrogation d'OpenAI pour les détails",
      });

      // Get detailed info from OpenAI
      const detailedInfo = await getPlantDetailedInfo(plantData.name, plantData.scientificName);

      const newPlant: Plant = {
        id: `plant-${Date.now()}`,
        name: detailedInfo.name,
        scientificName: detailedInfo.scientificName,
        image: plantImages[plantData.name] || "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
        wateringFrequencyDays: detailedInfo.wateringFrequencyDays,
        lastWatered: new Date(),
        addedDate: new Date(),
        healthScore: 100,
        level: 1,
        // Add detailed OpenAI information
        description: detailedInfo.description,
        lightRequirements: detailedInfo.lightRequirements,
        humidityLevel: detailedInfo.humidityLevel,
        temperatureRange: detailedInfo.temperatureRange,
        soilType: detailedInfo.soilType,
        careTips: detailedInfo.careTips,
        commonProblems: detailedInfo.commonProblems,
        toxicity: detailedInfo.toxicity,
        fertilizing: detailedInfo.fertilizing,
        pruning: detailedInfo.pruning,
        propagation: detailedInfo.propagation,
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
      
      toast.success("Plante ajoutée!", {
        description: `${detailedInfo.name} avec infos détaillées`,
      });
      
      setCurrentScreen('garden');
    } catch (error) {
      console.error("Error adding plant:", error);
      toast.error("Erreur lors de l'ajout", {
        description: "Impossible de récupérer les informations détaillées",
      });
    } finally {
      setLoadingPlantName(null);
    }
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