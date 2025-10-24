import React, { useState, useMemo } from 'react';
import type { Alert, AlertPriority, AlertStatus } from '../types';
import { AlertCard } from '../components/AlertCard';

interface AlertsPageProps {
  alerts: Alert[];
  onUpdateAlert: (alert: Alert) => void;
}

const FilterButton: React.FC<{ label: string, value: string, currentFilter: string, setFilter: (value: string) => void }> = ({ label, value, currentFilter, setFilter }) => {
    const isActive = currentFilter === value;
    return (
        <button
            onClick={() => setFilter(value)}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${isActive ? 'bg-blue-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
        >
            {label}
        </button>
    )
}

export const AlertsPage: React.FC<AlertsPageProps> = ({ alerts, onUpdateAlert }) => {
    const [priorityFilter, setPriorityFilter] = useState<AlertPriority | 'all'>('all');
    const [statusFilter, setStatusFilter] = useState<AlertStatus | 'all'>('all');
    
    const filteredAlerts = useMemo(() => {
        return alerts.filter(alert => {
            const priorityMatch = priorityFilter === 'all' || alert.priority === priorityFilter;
            const statusMatch = statusFilter === 'all' || alert.status === statusFilter;
            return priorityMatch && statusMatch;
        });
    }, [alerts, priorityFilter, statusFilter]);

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Registro de Alertas y Tareas</h2>
        <p className="text-gray-500 mt-1">Gestione y de seguimiento a los eventos críticos del sistema.</p>
      </div>
      
      {/* Filter Controls */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6 space-y-4">
          <div className="flex items-center space-x-4">
              <span className="font-semibold text-gray-700">Prioridad:</span>
              <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg">
                  <FilterButton label="Todas" value="all" currentFilter={priorityFilter} setFilter={(val) => setPriorityFilter(val as any)} />
                  <FilterButton label="Alta" value="alta" currentFilter={priorityFilter} setFilter={(val) => setPriorityFilter(val as any)} />
                  <FilterButton label="Media" value="media" currentFilter={priorityFilter} setFilter={(val) => setPriorityFilter(val as any)} />
              </div>
          </div>
           <div className="flex items-center space-x-4">
              <span className="font-semibold text-gray-700">Estado:</span>
              <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg">
                  <FilterButton label="Todos" value="all" currentFilter={statusFilter} setFilter={(val) => setStatusFilter(val as any)} />
                  <FilterButton label="Abierta" value="abierta" currentFilter={statusFilter} setFilter={(val) => setStatusFilter(val as any)} />
                  <FilterButton label="En Progreso" value="en_progreso" currentFilter={statusFilter} setFilter={(val) => setStatusFilter(val as any)} />
                  <FilterButton label="Resuelta" value="resuelta" currentFilter={statusFilter} setFilter={(val) => setStatusFilter(val as any)} />
              </div>
          </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
            filteredAlerts.map(alert => (
                <AlertCard key={alert.id} alert={alert} onUpdate={onUpdateAlert} />
            ))
        ) : (
            <div className="text-center py-10 bg-white rounded-xl shadow-lg">
                <p className="text-gray-500">No hay alertas que coincidan con los filtros seleccionados.</p>
            </div>
        )}
      </div>
    </div>
  );
};
