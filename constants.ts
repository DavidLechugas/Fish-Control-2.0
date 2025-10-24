
import React from 'react';
import type { ParameterKey, ParameterConfig, StatusLevel, AlertPriority, AlertStatus } from './types';

// FIX: Rewrote components using React.createElement to avoid JSX syntax in a .ts file.
// Simple SVG icons defined as components
const PhIcon = ({ className }: { className?: string }) => (
    React.createElement('svg', { xmlns: "http://www.w.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor" },
      React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z" })
    )
);

const TempIcon = ({ className }: { className?: string }) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M13 10V3L4 14h7v7l9-11h-7z" })
    )
);

const OxygenIcon = ({ className }: { className?: string }) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M19.5 12c0 4.142-3.358 7.5-7.5 7.5s-7.5-3.358-7.5-7.5c0-4.142 3.358-7.5 7.5-7.5s7.5 3.358 7.5 7.5z" }),
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 7.5v9" })
    )
);

const TurbidityIcon = ({ className }: { className?: string }) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M2.036 12.322a1.012 1.012 0 010-.639l3.41-3.41a.98.98 0 011.38 0l2.3 2.3a.98.98 0 001.38 0l3.41-3.41a.98.98 0 011.38 0l2.3 2.3a.98.98 0 001.38 0l3.41-3.41a.98.98 0 011.38 0L21.964 12a1.012 1.012 0 010 .639l-3.41 3.41a.98.98 0 01-1.38 0l-2.3-2.3a.98.98 0 00-1.38 0l-3.41 3.41a.98.98 0 01-1.38 0l-2.3-2.3a.98.98 0 00-1.38 0l-3.41 3.41a.98.98 0 01-1.38 0L2.036 12.322z" })
    )
);

const AmmoniaIcon = ({ className }: { className?: string }) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 },
      React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25c3.866 0 7.343 2.29 8.687 5.625" })
    )
);


export const PARAMETER_CONFIGS: Record<ParameterKey, ParameterConfig> = {
  ph: {
    label: 'pH del Agua',
    unit: '',
    color: '#3b82f6', // blue-500
    icon: (props) => React.createElement(PhIcon, props),
    ranges: {
      criticalLow: 6.0,
      cautionLow: 6.5,
      cautionHigh: 8.5,
      criticalHigh: 9.0,
    },
    recommendations: {
        criticalLow: "pH extremadamente bajo. Use un buffer alcalino (bicarbonato de sodio) con urgencia. Realice cambios de agua parciales.",
        cautionLow: "pH bajo. Monitoree de cerca. Considere agregar piedra caliza triturada al filtro o sustrato para estabilizar.",
        cautionHigh: "pH alto. Realice un cambio de agua parcial con agua de pH más bajo. Agregue turba o madera de deriva para acidificar gradualmente.",
        criticalHigh: "pH peligrosamente alto. Use un acidificador comercial con cuidado. Realice cambios de agua inmediatos con agua declorada y de pH neutro.",
    }
  },
  temperature: {
    label: 'Temperatura',
    unit: '°C',
    color: '#ef4444', // red-500
    icon: (props) => React.createElement(TempIcon, props),
    ranges: {
      criticalLow: 18,
      cautionLow: 20,
      cautionHigh: 28,
      criticalHigh: 30,
    },
    recommendations: {
        criticalLow: "Temperatura críticamente baja. Use calentadores de acuario de emergencia. Aumente la temperatura gradualmente (1°C por hora).",
        cautionLow: "Temperatura baja. Verifique el funcionamiento del calentador. Aumente el termostato lentamente. Evite la exposición a corrientes de aire frío.",
        cautionHigh: "Temperatura alta. Apague las luces si no son necesarias. Aumente la aireación para mejorar el intercambio de gases. Considere un enfriador de acuario.",
        criticalHigh: "Temperatura peligrosamente alta. Flote bolsas de hielo en el estanque. Use ventiladores para soplar sobre la superficie del agua. Realice un cambio de agua parcial con agua más fría.",
    }
  },
  dissolvedOxygen: {
    label: 'Oxígeno Disuelto',
    unit: 'mg/L',
    color: '#14b8a6', // teal-500
    icon: (props) => React.createElement(OxygenIcon, props),
    ranges: {
        criticalLow: 3.0,
        cautionLow: 5.0,
        cautionHigh: 12.0, // Upper range is less critical but can indicate issues
        criticalHigh: 14.0,
    },
    recommendations: {
        criticalLow: "Nivel de oxígeno críticamente bajo. ¡Acción inmediata! Aumente la aireación al máximo con piedras difusoras o cascadas. Reduzca la alimentación.",
        cautionLow: "Oxígeno bajo. Aumente la aireación. Revise la población de peces y la acumulación de residuos. Limpie los filtros.",
        cautionHigh: "Sobresaturación leve. Generalmente no es un problema, pero monitoree si es causado por una floración de algas intensa.",
        criticalHigh: "Sobresaturación alta. Puede causar enfermedad de la burbuja de gas. Reduzca la fotosíntesis intensa (sombreo parcial) y disminuya la aireación excesiva.",
    }
  },
  turbidity: {
    label: 'Turbidez',
    unit: 'NTU',
    color: '#a16207', // yellow-700
    icon: (props) => React.createElement(TurbidityIcon, props),
    ranges: {
        criticalLow: 0, // Not applicable
        cautionLow: 0, // Not applicable
        cautionHigh: 50,
        criticalHigh: 100,
    },
     recommendations: {
        criticalLow: "", // Not applicable
        cautionLow: "", // Not applicable
        cautionHigh: "Agua turbia. Use un clarificador de agua o floculante. Aumente la filtración mecánica. Realice cambios de agua parciales.",
        criticalHigh: "Turbidez severa. Identifique la causa (floración de algas, sobrealimentación, escorrentía). Realice un cambio de agua grande y use carbón activado en el filtro.",
    }
  },
  ammonia: {
      label: 'Amoníaco',
      unit: 'ppm',
      color: '#a855f7', // purple-500
      icon: (props) => React.createElement(AmmoniaIcon, props),
      ranges: {
          criticalLow: 0, // Not applicable
          cautionLow: 0, // Not applicable
          cautionHigh: 0.25,
          criticalHigh: 0.5,
      },
      recommendations: {
        criticalLow: "", // Not applicable
        cautionLow: "", // Not applicable
        cautionHigh: "Amoníaco detectable. Reduzca la alimentación. Realice un cambio de agua del 25%. Agregue bacterias nitrificantes para reforzar el filtro biológico.",
        criticalHigh: "Nivel de amoníaco tóxico. Realice un cambio de agua inmediato del 50%. Use un neutralizador de amoníaco comercial. Deje de alimentar temporalmente.",
    }
  }
};

export const INITIAL_SIMULATION_INTERVAL = 2000; // ms

export const PRIORITY_MAP: Record<StatusLevel, AlertPriority | null> = {
  normal: null,
  caution: 'media',
  critical: 'alta',
};

export const PRIORITY_STYLES: Record<AlertPriority, { text: string; bg: string; text_color: string, border: string }> = {
  media: { text: 'Media', bg: 'bg-yellow-100', text_color: 'text-yellow-800', border: 'border-yellow-400' },
  alta: { text: 'Alta', bg: 'bg-red-100', text_color: 'text-red-800', border: 'border-red-500' },
};

export const STATUS_STYLES: Record<AlertStatus, { text: string; bg: string; text_color: string }> = {
  abierta: { text: 'Abierta', bg: 'bg-blue-100', text_color: 'text-blue-800' },
  en_progreso: { text: 'En Progreso', bg: 'bg-purple-100', text_color: 'text-purple-800' },
  resuelta: { text: 'Resuelta', bg: 'bg-green-100', text_color: 'text-green-800' },
};