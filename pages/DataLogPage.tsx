import React, { useState, useMemo } from 'react';
import type { Reading, StatusLevel, ParameterKey } from '../types';
import { DataLogTable } from '../components/DataLogTable';
import { getParameterStatus } from '../utils/status';
import { PARAMETER_CONFIGS } from '../constants';

const ITEMS_PER_PAGE = 15;

const FilterPill: React.FC<{ label: string; value: any; currentFilter: any; setFilter: (value: any) => void; }> = ({ label, value, currentFilter, setFilter }) => {
    const isActive = currentFilter === value;
    return (
        <button
            onClick={() => setFilter(value)}
            className={`px-4 py-2 rounded-full text-sm font-semibold shadow transition-colors ${isActive ? 'bg-teal-600 text-white' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
        >
            {label}
        </button>
    )
};


export const DataLogPage: React.FC<{ readings: Reading[] }> = ({ readings }) => {
  const [dateFilter, setDateFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<StatusLevel | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredReadings = useMemo(() => {
    return readings
      .filter(r => { // Date filter
        if (!dateFilter) return true;
        // Compare YYYY-MM-DD strings
        return r.timestamp.toISOString().startsWith(dateFilter);
      })
      .filter(r => { // Status filter
        if (statusFilter === 'all') return true;
        // Check if ANY parameter in this reading matches the status
        return (Object.keys(PARAMETER_CONFIGS) as ParameterKey[]).some(key =>
          getParameterStatus(key, r[key]) === statusFilter
        );
      });
  }, [readings, dateFilter, statusFilter]);

  const totalPages = Math.ceil(filteredReadings.length / ITEMS_PER_PAGE);
  const paginatedReadings = filteredReadings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const handleClearFilters = () => {
      setDateFilter('');
      setStatusFilter('all');
      setCurrentPage(1);
  };
  
  const hasActiveFilters = dateFilter !== '' || statusFilter !== 'all';

  return (
    <div className="space-y-6">
      <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
            <input 
                type="date" 
                value={dateFilter}
                onChange={(e) => {
                    setDateFilter(e.target.value);
                    setCurrentPage(1);
                }}
                className="bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-full text-sm font-semibold shadow focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
        </div>
        <div className="flex items-center space-x-2">
            <FilterPill label="Todos" value="all" currentFilter={statusFilter} setFilter={(val) => { setStatusFilter(val); setCurrentPage(1); }} />
            <FilterPill label="Precaución" value="caution" currentFilter={statusFilter} setFilter={(val) => { setStatusFilter(val); setCurrentPage(1); }} />
            <FilterPill label="Crítico" value="critical" currentFilter={statusFilter} setFilter={(val) => { setStatusFilter(val); setCurrentPage(1); }} />
        </div>
        {hasActiveFilters && (
            <button onClick={handleClearFilters} className="text-sm font-semibold text-teal-700 hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-200">
                Limpiar Filtros
            </button>
        )}
      </div>
      
      <div className="bg-teal-700 dark:bg-teal-900/70 rounded-3xl shadow-lg p-4 sm:p-6">
        <DataLogTable readings={paginatedReadings} />
         {paginatedReadings.length === 0 && filteredReadings.length === 0 && readings.length > 0 && (
             <div className="text-center py-10 text-gray-300 dark:text-gray-400">
                No se encontraron registros con los filtros aplicados.
            </div>
         )}
      </div>

      {totalPages > 1 && (
         <div className="bg-teal-700 dark:bg-teal-900/70 rounded-3xl shadow-lg p-4 flex items-center justify-between text-white">
            <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-medium bg-white/20 rounded-full hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Anterior
            </button>
            <span className="text-sm font-semibold">
                Página {currentPage} de {totalPages}
            </span>
            <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                 className="px-4 py-2 text-sm font-medium bg-white/20 rounded-full hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Siguiente
            </button>
        </div>
      )}
    </div>
  );
};