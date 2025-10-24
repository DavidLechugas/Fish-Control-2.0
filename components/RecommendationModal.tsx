import React from 'react';
import type { ParameterKey, StatusLevel } from '../types';
import { PARAMETER_CONFIGS } from '../constants';
import { getParameterStatus } from '../utils/status';

interface RecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
  parameterKey: ParameterKey | null;
  currentValue?: number;
}

const statusInfo: Record<StatusLevel, { text: string; bg: string; iconColor: string; darkBg: string; darkIconColor: string; border: string }> = {
    normal: { text: 'Normal', bg: 'bg-green-100', iconColor: 'text-green-600', darkBg: 'dark:bg-green-500/20', darkIconColor: 'dark:text-green-300', border: 'border-green-500' },
    caution: { text: 'Precaución', bg: 'bg-yellow-100', iconColor: 'text-yellow-600', darkBg: 'dark:bg-yellow-500/20', darkIconColor: 'dark:text-yellow-300', border: 'border-yellow-500' },
    critical: { text: 'Crítico', bg: 'bg-red-100', iconColor: 'text-red-600', darkBg: 'dark:bg-red-500/20', darkIconColor: 'dark:text-red-300', border: 'border-red-500' },
};

const WarningIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);


export const RecommendationModal: React.FC<RecommendationModalProps> = ({ isOpen, onClose, parameterKey, currentValue }) => {
  if (!isOpen || !parameterKey || currentValue === undefined) {
    return null;
  }

  const config = PARAMETER_CONFIGS[parameterKey];
  const status = getParameterStatus(parameterKey, currentValue);
  const currentStatusInfo = statusInfo[status];

  const getRecommendation = (): string => {
    if (status === 'normal') return "El parámetro está dentro del rango óptimo.";
    
    if (parameterKey === 'turbidity' || parameterKey === 'ammonia') {
        if (currentValue > config.ranges.criticalHigh) return config.recommendations.criticalHigh;
        if (currentValue > config.ranges.cautionHigh) return config.recommendations.cautionHigh;
    } else {
        if (currentValue < config.ranges.criticalLow) return config.recommendations.criticalLow;
        if (currentValue < config.ranges.cautionLow) return config.recommendations.cautionLow;
        if (currentValue > config.ranges.criticalHigh) return config.recommendations.criticalHigh;
        if (currentValue > config.ranges.cautionHigh) return config.recommendations.cautionHigh;
    }
    return "No se encontró recomendación específica.";
  };
  
  const recommendation = getRecommendation();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
    >
        {/* Backdrop */}
        <div className="fixed inset-0 bg-gray-900 bg-opacity-60 dark:bg-opacity-80" onClick={onClose}></div>

        {/* Modal Panel */}
        <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg m-4 transform transition-all">
            <div className={`p-5 border-b-4 rounded-t-lg ${currentStatusInfo.border}`}>
                <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${currentStatusInfo.bg} ${currentStatusInfo.darkBg}`}>
                        <WarningIcon className={`h-6 w-6 ${currentStatusInfo.iconColor} ${currentStatusInfo.darkIconColor}`} />
                    </div>
                    <div>
                        <h2 id="modal-title" className="text-xl font-bold text-gray-800 dark:text-white">{config.label} - ¡Alerta!</h2>
                         <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${currentStatusInfo.bg} ${currentStatusInfo.darkBg} ${currentStatusInfo.iconColor} ${currentStatusInfo.darkIconColor}`}>
                            {currentStatusInfo.text}
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6">
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    El valor actual de <span className="font-bold">{currentValue.toFixed(2)}{config.unit}</span> está fuera del rango normal.
                </p>

                <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Acción Recomendada:</h3>
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-gray-700 dark:text-gray-200">{recommendation}</p>
                </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 rounded-b-lg flex justify-end">
                <button
                    onClick={onClose}
                    type="button"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Entendido
                </button>
            </div>
        </div>
    </div>
  );
};