'use client';

import { useState } from 'react';
import { getPhaseByDay } from '@/lib/phaseData';

interface CalendarProps {
  cycleStartDate: Date | null;
}

export default function Calendar({ cycleStartDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getCycleDayForDate = (date: Date): number | null => {
    if (!cycleStartDate) return null;
    
    const diffTime = date.getTime() - cycleStartDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays >= 0 && diffDays < 28) {
      return diffDays + 1;
    }
    return null;
  };

  const getPhaseColor = (cycleDay: number | null): string => {
    if (!cycleDay) return 'bg-gray-100';
    
    const phase = getPhaseByDay(cycleDay);
    const colors = {
      menstrual: 'bg-red-200',
      follicular: 'bg-green-200',
      ovulation: 'bg-yellow-200',
      luteal: 'bg-blue-200'
    };
    
    return colors[phase];
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-12"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const cycleDay = getCycleDayForDate(date);
      const isToday = date.toDateString() === new Date().toDateString();
      
      days.push(
        <div
          key={day}
          className={`h-12 flex flex-col items-center justify-center rounded-lg border ${
            isToday ? 'ring-2 ring-pink-500' : 'border-gray-200'
          } ${getPhaseColor(cycleDay)} hover:shadow-md transition-shadow cursor-pointer`}
        >
          <span className={`text-sm font-medium ${isToday ? 'text-pink-600' : 'text-gray-700'}`}>
            {day}
          </span>
          {cycleDay && (
            <span className="text-xs text-gray-600">Day {cycleDay}</span>
          )}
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

      {!cycleStartDate ? (
        <div className="text-center py-8 text-gray-500">
          Start a cycle to see the calendar view
        </div>
      ) : (
        <>
          {/* Phase Legend */}
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-red-200 rounded"></div>
              <span className="text-xs">Menstrual</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-green-200 rounded"></div>
              <span className="text-xs">Follicular</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-yellow-200 rounded"></div>
              <span className="text-xs">Ovulation</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-blue-200 rounded"></div>
              <span className="text-xs">Luteal</span>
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
        </>
      )}
    </div>
  );
}
