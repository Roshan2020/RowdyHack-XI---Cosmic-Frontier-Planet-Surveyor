
import React, { useState } from 'react';
import { PlanetIcon } from './icons/PlanetIcon';
import { DnaIcon } from './icons/DnaIcon';

interface LoadingState {
  generatingPlanet: boolean;
  analyzing: boolean;
}

interface ControlPanelProps {
  onGenerate: () => void;
  onAnalyze: (organisms: string[]) => void;
  isLoading: LoadingState;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ onGenerate, onAnalyze, isLoading }) => {
  const [organisms, setOrganisms] = useState<string[]>(['Human', 'Tardigrade', 'Silicon-based Bacterium']);
  const [newOrganism, setNewOrganism] = useState<string>('');

  const handleAddOrganism = (e: React.FormEvent) => {
    e.preventDefault();
    if (newOrganism.trim() && !organisms.includes(newOrganism.trim())) {
      setOrganisms([...organisms, newOrganism.trim()]);
      setNewOrganism('');
    }
  };

  const handleRemoveOrganism = (orgToRemove: string) => {
    setOrganisms(organisms.filter(org => org !== orgToRemove));
  };

  const isBusy = isLoading.generatingPlanet || isLoading.analyzing;

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-orange-400/30 rounded-lg p-6 space-y-8 h-full sticky top-4">
      <div className="space-y-4">
        <h2 className="text-2xl text-orange-400 flex items-center gap-3">
          <PlanetIcon className="w-6 h-6" />
          Planet Generation
        </h2>
        <p className="text-gray-400 text-sm">Forge a new world on the cosmic frontier. The AI will generate a unique planet with a space-western flavor.</p>
        <button
          onClick={onGenerate}
          disabled={isBusy}
          className="w-full bg-orange-600 text-gray-900 font-bold py-3 px-4 rounded-md hover:bg-orange-500 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed transform hover:scale-105"
        >
          {isLoading.generatingPlanet ? 'Forging World...' : 'Generate New Frontier'}
        </button>
      </div>

      <div className="border-t border-orange-400/20 my-6"></div>

      <div className="space-y-4">
        <h2 className="text-2xl text-orange-400 flex items-center gap-3">
          <DnaIcon className="w-6 h-6" />
          Survivability Analysis
        </h2>
        <p className="text-gray-400 text-sm">Select lifeforms to analyze against the planet's harsh conditions.</p>

        <div className="space-y-3">
          {organisms.map(org => (
            <div key={org} className="flex justify-between items-center bg-gray-800/60 p-2 rounded">
              <span className="text-gray-300">{org}</span>
              <button
                onClick={() => handleRemoveOrganism(org)}
                disabled={isBusy}
                className="text-red-500 hover:text-red-400 text-xs px-2 disabled:text-gray-500"
              >
                REMOVE
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddOrganism} className="flex gap-2">
          <input
            type="text"
            value={newOrganism}
            onChange={(e) => setNewOrganism(e.target.value)}
            placeholder="Add new lifeform..."
            disabled={isBusy}
            className="flex-grow bg-gray-900 border border-gray-700 text-white p-2 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isBusy || !newOrganism.trim()}
            className="bg-cyan-600 text-white font-bold p-2 rounded-md hover:bg-cyan-500 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            ADD
          </button>
        </form>

        <button
          onClick={() => onAnalyze(organisms)}
          disabled={isBusy || organisms.length === 0}
          className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-md hover:bg-cyan-500 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed mt-4"
        >
          {isLoading.analyzing ? 'Analyzing...' : 'Analyze Lifeforms'}
        </button>
      </div>
    </div>
  );
};
