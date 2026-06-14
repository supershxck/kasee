import { CyclePhase } from '@/types/cycle';
import { getPhaseByDay } from './phaseData';

export interface FuturePhase {
  date: Date;
  phase: CyclePhase;
  cycleDay: number;
  daysUntil: number;
}

export interface CyclePrediction {
  nextPeriod: Date;
  nextOvulation: Date;
  nextPhases: FuturePhase[];
  cycleLength: number;
}

export const predictFutureCycle = (
  cycleStartDate: Date,
  cycleLength: number = 28,
  monthsAhead: number = 3
): CyclePrediction => {
  const today = new Date();
  const nextPhases: FuturePhase[] = [];
  
  // Calculate next period (assuming average cycle length)
  const nextPeriod = new Date(cycleStartDate);
  nextPeriod.setDate(nextPeriod.getDate() + cycleLength);
  
  // Calculate next ovulation (typically day 14)
  const nextOvulation = new Date(cycleStartDate);
  nextOvulation.setDate(nextOvulation.getDate() + 14);
  
  // Generate future phases for the next few months
  const endDate = new Date(today);
  endDate.setMonth(endDate.getMonth() + monthsAhead);
  
  let currentDate = new Date(today);
  while (currentDate <= endDate) {
    const daysSinceStart = Math.floor((currentDate.getTime() - cycleStartDate.getTime()) / (1000 * 60 * 60 * 24));
    const cycleDay = ((daysSinceStart % cycleLength) + cycleLength) % cycleLength + 1;
    
    const phase = getPhaseByDay(cycleDay);
    const daysUntil = Math.floor((currentDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    nextPhases.push({
      date: new Date(currentDate),
      phase,
      cycleDay,
      daysUntil
    });
    
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return {
    nextPeriod,
    nextOvulation,
    nextPhases,
    cycleLength
  };
};

export const getUpcomingPhaseChanges = (
  prediction: CyclePrediction,
  daysAhead: number = 14
): FuturePhase[] => {
  const today = new Date();
  return prediction.nextPhases
    .filter(phase => phase.daysUntil >= 0 && phase.daysUntil <= daysAhead)
    .filter((phase, index, arr) => 
      index === 0 || phase.phase !== arr[index - 1].phase
    );
};

export const getBestDatesForActivities = (
  prediction: CyclePrediction,
  activityType: 'romantic' | 'social' | 'energetic' | 'relaxing'
): FuturePhase[] => {
  const preferredPhases = {
    romantic: ['ovulation', 'follicular'],
    social: ['follicular', 'ovulation'],
    energetic: ['follicular', 'ovulation'],
    relaxing: ['luteal', 'menstrual']
  };
  
  return prediction.nextPhases.filter(phase => 
    preferredPhases[activityType].includes(phase.phase) && 
    phase.daysUntil >= 0 && 
    phase.daysUntil <= 30
  ).slice(0, 5);
};
