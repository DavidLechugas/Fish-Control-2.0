import { useState, useRef, useCallback, useEffect } from 'react';
import type { Reading } from '../types';

// --- Simulation Model Parameters ---
const SIM_DAY_DURATION_MS = 60 * 1000; // 1 minute represents a full 24-hour cycle
const TEMP_MIN = 22; // Min temp at night
const TEMP_MAX = 27; // Max temp at day
const OXYGEN_MAX_AT_TEMP_MIN = 8.5; // mg/L
const OXYGEN_MIN_AT_TEMP_MAX = 7.0; // mg/L
const PH_BASE = 7.2;
const PH_FLUCTUATION = 0.5; // pH increases with photosynthesis (higher O2)
const AMMONIA_INCREASE_RATE = 0.005 / (SIM_DAY_DURATION_MS / 1000); // ppm per second
const AMMONIA_SPIKE_CHANCE = 0.03; // 3% chance of a spike
const AMMONIA_SPIKE_AMOUNT = 0.1;
const TURBIDITY_BASE_FROM_AMMONIA = 50; // Turbidity increases with ammonia

// Helper to add some random noise to make it feel more natural
const addNoise = (value: number, magnitude: number) => {
    return value + (Math.random() - 0.5) * magnitude;
};

export const useSensorSimulation = (
    addReading: (reading: Omit<Reading, 'timestamp'|'id'>) => void,
    interval: number
) => {
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);
  
  const simulationStateRef = useRef({
      startTime: Date.now(),
      ammonia: 0.01,
  });

  const runSimulation = useCallback(() => {
    const state = simulationStateRef.current;
    const elapsedTime = Date.now() - state.startTime;

    // 1. Temperature Model (Sine wave for daily cycle)
    const timeOfDayRadian = (elapsedTime / SIM_DAY_DURATION_MS) * 2 * Math.PI;
    const tempRange = TEMP_MAX - TEMP_MIN;
    let temperature = TEMP_MIN + (tempRange / 2) * (1 - Math.cos(timeOfDayRadian));

    // 2. Dissolved Oxygen Model (inversely related to temperature)
    const tempFraction = (temperature - TEMP_MIN) / tempRange;
    const oxygenRange = OXYGEN_MAX_AT_TEMP_MIN - OXYGEN_MIN_AT_TEMP_MAX;
    let dissolvedOxygen = OXYGEN_MAX_AT_TEMP_MIN - (tempFraction * oxygenRange);

    // 3. pH Model (related to photosynthesis/oxygen level)
    const oxygenFraction = (dissolvedOxygen - OXYGEN_MIN_AT_TEMP_MAX) / oxygenRange;
    let ph = PH_BASE - (PH_FLUCTUATION / 2) + (oxygenFraction * PH_FLUCTUATION);

    // 4. Ammonia Model (gradual increase + random spikes)
    state.ammonia += AMMONIA_INCREASE_RATE * (interval / 1000);
    if (Math.random() < AMMONIA_SPIKE_CHANCE) {
        state.ammonia += AMMONIA_SPIKE_AMOUNT;
    }
    // Natural decay/consumption
    state.ammonia *= 0.999; 
    
    // 5. Turbidity Model (related to ammonia/waste)
    let turbidity = state.ammonia * TURBIDITY_BASE_FROM_AMMONIA + 5;
    
    // Ensure values are within plausible bounds after adding noise
    const finalReading = {
        ph: Math.max(5.0, Math.min(10.0, addNoise(ph, 0.05))),
        temperature: Math.max(15, Math.min(35, addNoise(temperature, 0.2))),
        dissolvedOxygen: Math.max(2, Math.min(15, addNoise(dissolvedOxygen, 0.3))),
        turbidity: Math.max(1, Math.min(150, addNoise(turbidity, 3))),
        ammonia: Math.max(0, Math.min(1.0, addNoise(state.ammonia, 0.005))),
    };

    addReading(finalReading);

  }, [addReading, interval]);

  const stopSimulation = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  }, []);

  const startSimulation = useCallback(() => {
    if (intervalRef.current !== null) return;
    
    simulationStateRef.current = {
        startTime: Date.now(),
        ammonia: 0.01,
    };
    
    setIsRunning(true);
    runSimulation(); // run once immediately
    intervalRef.current = window.setInterval(runSimulation, interval);
  }, [runSimulation, interval]);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return { isRunning, startSimulation, stopSimulation };
};