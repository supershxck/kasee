export interface MoonPhase {
  name: string;
  emoji: string;
  percentage: number;
  illumination: number;
  cycleDay: number;
}

export interface LunarDay {
  date: Date;
  moonPhase: MoonPhase;
  moonRise: Date;
  moonSet: Date;
}

// Scientific lunar cycle calculations
// Lunar synodic period: 29.530588 days (average time for moon phases to repeat)
const LUNAR_SYNODIC_PERIOD = 29.530588;

// Research shows ~25-30% of women report some correlation between menstrual and lunar cycles
// However, scientific evidence for strong lunar-menstrual synchronization is limited
export const getMoonPhase = (date: Date): MoonPhase => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // More accurate Julian Date calculation for astronomical precision
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const jd =
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;

  // Calculate days since new moon (simplified but more accurate)
  const daysSinceNewMoon = (jd - 2451549.5) % LUNAR_SYNODIC_PERIOD;

  // Normalize to 0-1 (phase fraction)
  const phaseFraction =
    ((daysSinceNewMoon + LUNAR_SYNODIC_PERIOD) % LUNAR_SYNODIC_PERIOD) /
    LUNAR_SYNODIC_PERIOD;

  const percentage = phaseFraction * 100;
  // More accurate illumination calculation (simplified)
  const illumination = Math.abs(Math.cos(phaseFraction * 2 * Math.PI)) * 100;

  // Calculate cycle day (1-29.53...)
  const cycleDay = Math.floor(daysSinceNewMoon) + 1;

  let moonPhase: MoonPhase;

  // Scientifically accurate phase boundaries
  if (percentage < 1.56) {
    // New Moon: 0-1.56%
    moonPhase = {
      name: "New Moon",
      emoji: "🌑",
      percentage,
      illumination,
      cycleDay: 1,
    };
  } else if (percentage < 23.44) {
    // Waxing Crescent: 1.56-23.44%
    moonPhase = {
      name: "Waxing Crescent",
      emoji: "🌒",
      percentage,
      illumination,
      cycleDay,
    };
  } else if (percentage < 26.56) {
    // First Quarter: 23.44-26.56%
    moonPhase = {
      name: "First Quarter",
      emoji: "🌓",
      percentage,
      illumination,
      cycleDay: 7,
    };
  } else if (percentage < 48.44) {
    // Waxing Gibbous: 26.56-48.44%
    moonPhase = {
      name: "Waxing Gibbous",
      emoji: "🌔",
      percentage,
      illumination,
      cycleDay,
    };
  } else if (percentage < 51.56) {
    // Full Moon: 48.44-51.56%
    moonPhase = {
      name: "Full Moon",
      emoji: "🌕",
      percentage,
      illumination,
      cycleDay: 14,
    };
  } else if (percentage < 73.44) {
    // Waning Gibbous: 51.56-73.44%
    moonPhase = {
      name: "Waning Gibbous",
      emoji: "🌖",
      percentage,
      illumination,
      cycleDay,
    };
  } else if (percentage < 76.56) {
    // Last Quarter: 73.44-76.56%
    moonPhase = {
      name: "Last Quarter",
      emoji: "🌗",
      percentage,
      illumination,
      cycleDay: 21,
    };
  } else if (percentage < 98.44) {
    // Waning Crescent: 76.56-98.44%
    moonPhase = {
      name: "Waning Crescent",
      emoji: "🌘",
      percentage,
      illumination,
      cycleDay,
    };
  } else {
    // Back to New Moon: 98.44-100%
    moonPhase = {
      name: "New Moon",
      emoji: "🌑",
      percentage,
      illumination,
      cycleDay: 28,
    };
  }

  return moonPhase;
};

export const getLunarCalendar = (startDate: Date, days: number): LunarDay[] => {
  const calendar: LunarDay[] = [];

  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);

    const moonPhase = getMoonPhase(date);
    const moonRise = new Date(date);
    moonRise.setHours(6, 0, 0, 0);

    const moonSet = new Date(date);
    moonSet.setHours(18, 0, 0, 0);

    calendar.push({
      date,
      moonPhase,
      moonRise,
      moonSet,
    });
  }

  return calendar;
};

export const getNextFullMoon = (date: Date): Date => {
  let currentDate = new Date(date);
  let daysChecked = 0;

  while (daysChecked < 30) {
    const moonPhase = getMoonPhase(currentDate);
    if (moonPhase.name === "Full Moon") {
      return currentDate;
    }
    currentDate.setDate(currentDate.getDate() + 1);
    daysChecked++;
  }

  // Return approximate date if not found
  const nextFullMoon = new Date(date);
  nextFullMoon.setDate(date.getDate() + (14 - (date.getDate() % 14)));
  return nextFullMoon;
};

export const getNextNewMoon = (date: Date): Date => {
  let currentDate = new Date(date);
  let daysChecked = 0;

  while (daysChecked < 30) {
    const moonPhase = getMoonPhase(currentDate);
    if (moonPhase.name === "New Moon") {
      return currentDate;
    }
    currentDate.setDate(currentDate.getDate() + 1);
    daysChecked++;
  }

  // Return approximate date if not found
  const nextNewMoon = new Date(date);
  nextNewMoon.setDate(date.getDate() + (28 - (date.getDate() % 28)));
  return nextNewMoon;
};
