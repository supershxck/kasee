import { PhaseInfo, CyclePhase } from "@/types/cycle";

export const phaseInformation: Record<CyclePhase, PhaseInfo> = {
  menstrual: {
    phase: "menstrual",
    name: "Menstrual Phase",
    description:
      "The shedding phase when estrogen and progesterone are at their lowest levels.",
    typicalDays: "Days 1-5 (varies 3-7)",
    emotional: [
      "Emotional sensitivity and vulnerability",
      "Potential mood swings due to hormonal changes",
      "Increased need for comfort and understanding",
      "May experience relief after cramps subside",
    ],
    physical: [
      "Bleeding (3-7 days, 30-80ml total)",
      "Cramps (prostaglandin-induced uterine contractions)",
      "Fatigue (iron loss from bleeding)",
      "Headaches (hormonal fluctuations)",
      "Bloating (fluid retention)",
    ],
    partnerTips: [
      "Offer pain relief (heating pad, massage)",
      "Prepare comforting foods and beverages",
      "Be patient with mood changes - this is hormonal",
      "Help with household tasks to reduce burden",
      'Provide emotional support without trying to "fix" feelings',
      "Respect need for rest and quiet time",
    ],
    color: "#ef4444",
    emoji: "🌹",
    hormonalProfile: "Estrogen and progesterone at lowest levels",
    fertilityWindow: "Very low fertility (but possible on heavy flow days)",
    commonSymptoms: ["cramps", "fatigue", "mood changes", "bloating"],
    selfCareTips: ["rest", "hydration", "iron-rich foods", "gentle exercise"],
    partnerCareCategory: "comfort",
  },
  follicular: {
    phase: "follicular",
    name: "Follicular Phase",
    description:
      "Regenerative phase with rising estrogen as follicles develop in ovaries.",
    typicalDays: "Days 1-13 (varies with cycle length)",
    emotional: [
      "Increasing energy and optimism",
      "Heightened creativity and social confidence",
      "More outgoing and communicative",
      "Greater emotional resilience",
      "Improved mood as estrogen rises",
    ],
    physical: [
      "Rising energy levels",
      "Improved skin clarity (estrogen benefits)",
      "Increased libido (estrogen peak)",
      "Better sleep quality",
      "Enhanced cognitive function",
    ],
    partnerTips: [
      "Plan social activities and dates",
      "Engage in creative projects together",
      "Be responsive to increased intimacy needs",
      "Support new ideas and initiatives",
      "Celebrate her growing energy",
      "Take advantage of her peak communication",
      "Plan adventures and new experiences",
    ],
    color: "#22c55e",
    emoji: "🌱",
    hormonalProfile:
      "Estrogen rising steadily, FSH stimulating follicle growth",
    fertilityWindow: "Low to moderate fertility (ovulation approaching)",
    commonSymptoms: ["energy increase", "improved mood", "heightened senses"],
    selfCareTips: [
      "exercise",
      "social activities",
      "creative pursuits",
      "healthy eating",
    ],
    partnerCareCategory: "engagement",
  },
  ovulation: {
    phase: "ovulation",
    name: "Ovulation Phase",
    description:
      "LH surge triggers release of mature egg. Peak fertility and estrogen levels.",
    typicalDays: "Days 14-16 (28-day cycle baseline)",
    emotional: [
      "Peak confidence and charisma",
      "Strong communication skills",
      "Heightened emotional intelligence",
      "Increased empathy and connection",
      "Strong sense of well-being",
    ],
    physical: [
      "Peak energy and alertness",
      "Best physical coordination",
      "Enhanced senses (smell, taste)",
      "Optimal body temperature regulation",
      "Peak cardiovascular fitness",
      "Clearer skin and brighter eyes",
    ],
    partnerTips: [
      "Plan special dates and romantic activities",
      "Be fully present and engaged",
      "Compliment and appreciate her radiance",
      "Support her natural confidence",
      "Plan meaningful conversations",
      "Celebrate her peak energy",
      "Take advantage of enhanced connection",
      "Create lasting memories together",
    ],
    color: "#f59e0b",
    emoji: "✨",
    hormonalProfile: "LH surge, estrogen peak, progesterone beginning to rise",
    fertilityWindow:
      "Peak fertility (6-day window including 5 days before ovulation)",
    commonSymptoms: [
      "increased energy",
      "enhanced senses",
      "peak libido",
      "clearer thinking",
    ],
    selfCareTips: [
      "peak performance activities",
      "social engagements",
      "important decisions",
    ],
    partnerCareCategory: "celebration",
  },
  luteal: {
    phase: "luteal",
    name: "Luteal Phase",
    description:
      "Post-ovulation phase with rising progesterone preparing for potential pregnancy.",
    typicalDays: "Days 15-28 (varies with cycle length)",
    emotional: [
      "Increasing need for security and nesting",
      "Potential premenstrual mood changes",
      "Heightened intuition and self-reflection",
      "May experience anxiety or irritability",
      "Stronger emotional responses",
    ],
    physical: [
      "Breast tenderness (progesterone effects)",
      "Food cravings and increased appetite",
      "Water retention and bloating",
      "Fatigue as progesterone rises",
      "Sleep disturbances",
      "Possible PMS symptoms",
    ],
    partnerTips: [
      "Create a nurturing home environment",
      "Be patient with mood changes",
      "Help with practical tasks and planning",
      "Provide emotional reassurance",
      "Prepare comforting foods",
      "Respect need for alone time when needed",
      "Offer gentle affection and support",
      "Help manage PMS symptoms if they occur",
    ],
    color: "#3b82f6",
    emoji: "🌙",
    hormonalProfile: "Progesterone dominant, estrogen declining",
    fertilityWindow: "Low fertility (unless pregnancy occurred)",
    commonSymptoms: [
      "breast tenderness",
      "mood changes",
      "fatigue",
      "cravings",
    ],
    selfCareTips: [
      "rest",
      "comfort foods",
      "stress management",
      "gentle exercise",
    ],
    partnerCareCategory: "support",
  },
};

export const getPhaseByDay = (
  cycleDay: number,
  cycleLength: number = 28,
): CyclePhase => {
  // Adjust phase boundaries based on cycle length
  const menstrualEnd = Math.min(7, Math.floor(cycleLength * 0.25));
  const follicularEnd = Math.min(14, Math.floor(cycleLength * 0.5));
  const ovulationStart = Math.max(13, Math.floor(cycleLength * 0.46));
  const ovulationEnd = Math.min(17, Math.floor(cycleLength * 0.6));

  if (cycleDay <= menstrualEnd) return "menstrual";
  if (cycleDay <= follicularEnd) return "follicular";
  if (cycleDay >= ovulationStart && cycleDay <= ovulationEnd)
    return "ovulation";
  return "luteal";
};

export const getCycleDay = (
  startDate: Date,
  currentDate: Date,
  cycleLength: number = 28,
): number => {
  const diffTime = Math.abs(currentDate.getTime() - startDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return (((diffDays % cycleLength) + cycleLength) % cycleLength) + 1;
};
