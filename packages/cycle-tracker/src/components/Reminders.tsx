'use client';

import { useState, useEffect } from 'react';
import { Reminder } from '@/types/cycle';
import { phaseInformation } from '@/lib/phaseData';

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    generateDefaultReminders();
  }, []);

  const generateDefaultReminders = () => {
    const defaultReminders: Reminder[] = [
      {
        id: '1',
        type: 'phase_change',
        title: 'Phase Transition',
        message: 'Check in on how she\'s feeling as her cycle phase changes',
        scheduledDate: new Date(),
        isRead: false
      },
      {
        id: '2',
        type: 'note_prompt',
        title: 'Daily Observation',
        message: 'Take a moment to note her mood and energy today',
        scheduledDate: new Date(),
        isRead: false
      },
      {
        id: '3',
        type: 'check_in',
        title: 'Weekly Connection',
        message: 'Plan something special based on her current cycle phase',
        scheduledDate: new Date(),
        isRead: false
      }
    ];

    setReminders(defaultReminders);
  };

  const markAsRead = (id: string) => {
    setReminders(prev => 
      prev.map(r => r.id === id ? { ...r, isRead: true } : r)
    );
  };

  const unreadCount = reminders.filter(r => !r.isRead).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">
          ⏰ Reminders
          {unreadCount > 0 && (
            <span className="ml-2 px-2 py-1 bg-pink-500 text-white text-xs rounded-full">
              {unreadCount}
            </span>
          )}
        </h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-pink-500 hover:text-pink-600 text-sm"
        >
          {showForm ? 'Hide' : 'Add'} Reminder
        </button>
      </div>

      {showForm && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">
            Coming soon: Set custom reminders for important dates and phase changes
          </p>
        </div>
      )}

      <div className="space-y-3">
        {reminders.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No reminders set. Stay tuned for this feature!
          </p>
        ) : (
          reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`p-4 rounded-lg border-l-4 transition-all ${
                reminder.isRead 
                  ? 'bg-gray-50 border-gray-300 opacity-60' 
                  : 'bg-pink-50 border-pink-400'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 mb-1">
                    {reminder.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{reminder.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {reminder.type === 'phase_change' && '🔄'}
                    {reminder.type === 'note_prompt' && '📝'}
                    {reminder.type === 'check_in' && '💕'}
                    {' '}
                    {reminder.type.replace('_', ' ')}
                  </p>
                </div>
                {!reminder.isRead && (
                  <button
                    onClick={() => markAsRead(reminder.id)}
                    className="ml-3 px-3 py-1 bg-pink-500 text-white text-sm rounded hover:bg-pink-600"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">💡 Pro Tip</h4>
        <p className="text-blue-700 text-sm">
          Set reminders during phase transitions to provide extra care and attention 
          when she needs it most.
        </p>
      </div>
    </div>
  );
}
