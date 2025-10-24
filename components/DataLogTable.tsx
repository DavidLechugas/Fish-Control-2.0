import React from 'react';
import type { Reading } from '../types';

interface DataLogTableProps {
  readings: Reading[];
}

export const DataLogTable: React.FC<DataLogTableProps> = ({ readings }) => {

  const downloadCSV = () => {
    if (readings.length === 0) return;
    
    const headers = "timestamp,ph,temperature,dissolvedOxygen,turbidity,ammonia\n";
    const csvContent = readings
      .map(r => `${r.timestamp.toISOString()},${r.ph},${r.temperature},${r.dissolvedOxygen},${r.turbidity},${r.ammonia}`)
      .join("\n");

    const blob = new Blob([headers + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `piscicultura_log_${new Date().toISOString()}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const reversedReadings = [...readings].reverse();

  return (
    <div className="text-white dark:text-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Registro de Datos</h2>
        <button
          onClick={downloadCSV}
          disabled={readings.length === 0}
          className="px-4 py-2 text-sm font-medium bg-white text-teal-800 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-teal-700 dark:focus:ring-offset-teal-800 focus:ring-white disabled:bg-gray-400 disabled:text-gray-800 disabled:cursor-not-allowed"
        >
          Descargar CSV
        </button>
      </div>
      <div className="overflow-auto max-h-[50vh] rounded-lg">
        <table className="min-w-full">
          <thead className="bg-black bg-opacity-20 dark:bg-black/40 sticky top-0 backdrop-blur-sm">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                Fecha y Hora
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                pH
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                Temp (°C)
              </th>
               <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                O2 (mg/L)
              </th>
               <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                Turbidez (NTU)
              </th>
               <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                Amoníaco (ppm)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 dark:divide-white/20">
            {reversedReadings.map((reading) => (
              <tr key={reading.id} className="hover:bg-black/10 dark:hover:bg-white/10">
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {reading.timestamp.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 dark:text-gray-400">
                  {reading.ph.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 dark:text-gray-400">
                  {reading.temperature.toFixed(1)}
                </td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 dark:text-gray-400">
                  {reading.dissolvedOxygen.toFixed(1)}
                </td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 dark:text-gray-400">
                  {reading.turbidity.toFixed(1)}
                </td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 dark:text-gray-400">
                  {reading.ammonia.toFixed(3)}
                </td>
              </tr>
            ))}
             {readings.length === 0 && (
                <tr>
                    <td colSpan={6} className="text-center py-10 text-gray-400 dark:text-gray-500">
                        No hay registros para mostrar.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};