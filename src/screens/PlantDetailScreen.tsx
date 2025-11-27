import { useState } from "react";
import { ArrowLeft, Droplet, TrendingUp, Award, Trash2 } from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { Plant } from "../types/plant";
import { getWateringStatus, waterPlant, calculateDaysUntilWatering } from "../utils/plantUtils";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";

interface PlantDetailScreenProps {
  plantId: string;
}

export default function PlantDetailScreen({
  plantId,
  onBack
}: PlantDetailScreenProps) {
  const { plants, setPlants, setCurrentScreen, userStats, setUserStats } = useApp();
  const plant = plants.find(p => p.id === plantId);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showOverwateringWarning, setShowOverwateringWarning] = useState(false);

  if (!plant) {
    setCurrentScreen('garden');
    return null;
  }

  const status = getWateringStatus(plant);
  const daysUntil = calculateDaysUntilWatering(plant);

  const handleWater = () => {
    // Si arrosage trop en avance (plus de 2 jours), afficher un avertissement
    if (daysUntil > 2) {
      setShowOverwateringWarning(true);
      return;
    }
    
    performWatering();
  };
  
  const performWatering = () => {
    const points = waterPlant(plant, plants, setPlants, userStats, setUserStats);
    
    if (points === 50) {
      toast.success(`Parfait! +${points} points`, {
        description: "Arrosage au moment idéal!",
      });
    } else if (points > 0) {
      toast.success(`+${points} points`, {
        description: "Plante arrosée avec succès",
      });
    } else if (daysUntil > 2) {
      toast.error("Sur-arrosage! -15% de santé", {
        description: "Votre plante risque de pourrir...",
      });
    } else {
      toast.warning("Plante arrosée", {
        description: "Ce n'était pas le moment idéal, la santé de votre plante diminue.",
      });
    }
    
    setShowOverwateringWarning(false);
  };

  const handleDelete = () => {
    const updatedPlants = plants.filter(p => p.id !== plantId);
    setPlants(updatedPlants);
    localStorage.setItem('plants', JSON.stringify(updatedPlants));
    toast.success("Plante retirée du jardin");
    setCurrentScreen('garden');
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-[#fcfff8] relative size-full min-h-screen">
      {/* Header with Image */}
      <div className="relative h-[300px] w-full">
        <ImageWithFallback
          alt={plant.name}
          className="size-full object-cover"
          src={plant.image}
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#fcfff8]" />
        
        {/* Back button */}
        <button
          className="absolute top-6 left-4 bg-white/90 backdrop-blur-sm box-border content-stretch flex flex-col gap-[14px] items-center justify-center p-[10px] relative rounded-[40px] shrink-0 size-[44px]"
          onClick={() => setCurrentScreen('garden')}
        >
          <ArrowLeft className="size-5 text-[#003300]" />
        </button>
      </div>

      {/* Content */}
      <div className="px-6 pb-8 -mt-8 relative">
        {/* Back Button */}
        <button
          onClick={() => setCurrentScreen('garden')}
          className="mb-4 flex items-center gap-2 text-[#003300] font-['Poppins:SemiBold',sans-serif] text-[14px] hover:opacity-70 transition-opacity"
        >
          <ArrowLeft className="size-5" />
          Retour
        </button>

        {/* Plant Info Card */}
        <div className="bg-white rounded-[24px] p-6 shadow-lg mb-6">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h1 className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[24px] leading-tight mb-1">
                {plant.name}
              </h1>
              <p className="font-['Poppins:Regular',sans-serif] text-[#828a89] text-[14px] italic">
                {plant.scientificName}
              </p>
            </div>
            
            {plant.level > 1 && (
              <div className="bg-[#ffd966] text-[#003300] rounded-full size-12 flex items-center justify-center shrink-0">
                <p className="font-['Poppins:Bold',sans-serif] text-[16px]">
                  {plant.level}
                </p>
              </div>
            )}
          </div>
          
          <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[12px] mt-2">
            Dans votre jardin depuis le {formatDate(plant.addedDate)}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-[16px] p-4 text-center">
            <div className="bg-[#e5f7cf] rounded-full size-12 flex items-center justify-center mx-auto mb-2">
              <Droplet className="size-6 text-[#1f4e20]" />
            </div>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#1f4e20] text-[16px]">
              {plant.wateringFrequencyDays}j
            </p>
            <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[10px]">
              Fréquence
            </p>
          </div>
          
          <div className="bg-white rounded-[16px] p-4 text-center">
            <div className="bg-[#e5f7cf] rounded-full size-12 flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="size-6 text-[#1f4e20]" />
            </div>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#1f4e20] text-[16px]">
              {plant.healthScore}%
            </p>
            <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[10px]">
              Santé
            </p>
          </div>
          
          <div className="bg-white rounded-[16px] p-4 text-center">
            <div className="bg-[#ffd966] rounded-full size-12 flex items-center justify-center mx-auto mb-2">
              <Award className="size-6 text-[#003300]" />
            </div>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px]">
              Niv. {plant.level}
            </p>
            <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[10px]">
              Niveau
            </p>
          </div>
        </div>

        {/* Health Status Gauge */}
        <div className="bg-white rounded-[20px] p-6 mb-6">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-4">
            🌱 État de santé
          </p>
          
          <div className="mb-4">
            <div className="h-6 bg-gray-200 rounded-full overflow-hidden relative">
              <div 
                className="h-full rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                style={{ 
                  backgroundColor: 
                    plant.healthScore >= 80 ? '#16a34a' :
                    plant.healthScore >= 60 ? '#84cc16' :
                    plant.healthScore >= 30 ? '#f19408' : '#dc2626',
                  width: `${plant.healthScore}%`
                }}
              >
                {plant.healthScore > 15 && (
                  <span className="font-['Poppins:Bold',sans-serif] text-white text-[14px]">
                    {plant.healthScore}%
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-[32px]">
              {plant.healthScore >= 80 ? '🌟' :
               plant.healthScore >= 60 ? '😊' :
               plant.healthScore >= 30 ? '😟' : '🆘'}
            </span>
            <div className="flex-1">
              <p 
                className="font-['Poppins:SemiBold',sans-serif] text-[14px]"
                style={{ 
                  color: 
                    plant.healthScore >= 80 ? '#16a34a' :
                    plant.healthScore >= 60 ? '#84cc16' :
                    plant.healthScore >= 30 ? '#f19408' : '#dc2626'
                }}
              >
                {plant.healthScore >= 80 ? 'Excellente santé!' :
                 plant.healthScore >= 60 ? 'En bonne santé' :
                 plant.healthScore >= 30 ? 'Santé fragile' : 'Plante en danger!'}
              </p>
              <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[12px]">
                {plant.healthScore >= 80 ? 'Continuez comme ça, votre plante est épanouie!' :
                 plant.healthScore >= 60 ? 'Votre plante se porte bien' :
                 plant.healthScore >= 30 ? 'Attention à vos arrosages' : 'Arrosez au bon moment pour sauver votre plante'}
              </p>
            </div>
          </div>
          
          {plant.healthScore < 30 && (
            <div className="mt-4 bg-[#fee2e2] rounded-[12px] p-3">
              <p className="font-['Poppins:Medium',sans-serif] text-[#dc2626] text-[12px]">
                ⚠️ Votre plante souffre! Respectez bien la fréquence d'arrosage de {plant.wateringFrequencyDays} jours pour la sauver.
              </p>
            </div>
          )}
        </div>

        {/* Watering Status */}
        <div className="bg-white rounded-[20px] p-6 mb-6">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-4">
            État d'arrosage
          </p>
          
          <div className="mb-4">
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all"
                style={{ 
                  backgroundColor: status.color,
                  width: `${Math.min(status.progress, 100)}%`
                }}
              />
            </div>
          </div>
          
          <div className="flex justify-between items-center mb-4">
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[12px]">
              Dernier arrosage: {formatDate(plant.lastWatered)}
            </p>
            <p 
              className="font-['Poppins:SemiBold',sans-serif] text-[14px]"
              style={{ color: status.color }}
            >
              {status.message}
            </p>
          </div>
          
          <button
            className="bg-[#1f4e20] text-white font-['Poppins:Bold',sans-serif] w-full py-4 rounded-[50px] text-[16px] flex items-center justify-center gap-2 hover:bg-[#003300] transition-colors"
            onClick={handleWater}
          >
            <Droplet className="size-5" />
            Arroser maintenant
          </button>
          
          {daysUntil === 0 && (
            <p className="font-['Poppins:Light',sans-serif] text-[#f19408] text-[12px] text-center mt-2">
              🏆 Arrosez maintenant pour gagner 50 points!
            </p>
          )}
        </div>

        {/* Tips */}
        <div className="bg-[#e5f7cf] rounded-[20px] p-6 mb-6">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-3">
            💡 Conseils d'entretien
          </p>
          <ul className="space-y-2">
            <li className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[14px]">
              • Arrosez tous les {plant.wateringFrequencyDays} jours
            </li>
            <li className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[14px]">
              • Gardez le sol légèrement humide
            </li>
            <li className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[14px]">
              • Évitez l'excès d'eau
            </li>
          </ul>
        </div>

        {/* Watering History */}
        {plant.wateringHistory && plant.wateringHistory.length > 0 && (
          <div className="bg-white rounded-[20px] p-6 mb-6">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-4">
              📅 Historique d'entretien
            </p>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {[...plant.wateringHistory].reverse().map((entry, index) => {
                const entryDate = new Date(entry.date);
                const statusConfig = {
                  perfect: { icon: '🏆', color: '#f19408', label: 'Parfait' },
                  early: { icon: '⏰', color: '#84cc16', label: 'En avance' },
                  late: { icon: '⚠️', color: '#dc2626', label: 'En retard' }
                };
                const config = statusConfig[entry.status];
                
                return (
                  <div 
                    key={`${entry.date}-${index}`}
                    className="flex items-center justify-between p-3 bg-[#f9f9f9] rounded-[12px]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[20px]">{config.icon}</span>
                      <div>
                        <p className="font-['Poppins:Medium',sans-serif] text-[#003300] text-[14px]">
                          {entryDate.toLocaleDateString('fr-FR', { 
                            day: 'numeric', 
                            month: 'short',
                            year: 'numeric'
                          })}
                        </p>
                        <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[12px]">
                          {entryDate.toLocaleTimeString('fr-FR', { 
                            hour: '2-digit', 
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p 
                        className="font-['Poppins:Bold',sans-serif] text-[16px]"
                        style={{ color: config.color }}
                      >
                        +{entry.pointsEarned} pts
                      </p>
                      <p 
                        className="font-['Poppins:Light',sans-serif] text-[11px]"
                        style={{ color: config.color }}
                      >
                        {config.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            className="bg-white border-2 border-[#1f4e20] text-[#1f4e20] font-['Poppins:Bold',sans-serif] w-full py-4 rounded-[50px] text-[16px] flex items-center justify-center gap-2 hover:bg-[#f9f9f9] transition-colors"
            onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(plant.name + ' ' + plant.scientificName + ' care guide')}`, '_blank')}
          >
            📖 En savoir plus sur cette plante
          </button>
          
          <button
            className="bg-[#dc2626] text-white font-['Poppins:Bold',sans-serif] w-full py-4 rounded-[50px] text-[16px] flex items-center justify-center gap-2 hover:bg-[#b91c1c] transition-colors"
            onClick={() => setShowDeleteConfirm(true)}
          >
            <Trash2 className="size-5" />
            Supprimer cette plante
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] p-6 max-w-sm w-full">
            <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[20px] mb-3">
              Retirer cette plante?
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px] mb-6">
              Êtes-vous sûr de vouloir retirer {plant.name} de votre jardin?
            </p>
            <div className="flex gap-3">
              <button
                className="flex-1 bg-[#e5e5e5] text-[#003300] font-['Poppins:SemiBold',sans-serif] py-3 rounded-[50px] text-[16px]"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Annuler
              </button>
              <button
                className="flex-1 bg-[#dc2626] text-white font-['Poppins:SemiBold',sans-serif] py-3 rounded-[50px] text-[16px]"
                onClick={handleDelete}
              >
                Retirer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overwatering Warning Modal */}
      {showOverwateringWarning && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] p-6 max-w-sm w-full">
            <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[20px] mb-3">
              Attention!
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px] mb-6">
              Arroser cette plante maintenant pourrait être nuisible. Votre plante a besoin de temps pour sécher.
            </p>
            <div className="flex gap-3">
              <button
                className="flex-1 bg-[#e5e5e5] text-[#003300] font-['Poppins:SemiBold',sans-serif] py-3 rounded-[50px] text-[16px]"
                onClick={() => setShowOverwateringWarning(false)}
              >
                Annuler
              </button>
              <button
                className="flex-1 bg-[#dc2626] text-white font-['Poppins:SemiBold',sans-serif] py-3 rounded-[50px] text-[16px]"
                onClick={performWatering}
              >
                Arroser quand même
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}