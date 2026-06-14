'use client';

import { useState } from 'react';
import { phaseInformation, CyclePhase } from '@/lib/phaseData';
import { getMoonPhase } from '@/lib/lunarCycle';

interface CategorizedAdviceProps {
  currentPhase: CyclePhase | null;
  cycleDay: number;
  cycleLength: number;
}

interface AdviceCategory {
  title: string;
  icon: string;
  color: string;
  items: string[];
  priority: 'high' | 'medium' | 'low';
}

export default function CategorizedAdvice({ currentPhase, cycleDay, cycleLength }: CategorizedAdviceProps) {
  const [activeCategory, setActiveCategory] = useState<string>('emotional');

  if (!currentPhase) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">💡 Personalized Advice</h3>
        <p className="text-gray-600">Start tracking to receive personalized advice for each phase.</p>
      </div>
    );
  }

  const phase = phaseInformation[currentPhase];
  const moonPhase = getMoonPhase(new Date());

  const getCategorizedAdvice = (): Record<string, AdviceCategory> => {
    return {
      emotional: {
        title: 'Emotional Support',
        icon: '💝',
        color: 'bg-pink-50 border-pink-200',
        priority: 'high',
        items: [
          'Listen without trying to "fix" emotional experiences',
          'Validate feelings: "It\'s normal to feel this way during this phase"',
          'Offer presence and comfort through touch or proximity',
          'Respect emotional boundaries and mood fluctuations',
          'Celebrate emotional strengths unique to this phase'
        ]
      },
      physical: {
        title: 'Physical Care',
        icon: '🌸',
        color: 'bg-green-50 border-green-200',
        priority: phase.partnerCareCategory === 'comfort' ? 'high' : 'medium',
        items: [
          'Help with practical tasks to reduce physical burden',
          'Prepare nourishing foods and comfort items',
          'Support healthy sleep and rest routines',
          'Assist with symptom management (heating pads, etc.)',
          'Encourage gentle movement when appropriate'
        ]
      },
      practical: {
        title: 'Daily Support',
        icon: '🏠',
        color: 'bg-blue-50 border-blue-200',
        priority: 'medium',
        items: [
          'Take over household responsibilities during low-energy times',
          'Plan and prepare meals ahead of time',
          'Help organize and maintain home environment',
          'Support work-life balance and boundaries',
          'Assist with scheduling and planning tasks'
        ]
      },
      intimacy: {
        title: 'Intimacy & Connection',
        icon: '❤️',
        color: 'bg-red-50 border-red-200',
        priority: phase.partnerCareCategory === 'celebration' ? 'high' : 'low',
        items: [
          'Respect changing intimacy needs and preferences',
          'Communicate openly about comfort and desires',
          'Focus on non-sexual intimacy when appropriate',
          'Celebrate peak energy times for deeper connection',
          'Be patient and understanding of fluctuating libido'
        ]
      },
      communication: {
        title: 'Communication Tips',
        icon: '💬',
        color: 'bg-purple-50 border-purple-200',
        priority: 'high',
        items: [
          'Use "I" statements: "I notice you seem tired today"',
          'Ask open-ended questions about her experience',
          'Listen more than you speak during emotional times',
          'Express appreciation for her strength and resilience',
          'Share how you\'re learning and growing together'
        ]
      },
      selfCare: {
        title: 'Encourage Self-Care',
        icon: '🧘',
        color: 'bg-indigo-50 border-indigo-200',
        priority: 'medium',
        items: [
          'Support her self-care routines and boundaries',
          'Encourage healthy habits gently',
          'Respect alone time and personal space needs',
          'Celebrate small acts of self-kindness',
          'Learn about her preferred self-care practices'
        ]
      }
    };
  };

  const adviceCategories = getCategorizedAdvice();
  const currentCategory = adviceCategories[activeCategory];

  const getPhaseSpecificAdvice = (): string[] => {
    const phaseSpecific: Record<CyclePhase, string[]> = {
      menstrual: [
        'This is a time of deep rest and renewal - prioritize comfort over productivity',
        'Emotional sensitivity is heightened - approach with extra gentleness',
        'Physical discomfort may affect mood - focus on symptom relief',
        'She may need more space and quiet time than usual'
      ],
      follicular: [
        'Energy is rising - great time for new projects and social activities',
        'Creativity and communication are peaking - engage in meaningful conversations',
        'Confidence is building - support her ideas and initiatives',
        'Social connections feel more fulfilling now'
      ],
      ovulation: [
        'Peak energy and charisma - celebrate her radiance',
        'Communication is clearest - use this time for important discussions',
        'Physical and emotional connection feels most fulfilling',
        'She may feel most confident and outgoing'
      ],
      luteal: [
        'Focus on creating security and comfort in your shared space',
        'Be patient with premenstrual changes if they occur',
        'Practical support becomes especially meaningful',
        'Emotional needs may shift toward nesting and security'
      ]
    };

    return phaseSpecific[currentPhase] || [];
  };

  const getLunarCorrelationAdvice = (): string[] => {
    const correlations: Record<string, string[]> = {
      'New Moon': [
        'New Moon often aligns with menstruation - focus on rest and renewal',
        'This lunar phase may amplify introspective feelings',
        'Consider this a time for quiet reflection together'
      ],
      'Full Moon': [
        'Full Moon may enhance emotional intensity and energy',
        'Communication might feel more profound during this time',
        'Consider planning special moments during Full Moon phases'
      ],
      'Waxing': [
        'Growing Moon phases often correlate with rising energy',
        'This may be a good time for planning and new beginnings',
        'Creative and social activities often feel more fulfilling'
      ],
      'Waning': [
        'Waning Moon phases often bring reflective, winding-down energy',
        'Focus on completion, rest, and preparing for renewal',
        'Gentle, nurturing activities may feel most supportive'
      ]
    };

    // Determine moon phase category
    if (moonPhase.name.includes('New')) return correlations['New Moon'];
    if (moonPhase.name.includes('Full')) return correlations['Full Moon'];
    if (moonPhase.name.includes('Waxing') || moonPhase.name.includes('Crescent') || moonPhase.name.includes('Gibbous')) return correlations['Waxing'];
    return correlations['Waning'];
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6 flex items-center">
        <span className="mr-2">💡</span>
        Personalized Partner Guide
      </h3>

      {/* Phase Context */}
      <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
        <div className="flex items-center mb-2">
          <span className="text-2xl mr-2">{phase.emoji}</span>
          <h4 className="font-semibold">{phase.name} - Day {cycleDay}</h4>
        </div>
        <p className="text-sm text-gray-700 mb-3">{phase.description}</p>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="font-medium">Hormones:</span> {phase.hormonalProfile}
          </div>
          <div>
            <span className="font-medium">Fertility:</span> {phase.fertilityWindow}
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {Object.entries(adviceCategories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
                activeCategory === key
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-1">{category.icon}</span>
              {category.title}
              {category.priority === 'high' && (
                <span className="ml-1 text-xs opacity-75">★</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Category Content */}
      <div className={`p-4 rounded-lg border-2 mb-6 ${currentCategory.color}`}>
        <h4 className="font-semibold mb-3 flex items-center">
          <span className="mr-2">{currentCategory.icon}</span>
          {currentCategory.title}
          {currentCategory.priority === 'high' && (
            <span className="ml-2 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
              Priority
            </span>
          )}
        </h4>
        <ul className="space-y-2">
          {currentCategory.items.map((item, index) => (
            <li key={index} className="flex items-start">
              <span className="text-pink-500 mr-2 mt-1">•</span>
              <span className="text-sm text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Phase-Specific Advice */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">🎯 Phase-Specific Guidance</h4>
        <div className="space-y-2">
          {getPhaseSpecificAdvice().map((advice, index) => (
            <div key={index} className="flex items-start p-2 bg-blue-50 rounded">
              <span className="text-blue-500 mr-2 mt-1">💡</span>
              <span className="text-sm text-blue-800">{advice}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Lunar Correlation */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 flex items-center">
          <span className="mr-2">🌙</span>
          Lunar Phase Insights
          <span className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded">
            {moonPhase.name} {moonPhase.emoji}
          </span>
        </h4>
        <div className="space-y-2">
          {getLunarCorrelationAdvice().map((advice, index) => (
            <div key={index} className="flex items-start p-2 bg-purple-50 rounded">
              <span className="text-purple-500 mr-2 mt-1">🌟</span>
              <span className="text-sm text-purple-800">{advice}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Research Note */}
      <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
        <h4 className="font-semibold text-yellow-800 mb-2">🧬 Research-Backed Insights</h4>
        <p className="text-sm text-yellow-700">
          This advice is based on hormonal science, cycle tracking research, and studies of
          menstrual-lunar correlations. Every person's experience is unique - use this as a
          guide while remaining attentive to her individual needs and preferences.
        </p>
      </div>
    </div>
  );
}
