
export interface LeafScan {
  id: string;
  timestamp: number;
  imageUrl: string;
  diseaseName: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  diagnosis: string;
  treatment: string[];
  location?: {
    lat: number;
    lng: number;
    address?: string;
  };
}

export interface NearbyPlace {
  title: string;
  uri: string;
  distance?: string;
  rating?: number;
}

export interface AgriDoctorResponse {
  disease: string;
  confidence: number;
  explanation: string;
  treatmentSteps: string[];
  preventiveMeasures: string[];
  emergencyHelpline: string;
}
