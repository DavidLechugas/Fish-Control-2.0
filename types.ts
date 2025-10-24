// FIX: Import FC from react to properly type function components.
import type { FC } from 'react';

export type ParameterKey = 'ph' | 'temperature' | 'dissolvedOxygen' | 'turbidity' | 'ammonia';

export type StatusLevel = 'normal' | 'caution' | 'critical';

export interface Reading {
  id: number;
  timestamp: Date;
  ph: number;
  temperature: number;
  dissolvedOxygen: number;
  turbidity: number;
  ammonia: number;
}

// FIX: Added missing type definitions for Alert, AlertPriority, and AlertStatus.
export type AlertPriority = 'media' | 'alta';

export type AlertStatus = 'abierta' | 'en_progreso' | 'resuelta';

export interface Alert {
  id: number;
  timestamp: Date;
  parameter: ParameterKey;
  value: number;
  message: string;
  priority: AlertPriority;
  status: AlertStatus;
}

export interface ParameterConfig {
  label: string;
  unit: string;
  color: string;
  // FIX: Use FC type instead of JSX.Element to avoid namespace errors in .ts files.
  icon: FC<{ className?: string }>;
  ranges: {
    criticalLow: number;
    cautionLow: number;
    cautionHigh: number;
    criticalHigh: number;
  };
  recommendations: {
    cautionLow: string;
    cautionHigh: string;
    criticalLow: string;
    criticalHigh: string;
  }
}