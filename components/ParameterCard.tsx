import React from 'react';
import type { StatusLevel } from '../types';

interface ParameterCardProps {
  label: string;
  value?: number;
  unit: string;
  status: StatusLevel;
  onClick: () => void;
}

const statusStyles: Record<StatusLevel, { ring: string; text: string; bg: string; attentionText: string; darkBg: string; darkText: string; darkAttentionText: string; }> = {
  normal: {
    ring: 'ring-transparent',
    text: 'text-green-900',
    bg: 'bg-green-200',
    attentionText: '',
    darkBg: 'dark:bg-green-500/30',
    darkText: 'dark:text-green-200',
    darkAttentionText: '',
  },
  caution: {
    ring: 'ring-yellow-400',
    text: 'text-yellow-900',
    bg: 'bg-yellow-200',
    attentionText: 'text-yellow-800',
    darkBg: 'dark:bg-yellow-500/30',
    darkText: 'dark:text-yellow-200',
    darkAttentionText: 'dark:text-yellow-300'
  },
  critical: {
    ring: 'ring-red-500',
    text: 'text-red-900',
    bg: 'bg-red-200',
    attentionText: 'text-red-800',
    darkBg: 'dark:bg-red-500/30',
    darkText: 'dark:text-red-200',
    darkAttentionText: 'dark:text-red-300'
  },
};

export const ParameterCard: React.FC<ParameterCardProps> = ({ label, value, unit, status, onClick }) => {
  const styles = statusStyles[status];
  const isClickable = status !== 'normal';

  const formatValue = (val: number | undefined) => {
    if (val === undefined) return '--';
    if (label.toLowerCase().includes('amoníaco')) {
        return val.toFixed(3);
    }
    if (label.toLowerCase().includes('ph')) {
        return val.toFixed(2);
    }
    return val.toFixed(1);
  }

  return (
    <button
        onClick={isClickable ? onClick : undefined}
        disabled={!isClickable}
        className={`w-full text-left p-6 rounded-3xl shadow-lg transition-all duration-300 ${styles.bg} ${styles.darkBg} ${isClickable ? 'cursor-pointer hover:shadow-xl hover:scale-[1.03]' : 'cursor-default'} ${isClickable ? 'ring-2' : ''} ${styles.ring}`}
    >
        <h3 className={`font-semibold ${status === 'normal' ? 'text-green-800 dark:text-green-300' : 'text-gray-700 dark:text-gray-300'}`}>{label}</h3>
        <p className={`text-4xl font-bold mt-2 ${styles.text} ${styles.darkText}`}>
          {`${formatValue(value)} ${unit}`}
        </p>
         {isClickable && (
            <div className={`mt-4 text-xs font-bold uppercase tracking-wider ${styles.attentionText} ${styles.darkAttentionText}`}>
                ¡Requiere atención!
            </div>
        )}
    </button>
  );
};