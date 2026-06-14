export type CyclePhase = "menstrual" | "follicular" | "ovulation" | "luteal";

export interface CycleDay {
  id: string;
  date: Date;
  phase: CyclePhase;
  cycleDay: number;
  notes?: string;
  mood?: string;
  symptoms?: string[];
  energy?: number; // 1-10 scale
  intimacy?: "low" | "medium" | "high";
}

export interface Cycle {
  id: string;
  startDate: Date;
  endDate?: Date;
  length?: number; // in days
  days: CycleDay[];
  notes?: string;
}

export interface PhaseInfo {
  phase: CyclePhase;
  name: string;
  description: string;
  typicalDays: string;
  emotional: string[];
  physical: string[];
  partnerTips: string[];
  color: string;
  emoji: string;
  // Research-backed data
  hormonalProfile: string;
  fertilityWindow: string;
  commonSymptoms: string[];
  selfCareTips: string[];
  partnerCareCategory: "comfort" | "engagement" | "celebration" | "support";
}

export interface Reminder {
  id: string;
  type: "phase_change" | "note_prompt" | "check_in";
  title: string;
  message: string;
  scheduledDate: Date;
  isRead: boolean;
}
