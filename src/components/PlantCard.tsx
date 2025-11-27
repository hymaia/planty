import { Plant } from "../types/plant";
import { getWateringStatus } from "../utils/plantUtils";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PlantCardProps {
  plant: Plant;
  onClick: () => void;
}

export function PlantCard({ plant, onClick }: PlantCardProps) {
  const status = getWateringStatus(plant);

  return (
    <div
      className="bg-[rgba(31,78,32,0.08)] box-border content-stretch flex flex-col gap-[12px] items-start p-[10px] relative rounded-[12px] shrink-0 w-[182px] cursor-pointer hover:bg-[rgba(31,78,32,0.12)] transition-colors"
      onClick={onClick}
    >
      <div aria-hidden="true" className="absolute border border-[rgba(31,78,32,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      
      <div className="aspect-[162/103] relative rounded-[8px] shrink-0 w-full overflow-hidden">
        <ImageWithFallback 
          alt={plant.name}
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[8px] size-full" 
          src={plant.image}
        />
      </div>
      
      <div className="flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f4e20] text-[12px]">
        <p className="leading-[1.2] truncate max-w-[162px]">{plant.name}</p>
      </div>
      
      <div className="content-stretch flex flex-col gap-[4px] items-end leading-[0] relative shrink-0 w-full">
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden w-full">
          <div 
            className="h-full rounded-full transition-all"
            style={{ 
              backgroundColor: status.color,
              width: `${Math.min(status.progress, 100)}%`
            }}
          />
        </div>
        <div className="flex flex-col font-['Poppins:Light',sans-serif] justify-center not-italic text-[10px]">
          <p className="leading-[1.2]" style={{ color: status.color }}>
            {status.message}
          </p>
        </div>
      </div>
      
      {plant.level > 1 && (
        <div className="absolute top-2 right-2 bg-[#003300] text-white rounded-full size-6 flex items-center justify-center text-[10px] font-['Poppins:Bold',sans-serif]">
          {plant.level}
        </div>
      )}
    </div>
  );
}