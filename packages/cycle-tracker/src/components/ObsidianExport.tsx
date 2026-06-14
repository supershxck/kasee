'use client';

import { useState } from 'react';
import { ObsidianExporter } from '@/lib/obsidianExport';

export default function ObsidianExport() {
  const [exportFormat, setExportFormat] = useState<'all' | 'daily' | 'weekly' | 'monthly' | 'advice' | 'charts'>('all');
  const [copied, setCopied] = useState<string | null>(null);

  const handleExport = () => {
    // Get data from localStorage
    const savedNotes = JSON.parse(localStorage.getItem('cycle-notes') || '[]');
    const exporter = new ObsidianExporter();
    exporter.addCycleData(savedNotes);
    
    const exportData = exporter.generateFullExport();
    
    let content = '';
    let filename = '';
    
    switch (exportFormat) {
      case 'daily':
        content = exportData.dailyNotes;
        filename = 'daily-cycle-notes.md';
        break;
      case 'weekly':
        content = exportData.weeklySummary;
        filename = 'weekly-cycle-summary.md';
        break;
      case 'monthly':
        content = exportData.monthlyReport;
        filename = 'monthly-cycle-report.md';
        break;
      case 'advice':
        content = exportData.phaseAdvice;
        filename = 'phase-relationship-guide.md';
        break;
      case 'charts':
        content = exportData.dataCharts;
        filename = 'cycle-data-visualization.md';
        break;
      default:
        content = `# Complete Cycle Companion Export\n\n` +
                  `Generated: ${new Date().toLocaleString()}\n\n` +
                  `---\n\n` +
                  `## Daily Notes\n\n${exportData.dailyNotes}\n\n` +
                  `---\n\n` +
                  `## Weekly Summary\n\n${exportData.weeklySummary}\n\n` +
                  `---\n\n` +
                  `## Monthly Report\n\n${exportData.monthlyReport}\n\n` +
                  `---\n\n` +
                  `## Phase Advice\n\n${exportData.phaseAdvice}\n\n` +
                  `---\n\n` +
                  `## Data Charts\n\n${exportData.dataCharts}\n\n` +
                  `---\n\n` +
                  `## Relationship Guide\n\n${exportData.relationshipGuide}`;
        filename = 'complete-cycle-companion.md';
    }
    
    // Create and download file
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Copy to clipboard
    navigator.clipboard.writeText(content).then(() => {
      setCopied(filename);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const formats = [
    { 
      id: 'all', 
      name: 'Complete Export', 
      description: 'All data in one comprehensive file',
      icon: '📚'
    },
    { 
      id: 'daily', 
      name: 'Daily Notes', 
      description: 'Day-by-day observations and insights',
      icon: '📝'
    },
    { 
      id: 'weekly', 
      name: 'Weekly Summary', 
      description: 'Weekly patterns and trends',
      icon: '📅'
    },
    { 
      id: 'monthly', 
      name: 'Monthly Report', 
      description: 'Monthly analysis and statistics',
      icon: '📊'
    },
    { 
      id: 'advice', 
      name: 'Phase Guide', 
      description: 'Relationship advice by phase',
      icon: '💡'
    },
    { 
      id: 'charts', 
      name: 'Data Charts', 
      description: 'ASCII charts and visualizations',
      icon: '📈'
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6 flex items-center">
        <span className="mr-2">📄</span>
        Obsidian Integration
      </h3>

      <div className="mb-6">
        <p className="text-gray-600 mb-4">
          Export your cycle data as structured Markdown files perfect for Obsidian. 
          Each format includes insights, advice, and visualizations tailored for deeper understanding.
        </p>
        
        <div className="bg-blue-50 p-4 rounded-lg mb-4">
          <h4 className="font-semibold text-blue-800 mb-2">🔗 How to Use with Obsidian</h4>
          <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
            <li>Export your desired format using the options below</li>
            <li>Save the .md file to your Obsidian vault</li>
            <li>The file will automatically link with other cycle notes</li>
            <li>Use Obsidian's graph view to see connections between phases, moods, and activities</li>
            <li>Search across all cycle data using Obsidian's powerful search</li>
          </ol>
        </div>
      </div>

      {/* Export Format Selection */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Choose Export Format:</h4>
        <div className="grid md:grid-cols-2 gap-3">
          {formats.map(format => (
            <button
              key={format.id}
              onClick={() => setExportFormat(format.id as any)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                exportFormat === format.id
                  ? 'border-pink-500 bg-pink-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex items-center mb-2">
                <span className="text-2xl mr-3">{format.icon}</span>
                <div className="font-medium">{format.name}</div>
              </div>
              <div className="text-sm text-gray-600">{format.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Export Button */}
      <div className="text-center">
        <button
          onClick={handleExport}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all font-semibold shadow-lg text-lg"
        >
          Export to Obsidian 📄
        </button>
        
        {copied && (
          <div className="mt-3 text-green-600 font-medium animate-pulse">
            ✅ Copied {copied} to clipboard!
          </div>
        )}
      </div>

      {/* Sample Content Preview */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold mb-2">📋 What You'll Get:</h4>
        <div className="text-sm text-gray-700 space-y-2">
          {exportFormat === 'all' && (
            <>
              <div>• 📝 Daily observations with phase context</div>
              <div>• 📅 Weekly summaries and patterns</div>
              <div>• 📊 Monthly reports and statistics</div>
              <div>• 💡 Phase-specific relationship advice</div>
              <div>• 📈 ASCII data visualizations</div>
              <div>• 🌙 Lunar cycle correlations</div>
            </>
          )}
          {exportFormat === 'daily' && (
            <>
              <div>• 🗓️ Day-by-day entries with timestamps</div>
              <div>• 🌸 Current cycle phase and moon phase</div>
              <div>• 💭 Personal observations and notes</div>
              <div>• 💕 Daily partner support tips</div>
            </>
          )}
          {exportFormat === 'advice' && (
            <>
              <div>• 🌸 Detailed phase-by-phase guidance</div>
              <div>• 💕 Specific partner support strategies</div>
              <div>• 🎯 Optimal timing for different activities</div>
              <div>• 🚨 Emotional support red flags</div>
            </>
          )}
          {exportFormat === 'charts' && (
            <>
              <div>• 📊 Mood charts by cycle phase</div>
              <div>• ⚡ Energy level visualizations</div>
              <div>• 📈 Phase distribution charts</div>
              <div>• 📅 Monthly trend analysis</div>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <h4 className="font-semibold text-purple-800 mb-2">💡 Pro Tips for Obsidian</h4>
        <ul className="text-sm text-purple-700 space-y-1">
          <li>• Use tags like #menstrual, #follicular, #ovulation, #luteal to organize notes</li>
          <li>• Create MOCs (Maps of Content) for different phases</li>
          <li>• Link daily notes to phase advice for context</li>
          <li>• Use Dataview plugin to query cycle data dynamically</li>
          <li>• Create templates for quick daily entries</li>
        </ul>
      </div>
    </div>
  );
}
