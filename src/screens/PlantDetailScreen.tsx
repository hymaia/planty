import { useState } from "react";
import { ArrowLeft, Droplet, TrendingUp, Award, Trash2, MessageCircle, Send, X, Loader2, ThumbsUp, ThumbsDown } from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { Plant } from "../types/plant";
import { getWateringStatus, waterPlant, calculateDaysUntilWatering } from "../utils/plantUtils";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import { toast } from "sonner@2.0.3";

interface PlantDetailScreenProps {
  plantId: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  feedback?: "helpful" | "not_helpful" | null;
  feedbackId?: string;
}

export default function PlantDetailScreen({
  plantId,
  onBack
}: PlantDetailScreenProps) {
  const { 
    plants, 
    setPlants, 
    setCurrentScreen, 
    userStats, 
    setUserStats, 
    unlockedAchievements,
    setUnlockedAchievements,
    setShowAchievementAnimation,
    setCurrentAchievement 
  } = useApp();
  const plant = plants.find(p => p.id === plantId);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showOverwateringWarning, setShowOverwateringWarning] = useState(false);
  
  // Chat states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `👋 Bonjour! Je suis votre assistant pour ${plant?.name}. Posez-moi vos questions sur l'entretien de votre plante! 🌿`,
      feedback: null
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const { accessToken, userId } = useApp();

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
    const points = waterPlant(
      plant, 
      plants, 
      setPlants, 
      userStats, 
      setUserStats, 
      unlockedAchievements,
      (achievement) => {
        // Trigger achievement animation
        console.log('🎉 Achievement unlocked!', achievement.name);
        setCurrentAchievement(achievement);
        setShowAchievementAnimation(true);
        
        // Add to unlocked list
        setUnlockedAchievements([...unlockedAchievements, achievement.id]);
        localStorage.setItem('unlockedAchievements', JSON.stringify([...unlockedAchievements, achievement.id]));
      }
    );
    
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

  const submitFeedback = async (messageIndex: number, isHelpful: boolean) => {
    try {
      const message = chatMessages[messageIndex];
      const feedbackValue = isHelpful ? "helpful" : "not_helpful";
      
      // Generate unique feedback ID
      const feedbackId = `${userId}_${plantId}_${Date.now()}_${messageIndex}`;
      
      // Save feedback to backend
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/save-feedback`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            feedbackId,
            plantId,
            plantName: plant.name,
            message: message.content,
            feedback: feedbackValue,
            timestamp: new Date().toISOString()
          }),
        }
      );
      
      if (response.ok) {
        // Update message with feedback
        setChatMessages(prev => prev.map((msg, idx) => 
          idx === messageIndex ? { ...msg, feedback: feedbackValue, feedbackId } : msg
        ));
        
        toast.success("Merci!", {
          description: "Votre retour nous aide à améliorer l'assistant",
        });
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast.error("Erreur", {
        description: "Impossible d'enregistrer votre retour",
      });
    }
  };

  const sendMessage = async () => {
    if (!userInput.trim()) return;
    
    const currentMessage = userInput;
    setIsSendingMessage(true);
    setChatMessages(prev => [...prev, { role: "user", content: currentMessage }]);
    setUserInput("");
    
    try {
      // Build conversation history for API
      const conversationHistory = chatMessages
        .filter(msg => msg.role !== "assistant" || !msg.content.includes("Bonjour!")) // Skip welcome message
        .map(msg => ({ role: msg.role, content: msg.content }));

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/chat-plant`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            plantName: plant.name,
            scientificName: plant.scientificName,
            userMessage: currentMessage,
            conversationHistory: conversationHistory
          }),
        }
      );
      
      if (!response.ok) {
        throw new Error('Failed to get response');
      }
      
      const data = await response.json();
      setChatMessages(prev => [...prev, { role: "assistant", content: data.message, feedback: null }]);
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Erreur", {
        description: "Impossible d'obtenir une réponse. Réessayez.",
      });
      setChatMessages(prev => [...prev, { 
        role: "assistant", 
        content: "😔 Désolé, je rencontre un problème technique. Pouvez-vous réessayer?" 
      }]);
    } finally {
      setIsSendingMessage(false);
    }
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
        <div className="bg-white rounded-[20px] p-6 mb-6 border-2 border-[#1f4e20]">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-6">
            💧 Prochain arrosage
          </p>
          
          {/* Circular Progress Gauge */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative size-32">
              {/* Background circle */}
              <svg className="transform -rotate-90 size-full">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                  fill="none"
                />
                {/* Progress circle */}
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke={status.color}
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - Math.min(status.progress, 100) / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-['Poppins:Bold',sans-serif] text-[32px] leading-none" style={{ color: status.color }}>
                  {daysUntil}
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#707b81] mt-1">
                  {daysUntil <= 1 ? 'jour' : 'jours'}
                </p>
              </div>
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
          <div className="flex items-center justify-between mb-3">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px]">
              💡 Informations sur la plante
            </p>
            {(plant.description || plant.lightRequirements || plant.humidityLevel) && (
              <div className="bg-white/60 px-2 py-1 rounded-[8px]">
                <p className="font-['Poppins:Light',sans-serif] text-[#1f4e20] text-[9px]">
                  Données OpenAI
                </p>
              </div>
            )}
          </div>
          
          {/* Description */}
          {plant.description ? (
            <div className="mb-4 bg-white/40 rounded-[12px] p-3">
              <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[14px] leading-relaxed">
                {plant.description}
              </p>
            </div>
          ) : (
            <div className="mb-4 bg-white/50 rounded-[12px] p-3">
              <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[12px] italic">
                Description non disponible
              </p>
            </div>
          )}

          {/* Light Requirements */}
          {plant.lightRequirements && (
            <div className="mb-3 bg-white/30 rounded-[10px] p-3 flex items-start gap-2">
              <span className="text-[20px]">☀️</span>
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[13px] mb-1">
                  Lumière
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px]">
                  {plant.lightRequirements}
                </p>
              </div>
            </div>
          )}

          {/* Humidity Level */}
          {plant.humidityLevel && (
            <div className="mb-3 bg-white/30 rounded-[10px] p-3 flex items-start gap-2">
              <span className="text-[20px]">💧</span>
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[13px] mb-1">
                  Humidité
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px]">
                  {plant.humidityLevel}
                </p>
              </div>
            </div>
          )}

          {/* Temperature Range */}
          {plant.temperatureRange && (
            <div className="mb-3 bg-white/30 rounded-[10px] p-3 flex items-start gap-2">
              <span className="text-[20px]">🌡️</span>
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[13px] mb-1">
                  Température
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px]">
                  {plant.temperatureRange}
                </p>
              </div>
            </div>
          )}

          {/* Soil Type */}
          {plant.soilType && (
            <div className="mb-3 bg-white/30 rounded-[10px] p-3 flex items-start gap-2">
              <span className="text-[20px]">🪴</span>
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[13px] mb-1">
                  Type de sol
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px]">
                  {plant.soilType}
                </p>
              </div>
            </div>
          )}

          {/* Fertilizing */}
          {plant.fertilizing && (
            <div className="mb-3 bg-white/30 rounded-[10px] p-3 flex items-start gap-2">
              <span className="text-[20px]">🌿</span>
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[13px] mb-1">
                  Fertilisation
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px]">
                  {plant.fertilizing}
                </p>
              </div>
            </div>
          )}

          {/* Pruning */}
          {plant.pruning && (
            <div className="mb-3 bg-white/30 rounded-[10px] p-3 flex items-start gap-2">
              <span className="text-[20px]">✂️</span>
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[13px] mb-1">
                  Taille
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px]">
                  {plant.pruning}
                </p>
              </div>
            </div>
          )}

          {/* Propagation */}
          {plant.propagation && (
            <div className="bg-white/30 rounded-[10px] p-3 flex items-start gap-2">
              <span className="text-[20px]">🌱</span>
              <div className="flex-1">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[13px] mb-1">
                  Propagation
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px]">
                  {plant.propagation}
                </p>
              </div>
            </div>
          )}

          {/* If no detailed info available */}
          {!plant.description && !plant.lightRequirements && !plant.humidityLevel && !plant.temperatureRange && (
            <div className="bg-white/50 rounded-[12px] p-3">
              <p className="font-['Poppins:Light',sans-serif] text-[#707b81] text-[12px] italic">
                Informations détaillées non disponibles pour cette plante.
              </p>
            </div>
          )}
        </div>

        {/* Care Tips */}
        {plant.careTips && plant.careTips.length > 0 && (
          <div className="bg-white rounded-[20px] p-6 mb-6">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-3">
              ✨ Conseils d'entretien
            </p>
            <ul className="space-y-2">
              {plant.careTips.map((tip, index) => (
                <li key={index} className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[14px] flex items-start gap-2">
                  <span className="text-[#1f4e20] shrink-0">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Common Problems */}
        {plant.commonProblems && plant.commonProblems.length > 0 && (
          <div className="bg-[#fff8e5] rounded-[20px] p-6 mb-6">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[16px] mb-3">
              ⚠️ Problèmes courants & Solutions
            </p>
            <ul className="space-y-3">
              {plant.commonProblems.map((problem, index) => (
                <li key={index} className="font-['Poppins:Regular',sans-serif] text-[#1f4e20] text-[13px] bg-white/50 rounded-[12px] p-3">
                  {problem}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Toxicity Warning */}
        {plant.toxicity && (
          <div className="bg-[#fee2e2] rounded-[20px] p-6 mb-6">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#dc2626] text-[16px] mb-2 flex items-center gap-2">
              ☠️ Toxicité
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[#7f1d1d] text-[14px]">
              {plant.toxicity}
            </p>
          </div>
        )}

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

      {/* Chat Window */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 w-[380px] max-w-[calc(100vw-3rem)] bg-white rounded-[24px] shadow-2xl z-50 flex flex-col max-h-[600px] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1f4e20] to-[#2d6b2f] p-4 flex items-center justify-between rounded-t-[24px]">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-full size-10 flex items-center justify-center">
                <span className="text-[20px]">🌿</span>
              </div>
              <div>
                <p className="font-['Poppins:Bold',sans-serif] text-white text-[14px]">
                  Assistant Plante
                </p>
                <p className="font-['Poppins:Light',sans-serif] text-white/80 text-[11px]">
                  Expert en {plant.name}
                </p>
              </div>
            </div>
            <button
              className="text-white/80 hover:text-white transition-colors"
              onClick={() => setIsChatOpen(false)}
            >
              <X className="size-5" />
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f9fafb]">
            {chatMessages.map((msg, index) => (
              <div key={index}>
                <div
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="bg-white rounded-full size-8 flex items-center justify-center shrink-0 mr-2 shadow-sm">
                      <span className="text-[16px]">🌱</span>
                    </div>
                  )}
                  <div
                    className={`rounded-[16px] px-4 py-3 max-w-[75%] ${
                      msg.role === "user"
                        ? "bg-[#1f4e20] text-white"
                        : "bg-white text-[#003300] shadow-sm"
                    }`}
                  >
                    <p className={`font-['Poppins:Regular',sans-serif] text-[13px] leading-relaxed ${
                      msg.role === "user" ? "text-white" : "text-[#003300]"
                    }`}>
                      {msg.content}
                    </p>
                  </div>
                </div>
                
                {/* Feedback buttons for assistant messages (except welcome message) */}
                {msg.role === "assistant" && index > 0 && (
                  <div className="flex justify-start ml-10 mt-2">
                    {msg.feedback === null ? (
                      <div className="flex items-center gap-2">
                        <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#707b81]">
                          Utile?
                        </p>
                        <button
                          onClick={() => submitFeedback(index, true)}
                          className="p-1.5 rounded-full hover:bg-green-100 transition-colors group"
                          title="Utile"
                        >
                          <ThumbsUp className="size-3.5 text-[#707b81] group-hover:text-green-600" />
                        </button>
                        <button
                          onClick={() => submitFeedback(index, false)}
                          className="p-1.5 rounded-full hover:bg-red-100 transition-colors group"
                          title="Pas utile"
                        >
                          <ThumbsDown className="size-3.5 text-[#707b81] group-hover:text-red-600" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        {msg.feedback === "helpful" ? (
                          <>
                            <ThumbsUp className="size-3.5 text-green-600 fill-green-600" />
                            <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-green-600">
                              Merci pour votre retour!
                            </p>
                          </>
                        ) : (
                          <>
                            <ThumbsDown className="size-3.5 text-red-600 fill-red-600" />
                            <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-red-600">
                              Merci, nous allons améliorer ça
                            </p>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {isSendingMessage && (
              <div className="flex justify-start">
                <div className="bg-white rounded-full size-8 flex items-center justify-center shrink-0 mr-2 shadow-sm">
                  <span className="text-[16px]">🌱</span>
                </div>
                <div className="bg-white rounded-[16px] px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <div className="size-2 bg-[#1f4e20] rounded-full animate-bounce" style={{animationDelay: '0ms'}} />
                    <div className="size-2 bg-[#1f4e20] rounded-full animate-bounce" style={{animationDelay: '150ms'}} />
                    <div className="size-2 bg-[#1f4e20] rounded-full animate-bounce" style={{animationDelay: '300ms'}} />
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2">
              <input
                type="text"
                className="flex-1 bg-[#f3f4f6] rounded-[20px] px-4 py-3 font-['Poppins:Regular',sans-serif] text-[13px] text-[#003300] outline-none focus:ring-2 focus:ring-[#1f4e20]/20 transition-all"
                placeholder="Posez votre question..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !isSendingMessage && sendMessage()}
                disabled={isSendingMessage}
              />
              <button
                className="bg-[#1f4e20] text-white rounded-full size-10 flex items-center justify-center hover:bg-[#003300] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={sendMessage}
                disabled={isSendingMessage || !userInput.trim()}
              >
                {isSendingMessage ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Button */}
      <button
        className={`fixed bottom-6 right-6 bg-gradient-to-r from-[#1f4e20] to-[#2d6b2f] text-white rounded-full shadow-lg hover:shadow-xl transition-all z-40 ${
          isChatOpen ? 'scale-0' : 'scale-100'
        }`}
        onClick={() => setIsChatOpen(true)}
      >
        <div className="flex items-center gap-2 px-5 py-3">
          <div className="relative">
            <MessageCircle className="size-5" />
            <div className="absolute -top-1 -right-1 bg-[#ffd966] size-3 rounded-full border-2 border-white" />
          </div>
          <span className="font-['Poppins:SemiBold',sans-serif] text-[14px]">
            PlantyDoc
          </span>
        </div>
      </button>
    </div>
  );
}