
import React, { useState, useEffect } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { PlanetDisplay } from './components/PlanetDisplay';
import { SurvivabilityChart } from './components/SurvivabilityChart';
import { Loader } from './components/Loader';
import { generatePlanetDetails, generatePlanetImage, analyzeSurvivability } from './services/geminiService';
import type { Planet, SurvivabilityReport } from './types';

const WelcomeScreen: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center bg-gray-900/50 backdrop-blur-sm border border-orange-400/30 rounded-lg p-8">
        <img src="https://picsum.photos/seed/spacecowboy/300/200" alt="Space Cowboy" className="rounded-full w-40 h-40 object-cover mb-6 border-4 border-orange-500"/>
        <h1 className="text-5xl text-orange-400 mb-4">Cosmic Frontier Surveyor</h1>
        <p className="text-gray-300 max-w-xl">
            Welcome, Space Ranger. Your mission is to chart the unknown. Use the panel to your left to generate a new world from the cosmic ether. Once discovered, analyze it for potential life. The frontier awaits.
        </p>
    </div>
);


const App: React.FC = () => {
  const [planet, setPlanet] = useState<Planet | null>(null);
  const [planetImage, setPlanetImage] = useState<string | null>(null);
  const [reports, setReports] = useState<SurvivabilityReport[]>([]);
  const [loadingState, setLoadingState] = useState({
    generatingPlanet: false,
    generatingImage: false,
    analyzing: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    setHasApiKey(!!process.env.API_KEY);
  }, []);

  const handleGenerate = async () => {
    setLoadingState({ generatingPlanet: true, generatingImage: true, analyzing: false });
    setError(null);
    setPlanet(null);
    setPlanetImage(null);
    setReports([]);

    try {
      const planetDetails = await generatePlanetDetails();
      setPlanet(planetDetails);
      setLoadingState(prev => ({ ...prev, generatingPlanet: false }));
      
      const imageUrl = await generatePlanetImage(planetDetails);
      setPlanetImage(imageUrl);

    } catch (err) {
      console.error(err);
      setError('Failed to generate planet. The cosmic winds are unforgiving. Please try again.');
    } finally {
      setLoadingState({ generatingPlanet: false, generatingImage: false, analyzing: false });
    }
  };

  const handleAnalyze = async (organisms: string[]) => {
    if (!planet) {
      setError('A planet must be generated first before analysis can begin.');
      return;
    }

    setLoadingState(prev => ({ ...prev, analyzing: true }));
    setError(null);
    setReports([]);
    
    try {
      const analysisReports = await analyzeSurvivability(planet, organisms);
      setReports(analysisReports);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze survivability. Interference from a nearby nebula, perhaps?');
    } finally {
      setLoadingState(prev => ({ ...prev, analyzing: false }));
    }
  };
  
  if (!hasApiKey) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white p-4">
        <div className="bg-red-900/50 border border-red-500 rounded-lg p-8 text-center">
          <h1 className="text-3xl font-rye text-red-300 mb-4">API Key Missing</h1>
          <p>This application requires a Gemini API key. Please set the `process.env.API_KEY` environment variable to continue.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f18] text-gray-200 p-4 lg:p-8">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <aside className="lg:col-span-1">
          <ControlPanel 
            onGenerate={handleGenerate}
            onAnalyze={handleAnalyze}
            isLoading={loadingState}
          />
        </aside>

        <main className="lg:col-span-2 space-y-8">
          {error && (
            <div className="bg-red-900/50 border border-red-500 rounded-lg p-4 text-red-200">
              <p className="font-bold">Error:</p>
              <p>{error}</p>
            </div>
          )}
          
          {!planet && !loadingState.generatingPlanet && <WelcomeScreen />}
          
          {loadingState.generatingPlanet && <Loader text="Generating Planet..." />}

          {planet && (
            <PlanetDisplay 
              planet={planet}
              image={planetImage}
              isLoadingImage={loadingState.generatingImage}
            />
          )}

          {loadingState.analyzing && (
              <div className="flex justify-center p-8">
                  <Loader text="Analyzing Lifeforms..." />
              </div>
          )}

          {reports.length > 0 && <SurvivabilityChart reports={reports} />}
        </main>
      </div>
    </div>
  );
};

export default App;
