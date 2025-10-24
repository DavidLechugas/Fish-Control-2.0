import React from 'react';
import type { StatusLevel } from '../types';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  interval: number;
  onIntervalChange: (interval: number) => void;
  isRunning: boolean;
  startSimulation: () => void;
  stopSimulation: () => void;
  systemStatus: StatusLevel;
  currentPage: 'dashboard' | 'datalog' | 'alerts';
  onNavigate: (page: 'dashboard' | 'datalog' | 'alerts') => void;
  openAlertsCount: number;
}

const DashboardIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

const TableIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const BellIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

const CloseIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const StatusIcon = ({ status }: { status: StatusLevel }) => {
  if (status === 'normal') return null;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  );
};

const NavButton: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; badgeCount?: number; }> = ({ icon, label, isActive, onClick, badgeCount = 0 }) => {
    const activeClasses = 'bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300';
    const inactiveClasses = 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white';
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center justify-between space-x-3 px-3 py-2.5 font-medium text-sm rounded-lg transition-colors ${isActive ? activeClasses : inactiveClasses}`}
        >
            <div className="flex items-center space-x-3">
                {icon}
                <span>{label}</span>
            </div>
            {badgeCount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {badgeCount}
                </span>
            )}
        </button>
    );
};


export const MobileNav: React.FC<MobileNavProps> = ({
  isOpen,
  onClose,
  interval,
  onIntervalChange,
  isRunning,
  startSimulation,
  stopSimulation,
  systemStatus,
  currentPage,
  onNavigate,
  openAlertsCount
}) => {
  const runningButtonStyles: Record<StatusLevel, string> = {
    normal: 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-400',
    caution: 'bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-400 animate-pulse',
    critical: 'bg-red-500 hover:bg-red-600 focus:ring-red-400 animate-pulse',
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-30 bg-gray-900 bg-opacity-50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg p-5 flex flex-col z-40 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-500 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">PisciMon</h2>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
                <CloseIcon className="h-6 w-6" />
            </button>
        </div>

        <nav className="space-y-2 mb-8">
            <NavButton 
              label="Dashboard" 
              icon={<DashboardIcon className="h-5 w-5"/>} 
              isActive={currentPage === 'dashboard'}
              onClick={() => onNavigate('dashboard')}
            />
            <NavButton 
              label="Registro de Alertas" 
              icon={<BellIcon className="h-5 w-5" />} 
              isActive={currentPage === 'alerts'}
              onClick={() => onNavigate('alerts')}
              badgeCount={openAlertsCount}
            />
            <NavButton 
              label="Registro de Datos" 
              icon={<TableIcon className="h-5 w-5" />} 
              isActive={currentPage === 'datalog'}
              onClick={() => onNavigate('datalog')}
            />
        </nav>

        <div className="flex-1 flex flex-col justify-start space-y-6">
           <div>
              <label htmlFor="interval-slider-mobile" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 px-1">
                  Intervalo de Simulación
              </label>
              <div className="flex items-center space-x-3">
                  <input
                  id="interval-slider-mobile"
                  type="range"
                  min="1000"
                  max="10000"
                  step="1000"
                  value={interval}
                  onChange={(e) => onIntervalChange(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"
                  />
                  <span className="font-semibold text-gray-600 dark:text-gray-300 text-sm w-12 text-center">{interval / 1000}s</span>
              </div>
          </div>

          <button
              onClick={isRunning ? stopSimulation : startSimulation}
              className={`w-full flex items-center justify-center space-x-2 px-6 py-3 font-semibold text-white rounded-lg shadow-md transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isRunning
                  ? runningButtonStyles[systemStatus]
                  : 'bg-green-500 hover:bg-green-600 focus:ring-green-400'
              }`}
          >
              {isRunning && <StatusIcon status={systemStatus} />}
              <span>{isRunning ? 'Detener Simulación' : 'Simular Sensores'}</span>
          </button>
        </div>
        
        <div className="mt-auto text-xs text-gray-400 text-center pt-4">
          Panel de Control v3.1
        </div>

      </aside>
    </>
  );
};