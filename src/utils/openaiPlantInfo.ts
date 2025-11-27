import { projectId, publicAnonKey } from './supabase/info';

export interface PlantDetailedInfo {
  name: string;
  scientificName: string;
  wateringFrequencyDays: number;
  description?: string;
  lightRequirements?: string;
  humidityLevel?: string;
  temperatureRange?: string;
  soilType?: string;
  careTips?: string[];
  commonProblems?: string[];
  toxicity?: string;
  fertilizing?: string;
  pruning?: string;
  propagation?: string;
}

export async function getPlantDetailedInfo(
  plantName: string,
  scientificName?: string
): Promise<PlantDetailedInfo> {
  try {
    const queryName = scientificName 
      ? `${plantName} (${scientificName})` 
      : plantName;

    // Call backend endpoint
    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/get-plant-info`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ plantName: queryName }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      console.error('API Error:', error);
      throw new Error(error.error || 'Failed to fetch plant info');
    }

    const plantInfo = await response.json();
    return plantInfo;
  } catch (error) {
    console.error("Error fetching plant info from backend:", error);
    throw error;
  }
}