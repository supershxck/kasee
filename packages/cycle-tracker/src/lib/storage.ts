import { Cycle, CycleDay, Reminder } from "@/types/cycle";

const STORAGE_KEYS = {
  CYCLES: "cycle-tracker-cycles",
  CURRENT_CYCLE: "cycle-tracker-current-cycle",
  NOTES: "cycle-tracker-notes",
  REMINDERS: "cycle-tracker-reminders",
};

export const storage = {
  // Cycles
  getCycles(): Cycle[] {
    if (typeof window === "undefined") return [];
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CYCLES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading cycles from storage:", error);
      return [];
    }
  },

  saveCycles(cycles: Cycle[]): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.CYCLES, JSON.stringify(cycles));
  },

  getCurrentCycle(): Cycle | null {
    if (typeof window === "undefined") return null;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_CYCLE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error reading current cycle from storage:", error);
      return null;
    }
  },

  saveCurrentCycle(cycle: Cycle): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_CYCLE, JSON.stringify(cycle));
    } catch (error) {
      console.error("Error saving current cycle to storage:", error);
    }
  },

  // Notes
  getNotes(): Array<{ date: string; note: string; phase: string }> {
    if (typeof window === "undefined") return [];
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NOTES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading notes from storage:", error);
      return [];
    }
  },

  saveNote(date: string, note: string, phase: string): void {
    if (typeof window === "undefined") return;
    try {
      const notes = this.getNotes();
      notes.push({ date, note, phase });
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    } catch (error) {
      console.error("Error saving note to storage:", error);
    }
  },

  // Reminders
  getReminders(): Reminder[] {
    if (typeof window === "undefined") return [];
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REMINDERS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading reminders from storage:", error);
      return [];
    }
  },

  saveReminders(reminders: Reminder[]): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders));
    } catch (error) {
      console.error("Error saving reminders to storage:", error);
    }
  },
};
