'use client';

import { useState, useEffect } from 'react';
import { storage } from '@/lib/storage';
import { phaseInformation } from '@/lib/phaseData';

interface Note {
  date: string;
  note: string;
  phase: string;
}

export default function Insights() {
  const [insights, setInsights] = useState<string[]>([]);

  useEffect(() => {
    generateInsights();
  }, []);

  const generateInsights = () => {
    const notes = storage.getNotes();
    const insightsList: string[] = [];

    // Count notes by phase
    const phaseCounts: Record<string, number> = {};
    notes.forEach(note => {
      phaseCounts[note.phase] = (phaseCounts[note.phase] || 0) + 1;
    });

    // Generate insights based on patterns
    if (Object.keys(phaseCounts).length > 0) {
      const mostDocumentedPhase = Object.entries(phaseCounts)
        .sort(([,a], [,b]) => b - a)[0];
      
      if (mostDocumentedPhase) {
        insightsList.push(
          `You've documented ${mostDocumentedPhase[1]} observations during the ${mostDocumentedPhase[0]} phase. This shows great attention to detail!`
        );
      }
    }

    // Look for emotional patterns in notes
    const emotionalWords = ['happy', 'sad', 'energetic', 'tired', 'loving', 'anxious'];
    const emotionalPatterns: Record<string, number> = {};
    
    notes.forEach(note => {
      emotionalWords.forEach(word => {
        if (note.note.toLowerCase().includes(word)) {
          emotionalPatterns[word] = (emotionalPatterns[word] || 0) + 1;
        }
      });
    });

    if (Object.keys(emotionalPatterns).length > 0) {
      const dominantEmotion = Object.entries(emotionalPatterns)
        .sort(([,a], [,b]) => b - a)[0];
      
      if (dominantEmotion) {
        insightsList.push(
          `You've noticed "${dominantEmotion[0]}" appears ${dominantEmotion[1]} times in your observations.`
        );
      }
    }

    // General encouragement
    if (notes.length > 0) {
      insightsList.push(
        `You've recorded ${notes.length} observations. Each note helps you understand her better!`
      );
    }

    // Phase-specific insights
    Object.entries(phaseCounts).forEach(([phase, count]) => {
      if (count >= 3) {
        const phaseInfo = phaseInformation[phase as keyof typeof phaseInformation];
        insightsList.push(
          `During ${phaseInfo.name}, focus on: ${phaseInfo.partnerTips[0].toLowerCase()}`
        );
      }
    });

    if (insightsList.length === 0) {
      insightsList.push(
        'Start taking notes to unlock personalized insights about her patterns and needs.'
      );
    }

    setInsights(insightsList);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">💡 Your Insights</h3>
      
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 bg-pink-50 rounded-lg">
            <span className="text-pink-500 text-lg">✨</span>
            <p className="text-gray-700 text-sm">{insight}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <h4 className="font-semibold text-purple-800 mb-2">Remember</h4>
        <p className="text-purple-700 text-sm">
          Every cycle is unique. These insights are patterns you've observed, 
          not rules. Continue listening, observing, and communicating with love.
        </p>
      </div>
    </div>
  );
}
