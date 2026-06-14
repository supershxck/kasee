'use client';

import { useState, useEffect } from 'react';
import { storage } from '@/lib/storage';

interface CycleData {
  date: string;
  phase: string;
  mood: number;
  energy: number;
  notes: string;
}

export default function DataVisualization() {
  const [cycleData, setCycleData] = useState<CycleData[]>([]);
  const [viewMode, setViewMode] = useState<'mood' | 'energy' | 'phases'>('mood');

  useEffect(() => {
    const notes = storage.getNotes();
    const processedData: CycleData[] = notes.map(note => ({
      date: note.date,
      phase: note.phase,
      mood: Math.random() * 10, // Placeholder - would come from actual data
      energy: Math.random() * 10, // Placeholder - would come from actual data
      notes: note.note
    }));
    setCycleData(processedData);
  }, []);

  const getPhaseColor = (phase: string) => {
    const colors = {
      menstrual: '#ef4444',
      follicular: '#22c55e',
      ovulation: '#f59e0b',
      luteal: '#3b82f6'
    };
    return colors[phase as keyof typeof colors] || '#gray';
  };

  const getAverageByPhase = (data: CycleData[], metric: 'mood' | 'energy') => {
    const phaseData = {
      menstrual: [] as number[],
      follicular: [] as number[],
      ovulation: [] as number[],
      luteal: [] as number[]
    };

    data.forEach(item => {
      if (phaseData[item.phase as keyof typeof phaseData]) {
        phaseData[item.phase as keyof typeof phaseData].push(item[metric]);
      }
    });

    return Object.entries(phaseData).map(([phase, values]) => ({
      phase,
      average: values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0,
      count: values.length
    }));
  };

  const renderMoodChart = () => {
    const phaseAverages = getAverageByPhase(cycleData, 'mood');
    const maxAverage = Math.max(...phaseAverages.map(p => p.average));

    return (
      <div className="space-y-4">
        <h4 className="font-semibold">Average Mood by Phase</h4>
        <div className="space-y-2">
          {phaseAverages.map(({ phase, average, count }) => (
            <div key={phase} className="flex items-center space-x-3">
              <div className="w-24 text-sm font-medium capitalize">{phase}</div>
              <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(average / maxAverage) * 100}%`,
                    backgroundColor: getPhaseColor(phase)
                  }}
                />
              </div>
              <div className="text-sm text-gray-600">
                {average.toFixed(1)} ({count} days)
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderEnergyChart = () => {
    const phaseAverages = getAverageByPhase(cycleData, 'energy');
    const maxAverage = Math.max(...phaseAverages.map(p => p.average));

    return (
      <div className="space-y-4">
        <h4 className="font-semibold">Average Energy by Phase</h4>
        <div className="space-y-2">
          {phaseAverages.map(({ phase, average, count }) => (
            <div key={phase} className="flex items-center space-x-3">
              <div className="w-24 text-sm font-medium capitalize">{phase}</div>
              <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(average / maxAverage) * 100}%`,
                    backgroundColor: getPhaseColor(phase)
                  }}
                />
              </div>
              <div className="text-sm text-gray-600">
                {average.toFixed(1)} ({count} days)
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPhaseDistribution = () => {
    const phaseCounts = cycleData.reduce((acc, item) => {
      acc[item.phase] = (acc[item.phase] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const total = Object.values(phaseCounts).reduce((a, b) => a + b, 0);

    return (
      <div className="space-y-4">
        <h4 className="font-semibold">Phase Distribution</h4>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(phaseCounts).map(([phase, count]) => (
            <div key={phase} className="text-center p-4 rounded-lg" style={{ backgroundColor: getPhaseColor(phase) + '20' }}>
              <div className="text-2xl font-bold mb-2" style={{ color: getPhaseColor(phase) }}>
                {count}
              </div>
              <div className="text-sm font-medium capitalize">{phase}</div>
              <div className="text-xs text-gray-600">
                {((count / total) * 100).toFixed(1)}% of observations
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6 flex items-center">
        <span className="mr-2">📊</span>
        Cycle Analytics & Insights
      </h3>

      {cycleData.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-4">📈</div>
          <p>
            Start taking notes to see your cycle patterns and insights here
          </p>
        </div>
      ) : (
        <>
          {/* View Mode Selector */}
          <div className="flex space-x-2 mb-6">
            <button
              onClick={() => setViewMode('mood')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'mood'
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Mood Analysis
            </button>
            <button
              onClick={() => setViewMode('energy')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'energy'
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Energy Levels
            </button>
            <button
              onClick={() => setViewMode('phases')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'phases'
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Phase Distribution
            </button>
          </div>

          {/* Charts */}
          <div className="min-h-[300px]">
            {viewMode === 'mood' && renderMoodChart()}
            {viewMode === 'energy' && renderEnergyChart()}
            {viewMode === 'phases' && renderPhaseDistribution()}
          </div>

          {/* Summary Stats */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">📋 Summary</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-blue-600 font-medium">Total Observations</div>
                <div className="text-lg font-bold text-blue-800">{cycleData.length}</div>
              </div>
              <div>
                <div className="text-blue-600 font-medium">Most Observed Phase</div>
                <div className="text-lg font-bold text-blue-800 capitalize">
                  {Object.entries(
                    cycleData.reduce((acc, item) => {
                      acc[item.phase] = (acc[item.phase] || 0) + 1;
                      return acc;
                    }, {} as Record<string, number>)
                  ).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'}
                </div>
              </div>
              <div>
                <div className="text-blue-600 font-medium">Avg Mood</div>
                <div className="text-lg font-bold text-blue-800">
                  {(cycleData.reduce((sum, item) => sum + item.mood, 0) / cycleData.length).toFixed(1)}
                </div>
              </div>
              <div>
                <div className="text-blue-600 font-medium">Avg Energy</div>
                <div className="text-lg font-bold text-blue-800">
                  {(cycleData.reduce((sum, item) => sum + item.energy, 0) / cycleData.length).toFixed(1)}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
