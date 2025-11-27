import { useApp } from "../contexts/AppContext";
import { PlantCard } from "../components/PlantCard";
import { BottomNav } from "../components/BottomNav";
import imgNanoBanana from "figma:asset/83b2a6d3a32065d388e36c518064ee0c42a8fd18.png";
import imgNanoBananaEmpty from "figma:asset/cdf1f086c23b16469c7ffa28804d22d166a12d2f.png";

export default function GardenScreen() {
  const { plants, currentScreen, setCurrentScreen, userStats } = useApp();

  return (
    <div className="bg-[#fcfff8] bg-gradient-to-b from-transparent via-transparent to-black/5 relative size-full min-h-screen pb-24">
      {/* Header */}
      <div className="box-border content-stretch flex gap-[10px] items-center justify-between px-[16px] py-[24px]">
        <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] not-italic text-[#003300] text-[28px]">
          Mon Jardin
        </p>
        
        {/* Level indicator */}
        <div className="flex items-center gap-2">
          <div className="bg-[#e5f7cf] px-3 py-1 rounded-full">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[14px]">
              Niveau {userStats.level}
            </p>
          </div>
          <div className="bg-[#ffd966] px-3 py-1 rounded-full">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[14px]">
              {userStats.totalPoints} pts
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {plants.length === 0 ? (
        <div className="relative w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/5">
          <div className="absolute content-stretch flex flex-col gap-[6px] items-center left-1/2 -translate-x-1/2 top-[229px] w-[235px]">
            <div className="relative shrink-0 size-[195px]">
              <img 
                alt="Commencez votre jardin" 
                className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" 
                src={imgNanoBananaEmpty} 
              />
            </div>
            
            <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full">
              <button
                className="relative rounded-[50px] shrink-0 w-full cursor-pointer hover:bg-[#f0f0f0] transition-colors"
                onClick={() => setCurrentScreen('add-plant')}
              >
                <div aria-hidden="true" className="absolute border-2 border-[#003300] border-solid inset-0 pointer-events-none rounded-[50px]" />
                <div className="flex flex-row justify-center size-full">
                  <div className="box-border content-stretch flex gap-[8px] items-start justify-center p-[12px] relative w-full">
                    <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#003300] text-[16px] text-nowrap whitespace-pre">
                      Ajouter une plante
                    </p>
                  </div>
                </div>
              </button>
              
              <button
                className="bg-[#003300] relative rounded-[50px] shrink-0 w-full cursor-pointer hover:bg-[#004400] transition-colors"
                onClick={() => setCurrentScreen('camera')}
              >
                <div aria-hidden="true" className="absolute border border-[#003300] border-solid inset-0 pointer-events-none rounded-[50px]" />
                <div className="flex flex-row justify-center size-full">
                  <div className="box-border content-stretch flex gap-[8px] items-start justify-center p-[12px] relative w-full">
                    <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">
                      Scanner une plante
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Plants Grid */
        <div className="px-[26px] content-start flex flex-wrap gap-[12px] items-start">
          {plants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              onClick={() => setCurrentScreen(`plant-${plant.id}`)}
            />
          ))}

          {/* Add Plant Card */}
          <div
            className="bg-[rgba(31,78,32,0.02)] box-border content-stretch flex flex-col gap-[12px] h-[188px] items-center justify-center p-[10px] relative rounded-[12px] shrink-0 w-[182px] cursor-pointer hover:bg-[rgba(31,78,32,0.06)] transition-colors"
            onClick={() => setCurrentScreen('add-plant')}
          >
            <div aria-hidden="true" className="absolute border border-[rgba(31,78,32,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
            <div className="h-[109.75px] relative shrink-0 w-[137px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img 
                  alt="Ajouter une plante" 
                  className="absolute h-[124.83%] left-0 max-w-none top-[-10.71%] w-full" 
                  src={imgNanoBanana} 
                />
              </div>
            </div>
            <div className="flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f4e20] text-[12px] text-nowrap">
              <p className="leading-[1.2] whitespace-pre">Ajouter une plante</p>
            </div>
          </div>
        </div>
      )}

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}