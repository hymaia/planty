import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Camera, Upload } from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { PLANT_DATABASE, Plant } from "../types/plant";
import svgPaths from "../imports/svg-5nhkhqzqrr";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import { getPlantDetailedInfo } from "../utils/openaiPlantInfo";
import { toast } from "sonner@2.0.3";

export default function CameraScreen() {
  const { setCurrentScreen, plants, setPlants, userStats, setUserStats } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [detectedPlants, setDetectedPlants] = useState<any[]>([]);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string>("");
  const [showCameraChoice, setShowCameraChoice] = useState(true);
  const [capturedImage, setCapturedImage] = useState<string>("");
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setShowCameraChoice(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, // Use back camera on mobile
        audio: false,
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsCameraActive(true);
        setCameraError("");
      }
    } catch (error) {
      setCameraError("Impossible d'accéder à la caméra. Veuillez autoriser l'accès.");
      setIsCameraActive(false);
    }
  };

  const useSimulationMode = () => {
    setShowCameraChoice(false);
    setIsCameraActive(false);
    setCameraError("");
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setIsScanning(true);
    
    try {
      // Capture image from video
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(video, 0, 0);
      
      // Convert to base64
      const imageBase64 = canvas.toDataURL('image/jpeg', 0.8);
      setCapturedImage(imageBase64);
      
      // Call OpenAI API
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/identify-plant`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ imageBase64 }),
        }
      );
      
      if (!response.ok) {
        const error = await response.json();
        console.error('API Error:', error);
        toast.error('Erreur lors de l\'identification', {
          description: error.error || 'Veuillez réessayer',
        });
        setIsScanning(false);
        return;
      }
      
      const plantData = await response.json();
      
      // Check if we have plants array
      if (!plantData.plants || plantData.plants.length === 0) {
        toast.warning('Aucune plante détectée', {
          description: 'Essayez avec une autre photo',
        });
        setDetectedPlants([]);
        setIsScanning(false);
        return;
      }
      
      // Check confidence level of first result
      if (plantData.plants[0].confidence < 0.5) {
        toast.warning('Identification incertaine', {
          description: 'L\'image n\'est pas claire ou ce n\'est pas une plante',
        });
        setDetectedPlants([]);
      } else {
        setDetectedPlants(plantData.plants);
        
        if (plantData.plants.length > 1) {
          toast.info('Plusieurs options détectées', {
            description: 'Choisissez la plante qui correspond le mieux',
          });
        } else {
          toast.success('Plante identifiée!', {
            description: plantData.plants[0].name,
          });
        }
      }
    } catch (error) {
      console.error('Error analyzing plant:', error);
      toast.error('Erreur lors de l\'analyse', {
        description: 'Veuillez réessayer',
      });
    } finally {
      setIsScanning(false);
    }
  };

  const simulateScan = () => {
    setIsScanning(true);
    
    // Simulate camera detection with random plants
    setTimeout(() => {
      const randomPlants = PLANT_DATABASE
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
      setDetectedPlants(randomPlants);
      setIsScanning(false);
    }, 2000);
  };

  const addDetectedPlant = async (plantData: any) => {
    try {
      setIsLoadingDetails(true);

      // If plant doesn't have detailed info (simulation mode), fetch it
      let enrichedPlantData = plantData;
      
      // Check if plant is missing detailed information
      const needsEnrichment = 
        !plantData.description || 
        plantData.description === "Non disponible" ||
        !plantData.lightRequirements;

      if (needsEnrichment) {
        toast.info("Récupération des informations...", {
          description: "Interrogation d'OpenAI pour les détails",
        });

        try {
          const detailedInfo = await getPlantDetailedInfo(
            plantData.name, 
            plantData.scientificName
          );
          
          // Merge the detailed info with existing plant data
          enrichedPlantData = {
            ...plantData,
            ...detailedInfo,
          };

          console.log("✅ Plant info enriched successfully");
        } catch (error) {
          console.error("❌ Error enriching plant data:", error);
          toast.warning("Informations partielles", {
            description: "Ajout avec données de base",
          });
          // Continue with basic data
        }
      }

      console.log("Creating new plant object...");
      const newPlant: Plant = {
        id: `plant-${Date.now()}`,
        name: enrichedPlantData.name,
        scientificName: enrichedPlantData.scientificName,
        image: capturedImage || "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
        wateringFrequencyDays: enrichedPlantData.wateringFrequencyDays,
        lastWatered: new Date(),
        addedDate: new Date(),
        healthScore: 100,
        level: 1,
        // Add detailed OpenAI information
        description: enrichedPlantData.description !== "Non disponible" ? enrichedPlantData.description : undefined,
        lightRequirements: enrichedPlantData.lightRequirements !== "Non disponible" ? enrichedPlantData.lightRequirements : undefined,
        humidityLevel: enrichedPlantData.humidityLevel !== "Non disponible" ? enrichedPlantData.humidityLevel : undefined,
        temperatureRange: enrichedPlantData.temperatureRange !== "Non disponible" ? enrichedPlantData.temperatureRange : undefined,
        soilType: enrichedPlantData.soilType !== "Non disponible" ? enrichedPlantData.soilType : undefined,
        careTips: enrichedPlantData.careTips?.filter((tip: string) => tip !== "Non disponible"),
        commonProblems: enrichedPlantData.commonProblems?.filter((problem: string) => problem !== "Non disponible"),
        toxicity: enrichedPlantData.toxicity !== "Non disponible" ? enrichedPlantData.toxicity : undefined,
        fertilizing: enrichedPlantData.fertilizing !== "Non disponible" ? enrichedPlantData.fertilizing : undefined,
        pruning: enrichedPlantData.pruning !== "Non disponible" ? enrichedPlantData.pruning : undefined,
        propagation: enrichedPlantData.propagation !== "Non disponible" ? enrichedPlantData.propagation : undefined,
      };

      console.log("✅ Plant object created, updating state...");
      const updatedPlants = [...plants, newPlant];
      setPlants(updatedPlants);
      
      const updatedStats = {
        ...userStats,
        plantsOwned: updatedPlants.length,
        totalPoints: userStats.totalPoints + 15, // Bonus for scanning
      };
      setUserStats(updatedStats);
      
      console.log("✅ State updated, saving to localStorage...");
      try {
        localStorage.setItem('plants', JSON.stringify(updatedPlants));
        localStorage.setItem('userStats', JSON.stringify(updatedStats));
        console.log("✅ Saved to localStorage successfully");
      } catch (storageError) {
        console.error("❌ localStorage error:", storageError);
        // Continue anyway - data is in state
      }
      
      console.log("✅ Plant added successfully, navigating to garden");
      toast.success("Plante ajoutée!", {
        description: `${enrichedPlantData.name} est dans votre jardin 🌿`,
      });
      
      setCurrentScreen('garden');
    } catch (error) {
      console.error("❌ Critical error adding plant:", error);
      toast.error("Erreur lors de l'ajout", {
        description: error instanceof Error ? error.message : "Impossible d'ajouter la plante",
      });
    } finally {
      setIsLoadingDetails(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    // Close the choice screen
    setShowCameraChoice(false);
    setIsScanning(true);
    
    const reader = new FileReader();
    reader.onloadend = async () => {
      const imageBase64 = reader.result as string;
      setCapturedImage(imageBase64);
      
      try {
        // Call OpenAI API
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/identify-plant`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
            body: JSON.stringify({ imageBase64 }),
          }
        );
        
        if (!response.ok) {
          const error = await response.json();
          console.error('API Error:', error);
          toast.error('Erreur lors de l\'identification', {
            description: error.error || 'Veuillez réessayer',
          });
          setIsScanning(false);
          return;
        }
        
        const plantData = await response.json();
        
        // Check if we have plants array
        if (!plantData.plants || plantData.plants.length === 0) {
          toast.warning('Aucune plante détectée', {
            description: 'Essayez avec une autre photo',
          });
          setDetectedPlants([]);
          setIsScanning(false);
          return;
        }
        
        // Check confidence level of first result
        if (plantData.plants[0].confidence < 0.5) {
          toast.warning('Identification incertaine', {
            description: 'L\'image n\'est pas claire ou ce n\'est pas une plante',
          });
          setDetectedPlants([]);
        } else {
          setDetectedPlants(plantData.plants);
          
          if (plantData.plants.length > 1) {
            toast.info('Plusieurs options détectées', {
              description: 'Choisissez la plante qui correspond le mieux',
            });
          } else {
            toast.success('Plante identifiée!', {
              description: plantData.plants[0].name,
            });
          }
        }
      } catch (error) {
        console.error('Error analyzing plant:', error);
        toast.error('Erreur lors de l\'analyse', {
          description: 'Veuillez réessayer',
        });
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="relative size-full min-h-screen bg-black">
      {/* Camera Choice Screen */}
      {showCameraChoice && (
        <div className="absolute inset-0 bg-[#003300] flex items-center justify-center p-6 z-20">
          <div className="bg-white rounded-[24px] p-6 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="bg-[#e5f7cf] rounded-full size-16 flex items-center justify-center mx-auto mb-4">
                <Camera className="size-8 text-[#003300]" />
              </div>
              <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[20px] mb-2">
                Scanner une plante
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
                Choisissez comment vous souhaitez ajouter votre plante
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                className="bg-[#003300] text-white font-['Poppins:Bold',sans-serif] w-full py-3 rounded-[50px] text-[16px] flex items-center justify-center gap-2"
                onClick={startCamera}
              >
                <Camera className="size-5" />
                Utiliser la caméra
              </button>
              
              <button
                className="bg-white border-2 border-[#003300] text-[#003300] font-['Poppins:Bold',sans-serif] w-full py-3 rounded-[50px] text-[16px]"
                onClick={useSimulationMode}
              >
                Mode simulation
              </button>
              
              <button
                className="bg-[#003300] text-white font-['Poppins:Bold',sans-serif] w-full py-3 rounded-[50px] text-[16px] flex items-center justify-center gap-2"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="size-5" />
                Télécharger une image
              </button>
              
              <button
                className="bg-transparent text-[#707b81] font-['Poppins:Regular',sans-serif] w-full py-2 text-[14px]"
                onClick={() => setCurrentScreen('add-plant')}
              >
                Rechercher manuellement
              </button>
              
              <button
                className="bg-transparent text-[#707b81] font-['Poppins:Regular',sans-serif] w-full py-2 text-[14px] flex items-center justify-center gap-1"
                onClick={() => setCurrentScreen('garden')}
              >
                <ArrowLeft className="size-4" />
                Retour au jardin
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Camera View */}
      <div className="absolute inset-0">
        {cameraError ? (
          /* Error State */
          <div className="absolute inset-0 bg-[#003300] flex items-center justify-center p-6">
            <div className="bg-white rounded-[24px] p-6 max-w-md w-full">
              <div className="text-center mb-6">
                <div className="bg-[#ffd966] rounded-full size-16 flex items-center justify-center mx-auto mb-4">
                  <Camera className="size-8 text-[#003300]" />
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[20px] mb-2">
                  Accès caméra requis
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
                  Pour scanner vos plantes, veuillez autoriser l'accès à la cam��ra dans les paramètres de votre navigateur.
                </p>
              </div>
              
              <div className="space-y-3">
                <button
                  className="bg-[#003300] text-white font-['Poppins:Bold',sans-serif] w-full py-3 rounded-[50px] text-[16px]"
                  onClick={startCamera}
                >
                  Réessayer
                </button>
                
                <button
                  className="bg-white border-2 border-[#003300] text-[#003300] font-['Poppins:Bold',sans-serif] w-full py-3 rounded-[50px] text-[16px]"
                  onClick={() => setCurrentScreen('add-plant')}
                >
                  Rechercher manuellement
                </button>
                
                <button
                  className="bg-transparent text-[#707b81] font-['Poppins:Regular',sans-serif] w-full py-2 text-[14px]"
                  onClick={() => setCurrentScreen('garden')}
                >
                  Retour au jardin
                </button>
              </div>
            </div>
          </div>
        ) : capturedImage ? (
          /* Show captured image when scanning or showing results */
          <img 
            src={capturedImage}
            alt="Captured plant"
            className="size-full object-cover"
          />
        ) : (
          <video 
            ref={videoRef}
            className="size-full object-cover" 
            autoPlay
            playsInline
            muted
          />
        )}
        
        {/* Scan overlay with animation */}
        {isScanning && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="relative w-[240px] h-[286px]">
              {/* Scanning frame */}
              <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 239 286">
                <path 
                  d={svgPaths.p3dc88b00} 
                  stroke="white" 
                  strokeWidth="4" 
                />
              </svg>
              
              {/* Animated scanning line */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent animate-scan-line" />
              </div>
            </div>
            
            {/* Scanning text */}
            <div className="absolute bottom-20 left-0 right-0 flex justify-center">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <p className="font-['Poppins:Bold',sans-serif] text-white text-[16px] flex items-center gap-2">
                  <span className="animate-spin">🔍</span>
                  Analyse en cours...
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Header */}
      {!cameraError && (
        <div className="absolute top-0 left-0 right-0 content-stretch flex gap-[16px] items-center px-[25px] py-[32px] z-10">
          <button
            className="bg-white box-border content-stretch flex flex-col gap-[14px] items-center justify-center p-[15px] relative rounded-[40px] shrink-0 size-[44px]"
            onClick={() => setCurrentScreen('garden')}
          >
            <ArrowLeft className="size-5 text-[#003300]" />
          </button>
          
          <div className="backdrop-blur-[15px] backdrop-filter bg-[#101817] box-border content-stretch flex gap-[10px] items-center opacity-70 px-[16px] py-[12px] relative rounded-[14px] shrink-0">
            <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">
              {isScanning ? "Analyse en cours..." : "Pointer la caméra sur votre plante"}
            </p>
          </div>
        </div>
      )}

      {/* Scan Button */}
      {!isScanning && detectedPlants.length === 0 && !cameraError && (
        <div className="absolute bottom-32 left-0 right-0 flex justify-center">
          <button
            className="bg-white text-[#003300] rounded-full size-20 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
            onClick={isCameraActive ? captureAndAnalyze : simulateScan}
          >
            <Camera className="size-10" />
          </button>
        </div>
      )}

      {/* Hidden canvas for image capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Detection Results */}
      {detectedPlants.length > 0 && (
        <div className="absolute bottom-0 left-0 right-0 px-[21px] pb-[20px]">
          <div className="flex flex-col gap-[13px]">
            {detectedPlants.map((plant, index) => (
              <div
                key={index}
                className="bg-white relative rounded-[14px] shrink-0 w-full"
              >
                <div className="flex flex-row items-center size-full">
                  <div className="box-border content-stretch flex items-center justify-between px-[16px] py-[12px] relative w-full">
                    <div className="content-stretch flex gap-[9px] items-center relative shrink-0">
                      <div className="bg-[#e2e2e2] box-border content-stretch flex flex-col gap-[12px] items-center justify-center px-[8px] py-[10px] relative rounded-[12px] shrink-0 size-[72px]">
                        <div className="size-[56px] bg-[#1f4e20] rounded-lg" />
                      </div>
                      
                      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[179px]">
                        <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                          <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#1f4e20] text-[16px]">
                            {plant.name}
                          </p>
                          <p className="font-['Poppins:ExtraLight_Italic',sans-serif] italic leading-[18px] relative shrink-0 text-[#828a89] text-[12px] text-nowrap whitespace-pre">
                            {plant.scientificName}
                          </p>
                          <div className="bg-[rgba(255,217,102,0.15)] box-border content-stretch flex gap-[10px] items-center justify-center px-[4px] py-0 relative rounded-[12px] shrink-0">
                            <p className="font-['Poppins:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#d8b23f] text-[12px] text-nowrap whitespace-pre">
                              Indice de confiance : {plant.confidence ? Math.floor(plant.confidence * 100) : Math.floor(Math.random() * 30 + 60)}%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      className="bg-[#1f4e20] box-border content-stretch flex gap-[10px] items-start p-[8px] relative rounded-[40px] shrink-0"
                      onClick={() => addDetectedPlant(plant)}
                    >
                      <div className="relative shrink-0 size-[24px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                          <g>
                            <path d={svgPaths.p3438b2a0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </g>
                        </svg>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button
            className="w-full bg-white/20 backdrop-blur-sm text-white font-['Poppins:SemiBold',sans-serif] py-3 rounded-[50px] text-[14px] mt-4"
            onClick={() => {
              setDetectedPlants([]);
              simulateScan();
            }}
          >
            Scanner à nouveau
          </button>
        </div>
      )}
      
      {/* File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Loading Details Overlay */}
      {isLoadingDetails && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30">
          <div className="bg-white rounded-[24px] p-6 max-w-sm mx-6">
            <div className="text-center">
              <div className="bg-[#e5f7cf] rounded-full size-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-[32px] animate-pulse">🌿</span>
              </div>
              <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[18px] mb-2">
                Enrichissement des données...
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
                Récupération des informations détaillées depuis OpenAI
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}