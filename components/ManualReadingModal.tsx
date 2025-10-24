import React, { useState } from 'react';
import type { ParameterKey, Reading } from '../types';
import { PARAMETER_CONFIGS } from '../constants';

interface ManualReadingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (reading: Omit<Reading, 'id' | 'timestamp'>) => void;
}

const initialFormState = {
    ph: '7.2',
    temperature: '25',
    dissolvedOxygen: '7',
    turbidity: '10',
    ammonia: '0.05'
};

export const ManualReadingModal: React.FC<ManualReadingModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState(initialFormState);

  if (!isOpen) {
    return null;
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const manualReading = {
      ph: parseFloat(formData.ph),
      temperature: parseFloat(formData.temperature),
      dissolvedOxygen: parseFloat(formData.dissolvedOxygen),
      turbidity: parseFloat(formData.turbidity),
      ammonia: parseFloat(formData.ammonia),
    };
    
    // Basic validation
    if (Object.values(manualReading).some(isNaN)) {
        alert("Por favor, ingrese valores numéricos válidos para todos los parámetros.");
        return;
    }

    onSave(manualReading);
    // Optionally reset form after save
    // setFormData(initialFormState);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="manual-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
    >
      <div className="fixed inset-0 bg-gray-900 bg-opacity-60 dark:bg-opacity-80" onClick={onClose}></div>
      
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md m-4 transform transition-all">
        <form onSubmit={handleSubmit}>
            <div className="p-5 border-b border-gray-200 dark:border-gray-700">
                <h2 id="manual-modal-title" className="text-xl font-bold text-gray-800 dark:text-white">
                    Ingresar Lectura Manual
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Introduzca los valores medidos por sus sensores.
                </p>
            </div>

            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {(Object.keys(PARAMETER_CONFIGS) as ParameterKey[]).map(key => {
                    const config = PARAMETER_CONFIGS[key];
                    return (
                        <div key={key}>
                            <label htmlFor={key} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                {config.label} ({config.unit})
                            </label>
                            <input
                                type="number"
                                id={key}
                                name={key}
                                value={formData[key]}
                                onChange={handleInputChange}
                                step="any"
                                required
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                            />
                        </div>
                    );
                })}
            </div>

            <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 rounded-b-lg flex justify-end space-x-3">
                <button
                    onClick={onClose}
                    type="button"
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-600 dark:text-gray-200 border border-gray-300 dark:border-gray-500 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                    Cancelar
                </button>
                 <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                    Guardar Lectura
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};