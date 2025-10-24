import React from 'react';
import type { Alert, AlertPriority, AlertStatus, ParameterKey } from '../types';
import { PARAMETER_CONFIGS, PRIORITY_STYLES, STATUS_STYLES } from '../constants';

interface AlertCardProps {
  alert: Alert;
  onUpdate: (alert: Alert) => void;
}

const SelectInput: React.FC<{
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
    styles: { bg: string; text_color: string };
}> = ({ value, onChange, options, styles }) => (
    <select
        value={value}
        onChange={onChange}
        onClick={(e) => e.stopPropagation()} // Prevent card click-through
        className={`appearance-none text-xs font-bold rounded-full px-3 py-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${styles.bg} ${styles.text_color}`}
    >
        {options.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
        ))}
    </select>
);


export const AlertCard: React.FC<AlertCardProps> = ({ alert, onUpdate }) => {
  const { parameter, priority, status, timestamp, message, value } = alert;
  const config = PARAMETER_CONFIGS[parameter];
  const { icon: Icon } = config;
  const priorityStyles = PRIORITY_STYLES[priority];
  const statusStyles = STATUS_STYLES[status];
  
  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      onUpdate({ ...alert, priority: e.target.value as AlertPriority });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      onUpdate({ ...alert, status: e.target.value as AlertStatus });
  };
  
  return (
    <div className={`bg-white rounded-xl shadow-lg p-4 border-l-4 transition-all duration-300 ${priorityStyles.border}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <div className="flex items-center space-x-4 mb-3 sm:mb-0">
                <div className={`p-3 rounded-full ${priorityStyles.bg}`}>
                    <Icon className={`h-6 w-6 ${priorityStyles.text_color}`} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">{config.label} - {value.toFixed(2)}{config.unit}</h3>
                    <p className="text-sm text-gray-500">{message}</p>
                    <p className="text-xs text-gray-400 mt-1">{timestamp.toLocaleString()}</p>
                </div>
            </div>
            
            <div className="flex items-center space-x-2 self-end sm:self-center">
                 <SelectInput 
                    value={priority}
                    onChange={handlePriorityChange}
                    options={[
                        { value: 'media', label: 'Media' },
                        { value: 'alta', label: 'Alta' },
                    ]}
                    styles={priorityStyles}
                 />
                 <SelectInput 
                    value={status}
                    onChange={handleStatusChange}
                    options={[
                        { value: 'abierta', label: 'Abierta' },
                        { value: 'en_progreso', label: 'En Progreso' },
                        { value: 'resuelta', label: 'Resuelta' },
                    ]}
                    styles={statusStyles}
                 />
            </div>
        </div>
    </div>
  );
};