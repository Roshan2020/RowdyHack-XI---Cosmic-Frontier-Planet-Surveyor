
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { SurvivabilityReport } from '../types';

interface SurvivabilityChartProps {
  reports: SurvivabilityReport[];
}

const chartColors = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6'];

export const SurvivabilityChart: React.FC<SurvivabilityChartProps> = ({ reports }) => {
  if (!reports.length) return null;

  const data = [
    { factor: 'Temp', fullName: 'Temperature' },
    { factor: 'Atmo', fullName: 'Atmosphere' },
    { factor: 'Grav', fullName: 'Gravity' },
    { factor: 'Water', fullName: 'Water' },
    { factor: 'Rad', fullName: 'Radiation' },
  ].map(item => {
    let entry: { [key: string]: string | number } = { factor: item.factor, fullName: item.fullName };
    reports.forEach(report => {
      entry[report.organismName] = report.factors[item.fullName.toLowerCase() as keyof typeof report.factors];
    });
    return entry;
  });

  return (
    <div className="mt-8 bg-gray-900/50 backdrop-blur-sm border border-orange-400/30 rounded-lg p-6">
        <h2 className="text-3xl text-orange-400 mb-4 font-rye">Survivability Radar</h2>
        <div className="w-full h-96">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="#4b5563" />
                    <PolarAngleAxis dataKey="fullName" tick={{ fill: '#d1d5db', fontSize: 14 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af' }} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1f2937',
                            borderColor: '#4b5563',
                            color: '#e5e7eb'
                        }}
                    />
                    <Legend wrapperStyle={{ color: '#e5e7eb' }} />
                    {reports.map((report, index) => (
                        <Radar 
                            key={report.organismName}
                            name={report.organismName} 
                            dataKey={report.organismName} 
                            stroke={chartColors[index % chartColors.length]} 
                            fill={chartColors[index % chartColors.length]} 
                            fillOpacity={0.6} 
                        />
                    ))}
                </RadarChart>
            </ResponsiveContainer>
        </div>
        <div className="mt-6 space-y-4">
            {reports.map((report) => (
                <div key={report.organismName} className="border-t border-orange-400/20 pt-4">
                    <h3 className="text-xl text-cyan-400 font-bold">{report.organismName} - Overall Score: {report.overallScore}/100</h3>
                    <p className="text-gray-300">{report.reasoning}</p>
                </div>
            ))}
        </div>
    </div>
  );
};
