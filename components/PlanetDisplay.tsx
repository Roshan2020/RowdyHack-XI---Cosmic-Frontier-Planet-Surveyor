
import React from 'react';
import { Planet } from '../types';

interface PlanetDisplayProps {
  planet: Planet | null;
  image: string | null;
  isLoadingImage: boolean;
}

const StatCard: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
    <div className="bg-gray-800/50 p-4 rounded-lg border border-orange-400/20">
        <p className="text-sm text-orange-300/80">{label}</p>
        <p className="text-xl lg:text-2xl font-bold text-gray-100">
            {value} <span className="text-lg text-gray-400">{unit}</span>
        </p>
    </div>
);

export const PlanetDisplay: React.FC<PlanetDisplayProps> = ({ planet, image, isLoadingImage }) => {
  if (!planet) return null;

  return (
    <div className="space-y-6">
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-900 border border-orange-400/30">
        {isLoadingImage && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-orange-500"></div>
          </div>
        )}
        {image && <img src={image} alt={`View of ${planet.name}`} className="w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6">
          <h1 className="text-4xl md:text-6xl text-white font-rye drop-shadow-lg">{planet.name}</h1>
          <p className="text-lg text-orange-300">{planet.starSystem}, {planet.galaxy}</p>
        </div>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-sm border border-orange-400/30 rounded-lg p-6">
        <p className="text-gray-300 leading-relaxed">{planet.description}</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard label="Avg. Temperature" value={planet.temperature.average} unit="°C" />
        <StatCard label="Gravity" value={planet.gravity} unit="G" />
        <StatCard label="Surface Water" value={planet.waterPercentage} unit="%" />
        <StatCard label="Moons" value={planet.moons} />
        <StatCard label="Atmospheric Pressure" value={planet.atmosphere.pressure} unit="atm" />
        <StatCard label="Radiation" value={planet.radiationLevel} />
      </div>

       <div className="bg-gray-900/50 backdrop-blur-sm border border-orange-400/30 rounded-lg p-6">
         <h3 className="text-xl text-orange-400 font-rye mb-3">Atmosphere</h3>
         <div className="flex flex-wrap gap-4">
            {planet.atmosphere.composition.map(gas => (
                <div key={gas.gas} className="text-center">
                    <p className="font-bold text-gray-200 text-lg">{gas.percentage}%</p>
                    <p className="text-sm text-gray-400">{gas.gas}</p>
                </div>
            ))}
         </div>
       </div>
    </div>
  );
};
