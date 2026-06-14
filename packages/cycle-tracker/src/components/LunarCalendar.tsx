'use client';

import { useState, useEffect } from 'react';
import { getLunarCalendar, getMoonPhase, LunarDay } from '@/lib/lunarCycle';

interface LunarCalendarProps {
  cycleStartDate: Date | null;
}

export default function LunarCalendar({ cycleStartDate }: LunarCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [lunarDays, setLunarDays] = useState<LunarDay[]>([]);

  useEffect(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const calendar = getLunarCalendar(firstDay, daysInMonth);
    setLunarDays(calendar);
  }, [currentMonth]);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];
    const today = new Date();

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-20"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const lunarDay = lunarDays.find(ld => 
        ld.date.getDate() === day && 
        ld.date.getMonth() === currentMonth.getMonth()
      );
      const isToday = date.toDateString() === today.toDateString();
      
      days.push(
        <div
          key={day}
          className={`h-20 p-2 border rounded-lg transition-all ${
            isToday ? 'ring-2 ring-pink-500 border-pink-300' : 'border-gray-200'
          } hover:shadow-md cursor-pointer`}
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <span className={`text-sm font-medium ${isToday ? 'text-pink-600' : 'text-gray-700'}`}>
                {day}
              </span>
              {lunarDay && (
                <span className="text-2xl">{lunarDay.moonPhase.emoji}</span>
              )}
            </div>
            {lunarDay && (
              <div className="text-xs text-gray-600">
                <div className="truncate">{lunarDay.moonPhase.name}</div>
                <div>{lunarDay.moonPhase.cycleDay}d</div>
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

  const todayMoonPhase = getMoonPhase(new Date());

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold flex items-center">
          <span className="mr-2">🌙</span>
          Lunar Calendar
        </h3>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-3xl mb-1">{todayMoonPhase.emoji}</div>
            <div className="text-sm font-medium">{todayMoonPhase.name}</div>
            <div className="text-xs text-gray-600">{todayMoonPhase.illumination.toFixed(1)}% illuminated</div>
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

      {/* Moon Phase Legend */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-lg">🌑</span>
          <span className="text-xs">New Moon</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-lg">🌓</span>
          <span className="text-xs">First Quarter</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-lg">🌕</span>
          <span className="text-xs">Full Moon</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-lg">🌗</span>
          <span className="text-xs">Last Quarter</span>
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
          <strong>💫 Lunar Connection:</strong> Many women find their cycles sync with lunar phases. 
          Track correlations between menstrual cycles and moon phases to discover natural patterns.
        </p>
      </div>
    </div>
  );
}
