import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PARAMETER_CONFIGS } from '../constants';
import type { ParameterKey, Reading } from '../types';
import { ParameterCard } from '../components/ParameterCard';
import { getParameterStatus } from '../utils/status';

interface DashboardPageProps {
  latestReading: Reading | null;
  chartData: any[];
  handleCardClick: (key: ParameterKey) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  latestReading,
  chartData,
  handleCardClick,
}) => {
  const [highlightedLine, setHighlightedLine] = useState<string | null>(null);

  const handleLegendMouseEnter = (e: any) => {
    setHighlightedLine(e.dataKey);
  };

  const handleLegendMouseLeave = () => {
    setHighlightedLine(null);
  };
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {(Object.keys(PARAMETER_CONFIGS) as ParameterKey[]).map((key) => {
          const config = PARAMETER_CONFIGS[key];
          const value = latestReading?.[key];
          const status = value !== undefined ? getParameterStatus(key, value) : 'normal';
          return (
            <ParameterCard
              key={key}
              label={config.label}
              value={value}
              unit={config.unit}
              status={status}
              onClick={() => handleCardClick(key)}
            />
          );
        })}
      </div>

      <div className="bg-teal-700 dark:bg-teal-900/70 rounded-3xl shadow-lg p-4 sm:p-6 text-white">
        <h2 className="text-xl font-bold mb-4">Evolución de Parámetros</h2>
        {chartData.length > 0 ? (
          <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
                <XAxis dataKey="time" stroke="#a7f3d0" />
                <YAxis stroke="#a7f3d0" yAxisId="left" />
                <YAxis stroke="#a7f3d0" yAxisId="right" orientation="right" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(20, 83, 76, 0.8)',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '0.75rem',
                    color: '#ffffff'
                  }}
                  itemStyle={{ color: '#d1fae5' }}
                  cursor={{ stroke: '#14b8a6', strokeWidth: 2 }}
                />
                <Legend onMouseEnter={handleLegendMouseEnter} onMouseLeave={handleLegendMouseLeave} />
                 {(Object.keys(PARAMETER_CONFIGS) as ParameterKey[]).map(key => {
                    const config = PARAMETER_CONFIGS[key];
                    const isHighlighted = highlightedLine === key;
                    const isFaded = highlightedLine !== null && !isHighlighted;
                    return (
                       <Line 
                          key={key} 
                          yAxisId={key === 'ph' ? 'right' : 'left'}
                          type="monotone" 
                          dataKey={key} 
                          stroke={config.color} 
                          name={config.label} 
                          strokeWidth={isHighlighted ? 4 : 2} 
                          opacity={isFaded ? 0.3 : 1}
                          dot={false} 
                          activeDot={{ r: 6 }} 
                        />
                    )
                 })}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex items-center justify-center h-96 bg-black bg-opacity-10 rounded-lg">
            <p className="text-gray-300 dark:text-gray-400">No hay datos para mostrar. Inicie la simulación.</p>
          </div>
        )}
      </div>
    </div>
  );
};