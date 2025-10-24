
import type { ParameterKey, StatusLevel } from '../types';
import { PARAMETER_CONFIGS } from '../constants';

export const getParameterStatus = (key: ParameterKey, value: number): StatusLevel => {
  const config = PARAMETER_CONFIGS[key];
   // Special handling for turbidity and ammonia where low is good.
  if (key === 'turbidity' || key === 'ammonia') {
    if (value > config.ranges.criticalHigh) return 'critical';
    if (value > config.ranges.cautionHigh) return 'caution';
    return 'normal';
  }

  if (value < config.ranges.criticalLow || value > config.ranges.criticalHigh) {
    return 'critical';
  }
  if (value < config.ranges.cautionLow || value > config.ranges.cautionHigh) {
    return 'caution';
  }
  return 'normal';
};
