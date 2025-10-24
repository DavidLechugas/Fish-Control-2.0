import React from 'react';

interface ControlPanelProps {
    isRunning: boolean;
    onToggleSimulation: () => void;
    onNavigate: (page: 'dashboard' | 'datalog') => void;
    currentPage: 'dashboard' | 'datalog';
    lastUpdated?: Date;
    onManualReadClick: () => void;
    disabled?: boolean;
}

const ControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; isActive?: boolean; disabled?: boolean; }> = ({ onClick, children, isActive = false, disabled = false }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`px-5 py-2 text-sm font-semibold rounded-full shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-teal-700 dark:focus:ring-offset-teal-800 focus:ring-white
        ${isActive ? 'bg-white text-teal-800' : 'bg-white/80 text-teal-900 hover:bg-white'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
    >
        {children}
    </button>
);

export const ControlPanel: React.FC<ControlPanelProps> = ({ 
    isRunning, 
    onToggleSimulation, 
    onNavigate, 
    currentPage, 
    lastUpdated, 
    onManualReadClick,
    disabled = false,
}) => {
    return (
        <div className="bg-teal-700 dark:bg-teal-900/70 text-white p-4 rounded-3xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 mb-4 sm:mb-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-teal-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 16v-2m8-8h2M4 12H2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M5.636 18.364l-1.414 1.414" />
                </svg>
                <h2 className="text-xl font-bold whitespace-nowrap">Panel de Control</h2>
            </div>

            <div className="flex-grow flex items-center justify-center space-x-3 flex-wrap gap-2">
                <ControlButton onClick={onToggleSimulation} isActive={isRunning} disabled={disabled}>
                    {isRunning ? 'Detener Simulación' : 'Simular Sensores'}
                </ControlButton>
                <ControlButton onClick={onManualReadClick} disabled={disabled}>
                    Lectura Manual
                </ControlButton>
                <ControlButton onClick={() => onNavigate(currentPage === 'dashboard' ? 'datalog' : 'dashboard')} isActive disabled={disabled}>
                    {currentPage === 'dashboard' ? 'Ver Tabla de Datos' : 'Ver Dashboard'}
                </ControlButton>
            </div>

            <div className="text-right text-xs text-teal-200 dark:text-teal-300 w-full sm:w-auto">
                <p>Última actualización:</p>
                <p className="font-semibold">{lastUpdated ? lastUpdated.toLocaleTimeString() : (disabled ? 'Iniciando DB...' : 'N/A')}</p>
            </div>
        </div>
    );
};
