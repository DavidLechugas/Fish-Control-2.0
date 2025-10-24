import React, { useState, useCallback, useEffect } from 'react';
import { useSensorSimulation } from './hooks/useSensorSimulation';
import { useTheme } from './hooks/useTheme';
import { INITIAL_SIMULATION_INTERVAL } from './constants';
import type { ParameterKey, Reading } from './types';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { RecommendationModal } from './components/RecommendationModal';
import { ManualReadingModal } from './components/ManualReadingModal';
import { DashboardPage } from './pages/DashboardPage';
import { DataLogPage } from './pages/DataLogPage';
import { getParameterStatus } from './utils/status';
import { initDB, addReadingDB, getAllReadingsDB } from './utils/db';

const App: React.FC = () => {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [selectedParameter, setSelectedParameter] = useState<ParameterKey | null>(null);
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'datalog'>('dashboard');
  const [dbReady, setDbReady] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const MAX_READINGS_CHART = 50;
  const MAX_READINGS_LOG = 500;

  useEffect(() => {
    initDB().then(success => {
      if (success) {
        setDbReady(true);
        getAllReadingsDB().then(initialReadings => {
          if (initialReadings.length > MAX_READINGS_LOG) {
              setReadings(initialReadings.slice(-MAX_READINGS_LOG));
          } else {
              setReadings(initialReadings);
          }
        });
      }
    });
  }, []);

  const addReading = useCallback(async (newReading: Omit<Reading, 'timestamp' | 'id'>) => {
    if (!dbReady) return;

    const newReadingWithTimestamp: Omit<Reading, 'id'> = {
      ...newReading,
      timestamp: new Date(),
    };
    
    try {
      const savedReading = await addReadingDB(newReadingWithTimestamp);
      setReadings(prev => {
        const updatedReadings = [...prev, savedReading];
        if (updatedReadings.length > MAX_READINGS_LOG) {
            return updatedReadings.slice(-MAX_READINGS_LOG);
        }
        return updatedReadings;
      });
    } catch (error) {
        console.error("Failed to save reading to DB:", error);
    }
  }, [dbReady]);

  const { isRunning, startSimulation, stopSimulation } = useSensorSimulation(addReading, INITIAL_SIMULATION_INTERVAL);

  const latestReading = readings.length > 0 ? readings[readings.length - 1] : null;

  const handleCardClick = (key: ParameterKey) => {
    const value = latestReading?.[key];
    if (value === undefined) return;
    const status = getParameterStatus(key, value);
    if (status !== 'normal') {
      setSelectedParameter(key);
      setIsModalOpen(true);
    }
  };
  
  const handleNavigate = (page: 'dashboard' | 'datalog') => {
      setCurrentPage(page);
  };

  const handleOpenManualRead = () => {
    if (isRunning) {
        stopSimulation();
    }
    setIsManualModalOpen(true);
  };
  
  const handleSaveManualReading = async (manualReading: Omit<Reading, 'id' | 'timestamp'>) => {
      await addReading(manualReading);
      setIsManualModalOpen(false);
  };
  
  const chartData = readings.slice(-MAX_READINGS_CHART).map(r => ({
    ...r,
    time: r.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }));

  return (
    <div className="min-h-screen bg-blue-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <ControlPanel
            isRunning={isRunning}
            onToggleSimulation={isRunning ? stopSimulation : startSimulation}
            onNavigate={handleNavigate}
            currentPage={currentPage}
            lastUpdated={latestReading?.timestamp}
            onManualReadClick={handleOpenManualRead}
            disabled={!dbReady}
        />
        
        <main>
           {currentPage === 'dashboard' && (
            <DashboardPage
              latestReading={latestReading}
              chartData={chartData}
              handleCardClick={handleCardClick}
            />
          )}
          {currentPage === 'datalog' && (
            <DataLogPage readings={readings} />
          )}
        </main>
      </div>
      
      <RecommendationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        parameterKey={selectedParameter}
        currentValue={selectedParameter && latestReading ? latestReading[selectedParameter] : undefined}
      />

      <ManualReadingModal
        isOpen={isManualModalOpen}
        onClose={() => setIsManualModalOpen(false)}
        onSave={handleSaveManualReading}
      />
    </div>
  );
};

export default App;
