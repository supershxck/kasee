'use client';

import { useState, useEffect } from 'react';
import { storage } from '@/lib/storage';

interface Note {
  date: string;
  note: string;
  phase: string;
}

export default function NotesList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    setNotes(storage.getNotes());
  }, []);

  const filteredNotes = filter === 'all' 
    ? notes 
    : notes.filter(note => note.phase === filter);

  const phases = ['all', 'menstrual', 'follicular', 'ovulation', 'luteal'];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Your Notes & Observations</h3>
      
      {/* Filter */}
      <div className="mb-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        >
          {phases.map(phase => (
            <option key={phase} value={phase}>
              {phase === 'all' ? 'All Phases' : phase.charAt(0).toUpperCase() + phase.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Notes List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredNotes.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No notes yet. Start observing and recording to build your understanding.
          </p>
        ) : (
          filteredNotes.map((note, index) => (
            <div key={index} className="border-l-4 border-pink-300 pl-4 py-2">
              <div className="flex justify-between items-start mb-1">
                <span className="text-sm font-medium text-gray-700">
                  {new Date(note.date).toLocaleDateString()}
                </span>
                <span className="text-xs px-2 py-1 bg-pink-100 text-pink-700 rounded-full">
                  {note.phase}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{note.note}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
