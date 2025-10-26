
export interface Planet {
  name: string;
  description: string;
  galaxy: string;
  starSystem: string;
  moons: number;
  temperature: {
    min: number;
    max: number;
    average: number;
  };
  gravity: number; // in Gs
  atmosphere: {
    composition: { gas: string; percentage: number }[];
    pressure: number; // in atm
  };
  waterPercentage: number;
  radiationLevel: string; // e.g., 'Low', 'Moderate', 'High', 'Extreme'
}

export interface SurvivabilityFactors {
  temperature: number;
  atmosphere: number;
  gravity: number;
  water: number;
  radiation: number;
}

export interface SurvivabilityReport {
  organismName: string;
  overallScore: number; // 0-100
  reasoning: string;
  factors: SurvivabilityFactors;
}
