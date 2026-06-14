'use client';

import { useState } from 'react';
import { getPhaseByDay } from '@/lib/phaseData';
import { predictFutureCycle } from '@/lib/prediction';

interface EnhancedCalendarProps {
  cycleStartDate: Date | null;
}

export default function EnhancedCalendar({ cycleStartDate }: EnhancedCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState<'current' | 'future'>('future');

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getCycleInfoForDate = (date: Date): { cycleDay: number | null; phase: string | null; isFuture: boolean } => {
    if (!cycleStartDate) return { cycleDay: null, phase: null, isFuture: false };
    
    const today = new Date();
    const diffTime = date.getTime() - cycleStartDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const isFuture = date > today;
    
    // Use prediction for future dates
    if (isFuture) {
      const prediction = predictFutureCycle(cycleStartDate);
      const futurePhase = prediction.nextPhases.find(p => 
        p.date.toDateString() === date.toDateString()
      );
      
      if (futurePhase) {
        return {
          cycleDay: futurePhase.cycleDay,
          phase: futurePhase.phase,
          isFuture: true
        };
      }
    }
    
    if (diffDays >= 0 && diffDays < 28) {
      const cycleDay = diffDays + 1;
      const phase = getPhaseByDay(cycleDay);
      return { cycleDay, phase, isFuture: false };
    }
    
    return { cycleDay: null, phase: null, isFuture };
  };

  const getPhaseColor = (phase: string | null, isFuture: boolean): string => {
    if (!phase) return 'bg-gray-100';
    
    const opacity = isFuture ? 'opacity-60' : 'opacity-100';
    const colors = {
      menstrual: `bg-red-200 ${opacity}`,
      follicular: `bg-green-200 ${opacity}`,
      ovulation: `bg-yellow-200 ${opacity}`,
      luteal: `bg-blue-200 ${opacity}`
    };
    
    return colors[phase as keyof typeof colors] || 'bg-gray-100';
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];
    const today = new Date();

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-16"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const cycleInfo = getCycleInfoForDate(date);
      const isToday = date.toDateString() === today.toDateString();
      const isPast = date < today && !isToday;
      
      days.push(
        <div
          key={day}
          className={`h-16 p-2 rounded-lg border transition-all cursor-pointer hover:shadow-md ${
            isToday ? 'ring-2 ring-pink-500' : 'border-gray-200'
          } ${isPast ? 'opacity-50' : ''} ${getPhaseColor(cycleInfo.phase, cycleInfo.isFuture)}`}
        >
          <div className="flex flex-col h-full justify-between">
            <span className={`text-sm font-medium ${isToday ? 'text-pink-600' : 'text-gray-700'}`}>
              {day}
            </span>
            {cycleInfo.cycleDay && (
              <div className="text-xs">
                <div className="font-medium text-gray-700">Day {cycleInfo.cycleDay}</div>
                <div className="text-gray-600 capitalize truncate">
                  {cycleInfo.phase}
                </div>
              </div>
            )}
            {cycleInfo.isFuture && (
              <div className="text-xs text-purple-600 font-medium">
                Future
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction: number) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() + direction);
      return newMonth;
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">📅 Cycle Calendar</h3>
        <div className="flex items-center space-x-4">
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('current')}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                viewMode === 'current' 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Current
            </button>
            <button
              onClick={() => setViewMode('future')}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                viewMode === 'future' 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Future
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              ←
            </button>
            <span className="font-medium min-w-[120px] text-center">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </span>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {!cycleStartDate ? (
        <div className="text-center py-8 text-gray-500">
          Start a cycle to see the calendar view
        </div>
      ) : (
        <>
          {/* Enhanced Legend */}
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-200 rounded"></div>
              <span className="text-xs">Menstrual</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-200 rounded"></div>
              <span className="text-xs">Follicular</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-200 rounded"></div>
              <span className="text-xs">Ovulation</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-200 rounded"></div>
              <span className="text-xs">Luteal</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-200 opacity-60 rounded"></div>
              <span className="text-xs">Future (Predicted)</span>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
                {day}
              </div>
            ))}
            {renderCalendarDays()}
          </div>

          <div className="mt-4 p-3 bg-purple-50 rounded-lg">
            <p className="text-sm text-purple-700">
              <strong>💡 Tip:</strong> Future dates are based on typical cycle patterns. 
              Use these predictions to plan thoughtful activities and be prepared for phase changes.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
