import { CyclePhase } from '@/types/cycle';
import { phaseInformation } from '@/lib/phaseData';
import { getMoonPhase } from './lunarCycle';

interface CycleData {
  date: string;
  phase: CyclePhase;
  note: string;
  moonPhase: string;
  mood?: number;
  energy?: number;
}

interface ObsidianExport {
  dailyNotes: string;
  weeklySummary: string;
  monthlyReport: string;
  phaseAdvice: string;
  relationshipGuide: string;
  dataCharts: string;
}

export class ObsidianExporter {
  private cycleData: CycleData[] = [];

  addCycleData(data: CycleData[]) {
    this.cycleData = data;
  }

  generateDailyNotes(): string {
    let markdown = `# Daily Cycle Notes\n\n`;
    
    this.cycleData.forEach(entry => {
      const date = new Date(entry.date);
      const phaseInfo = phaseInformation[entry.phase];
      const moonPhase = getMoonPhase(date);
      
      markdown += `## ${date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\n\n`;
      markdown += `### 🌸 Cycle Phase: ${phaseInfo.name} (${entry.phase})\n`;
      markdown += `### 🌙 Moon Phase: ${moonPhase.name} ${moonPhase.emoji}\n\n`;
      
      if (entry.note) {
        markdown += `**Observations:**\n${entry.note}\n\n`;
      }
      
      markdown += `### 💡 Partner Support Tips\n`;
      markdown += phaseInfo.partnerTips.slice(0, 2).map(tip => `- ${tip}`).join('\n');
      markdown += `\n\n---\n\n`;
    });
    
    return markdown;
  }

  generateWeeklySummary(): string {
    const weeklyData = this.groupByWeek();
    let markdown = `# Weekly Cycle Summary\n\n`;
    
    Object.entries(weeklyData).forEach(([week, data]) => {
      markdown += `## Week of ${week}\n\n`;
      
      const phaseDistribution = this.getPhaseDistribution(data);
      markdown += `### Phase Distribution\n`;
      Object.entries(phaseDistribution).forEach(([phase, count]) => {
        const percentage = ((count / data.length) * 100).toFixed(1);
        markdown += `- ${phase}: ${count} days (${percentage}%)\n`;
      });
      
      const avgMood = this.calculateAverage(data, 'mood');
      const avgEnergy = this.calculateAverage(data, 'energy');
      
      markdown += `\n### Weekly Averages\n`;
      markdown += `- Average Mood: ${avgMood?.toFixed(1) || 'N/A'}/10\n`;
      markdown += `- Average Energy: ${avgEnergy?.toFixed(1) || 'N/A'}/10\n\n`;
      
      markdown += `### Key Insights\n`;
      markdown += this.generateWeeklyInsights(data);
      markdown += `\n\n---\n\n`;
    });
    
    return markdown;
  }

  generateMonthlyReport(): string {
    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    let markdown = `# Monthly Cycle Report - ${currentMonth}\n\n`;
    
    const monthData = this.cycleData.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate.getMonth() === new Date().getMonth() && 
             entryDate.getFullYear() === new Date().getFullYear();
    });

    if (monthData.length === 0) {
      markdown += `No data available for ${currentMonth}.\n`;
      return markdown;
    }

    markdown += `## Overview\n`;
    markdown += `- Total Days Tracked: ${monthData.length}\n`;
    markdown += `- Cycle Completion: ${Math.floor(monthData.length / 28)} cycles\n\n`;

    const phaseStats = this.getPhaseDistribution(monthData);
    markdown += `## Phase Analysis\n`;
    Object.entries(phaseStats).forEach(([phase, count]) => {
      const phaseInfo = phaseInformation[phase as CyclePhase];
      const percentage = ((count / monthData.length) * 100).toFixed(1);
      markdown += `### ${phaseInfo.name}\n`;
      markdown += `- Days: ${count} (${percentage}%)\n`;
      markdown += `- Characteristics: ${phaseInfo.emotional.slice(0, 2).join(', ')}\n`;
      markdown += `- Best Activities: ${phaseInfo.partnerTips.slice(0, 2).join(', ')}\n\n`;
    });

    markdown += `## Patterns & Trends\n`;
    markdown += this.generateMonthlyInsights(monthData);
    
    return markdown;
  }

  generatePhaseAdvice(): string {
    let markdown = `# Phase-Specific Relationship Guide\n\n`;
    
    Object.entries(phaseInformation).forEach(([phase, info]) => {
      markdown += `## ${info.name} (${phase})\n\n`;
      
      markdown += `### 🌸 When She's in This Phase\n`;
      markdown += `**Emotional Landscape:**\n`;
      info.emotional.forEach(emotion => {
        markdown += `- ${emotion}\n`;
      });
      
      markdown += `\n**Physical Experience:**\n`;
      info.physical.forEach(physical => {
        markdown += `- ${physical}\n`;
      });
      
      markdown += `\n### 💕 How to Be an Amazing Partner\n`;
      info.partnerTips.forEach((tip, index) => {
        markdown += `${index + 1}. ${tip}\n`;
      });
      
      markdown += `\n### 🎯 Perfect Timing For\n`;
      const activities = this.getPhaseActivities(phase);
      activities.forEach(activity => {
        markdown += `- ${activity}\n`;
      });
      
      markdown += `\n---\n\n`;
    });
    
    return markdown;
  }

  generateRelationshipGuide(): string {
    let markdown = `# Complete Relationship Guide: Understanding Her Cycle\n\n`;
    
    markdown += `## 🌟 The Big Picture\n`;
    markdown += `Understanding her menstrual cycle isn't just about tracking periods—it's about recognizing the natural rhythm that influences her energy, emotions, and needs. This knowledge helps you be a more supportive, intuitive partner.\n\n`;

    markdown += `## 📅 The Four Phases Explained\n\n`;
    Object.entries(phaseInformation).forEach(([phase, info]) => {
      markdown += `### ${info.emoji} ${info.name}\n`;
      markdown += `**When:** Days ${info.typicalDays}\n`;
      markdown += `**Vibe:** ${info.emotional.join(', ')}\n`;
      markdown += `**Your Mission:** ${info.partnerTips[0]}\n\n`;
    });

    markdown += `## 🌙 Lunar Connection\n`;
    markdown += `Many women notice their cycles align with lunar phases. Track both to discover her unique patterns.\n\n`;
    markdown += `- **New Moon 🌑**: Often coincides with menstruation - time for rest and reflection\n`;
    markdown += `- **Full Moon 🌕**: Often coincides with ovulation - peak energy and connection\n\n`;

    markdown += `## 💞 Daily Practices\n`;
    markdown += `### Every Day\n`;
    markdown += `- Ask "How are you feeling today?" and really listen\n`;
    markdown += `- Notice her energy levels and adjust plans accordingly\n`;
    markdown += `- Small gestures of care matter most\n\n`;

    markdown += `### Weekly Check-ins\n`;
    markdown += `- Review the week together: "What did you notice about your cycle this week?"\n`;
    markdown += `- Plan activities based on upcoming phase\n`;
    markdown += `- Celebrate small wins and navigate challenges together\n\n`;

    markdown += `## 🚨 Red Flags & When to Help More\n`;
    markdown += `- Severe mood swings that impact daily life\n`;
    markdown += `- Extreme pain that isn't managed with usual methods\n`;
    markdown += `- Depression symptoms that persist\n`;
    markdown += `- Always encourage professional medical help when needed\n\n`;

    markdown += `## 🎉 Celebrating the Cycle\n`;
    markdown += `Frame the cycle as a source of power and wisdom, not a burden:\n`;
    markdown += `- Celebrate her body's wisdom\n`;
    markdown += `- Honor her need for different kinds of support\n`;
    markdown += `- See each phase as offering unique gifts to your relationship\n\n`;

    markdown += `---\n\n*This guide evolves with your observations and experiences together.*\n`;
    
    return markdown;
  }

  generateDataCharts(): string {
    let markdown = `# Cycle Data Visualization\n\n`;
    
    markdown += `## Mood by Phase Chart\n`;
    markdown += `\`\`\`\n`;
    const phaseMoods = this.getPhaseAverages('mood');
    Object.entries(phaseMoods).forEach(([phase, avg]) => {
      const bar = '█'.repeat(Math.round(avg));
      markdown += `${phase.padEnd(12)} ${bar} ${avg.toFixed(1)}/10\n`;
    });
    markdown += `\`\`\`\n\n`;

    markdown += `## Energy by Phase Chart\n`;
    markdown += `\`\`\`\n`;
    const phaseEnergy = this.getPhaseAverages('energy');
    Object.entries(phaseEnergy).forEach(([phase, avg]) => {
      const bar = '█'.repeat(Math.round(avg));
      markdown += `${phase.padEnd(12)} ${bar} ${avg.toFixed(1)}/10\n`;
    });
    markdown += `\`\`\`\n\n`;

    markdown += `## Phase Distribution\n`;
    const distribution = this.getPhaseDistribution(this.cycleData);
    const total = this.cycleData.length;
    
    markdown += `\`\`\`\n`;
    Object.entries(distribution).forEach(([phase, count]) => {
      const percentage = ((count / total) * 100).toFixed(1);
      const bar = '█'.repeat(Math.round(percentage / 2));
      markdown += `${phase.padEnd(12)} ${bar} ${count} days (${percentage}%)\n`;
    });
    markdown += `\`\`\`\n\n`;

    markdown += `## Monthly Trends\n`;
    const monthlyData = this.groupByMonth();
    Object.entries(monthlyData).slice(-6).forEach(([month, data]) => {
      const avgMood = this.calculateAverage(data, 'mood');
      const avgEnergy = this.calculateAverage(data, 'energy');
      markdown += `${month}: Mood ${avgMood?.toFixed(1) || 'N/A'}, Energy ${avgEnergy?.toFixed(1) || 'N/A'}\n`;
    });
    
    return markdown;
  }

  generateFullExport(): ObsidianExport {
    return {
      dailyNotes: this.generateDailyNotes(),
      weeklySummary: this.generateWeeklySummary(),
      monthlyReport: this.generateMonthlyReport(),
      phaseAdvice: this.generatePhaseAdvice(),
      relationshipGuide: this.generateRelationshipGuide(),
      dataCharts: this.generateDataCharts()
    };
  }

  // Helper methods
  private groupByWeek(): Record<string, CycleData[]> {
    const weeks: Record<string, CycleData[]> = {};
    
    this.cycleData.forEach(entry => {
      const date = new Date(entry.date);
      const weekStart = new Date(date.setDate(date.getDate() - date.getDay()));
      const weekKey = weekStart.toLocaleDateString();
      
      if (!weeks[weekKey]) weeks[weekKey] = [];
      weeks[weekKey].push(entry);
    });
    
    return weeks;
  }

  private groupByMonth(): Record<string, CycleData[]> {
    const months: Record<string, CycleData[]> = {};
    
    this.cycleData.forEach(entry => {
      const date = new Date(entry.date);
      const monthKey = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
      
      if (!months[monthKey]) months[monthKey] = [];
      months[monthKey].push(entry);
    });
    
    return months;
  }

  private getPhaseDistribution(data: CycleData[]): Record<string, number> {
    return data.reduce((acc, entry) => {
      acc[entry.phase] = (acc[entry.phase] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }

  private getPhaseAverages(metric: 'mood' | 'energy'): Record<string, number> {
    const phaseData: Record<string, number[]> = {};
    
    this.cycleData.forEach(entry => {
      if (!phaseData[entry.phase]) phaseData[entry.phase] = [];
      if (entry[metric] !== undefined) {
        phaseData[entry.phase].push(entry[metric]);
      }
    });
    
    return Object.entries(phaseData).reduce((acc, [phase, values]) => {
      acc[phase] = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;
      return acc;
    }, {} as Record<string, number>);
  }

  private calculateAverage(data: CycleData[], metric: 'mood' | 'energy'): number | null {
    const values = data.map(entry => entry[metric]).filter(v => v !== undefined) as number[];
    return values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : null;
  }

  private generateWeeklyInsights(data: CycleData[]): string {
    const insights: string[] = [];
    
    const dominantPhase = this.getDominantPhase(data);
    if (dominantPhase) {
      insights.push(`- Primary phase this week: ${dominantPhase}`);
    }
    
    const avgMood = this.calculateAverage(data, 'mood');
    if (avgMood && avgMood > 7) {
      insights.push(`- High mood week - great time for social activities`);
    } else if (avgMood && avgMood < 4) {
      insights.push(`- Lower mood week - focus on comfort and support`);
    }
    
    return insights.join('\n');
  }

  private generateMonthlyInsights(data: CycleData[]): string {
    const insights: string[] = [];
    
    const phaseDistribution = this.getPhaseDistribution(data);
    const mostObserved = Object.entries(phaseDistribution)
      .sort(([,a], [,b]) => b - a)[0];
    
    if (mostObserved) {
      insights.push(`- Most observed phase: ${mostObserved[0]} (${mostObserved[1]} days)`);
    }
    
    return insights.join('\n');
  }

  private getDominantPhase(data: CycleData[]): string | null {
    const distribution = this.getPhaseDistribution(data);
    const entries = Object.entries(distribution);
    return entries.length > 0 ? entries.sort(([,a], [,b]) => b - a)[0][0] : null;
  }

  private getPhaseActivities(phase: string): string[] {
    const activities: Record<string, string[]> = {
      menstrual: [
        'Cozy movie nights at home',
        'Gentle massage and comfort',
        'Quiet conversations and deep listening',
        'Planning low-energy activities'
      ],
      follicular: [
        'Trying new restaurants or activities',
        'Creative projects together',
        'Social gatherings with friends',
        'Outdoor adventures and exercise'
      ],
      ovulation: [
        'Romantic date nights',
        'Deep conversations about future plans',
        'Physical intimacy and connection',
        'Making important decisions together'
      ],
      luteal: [
        'Home improvement projects',
        'Organizing and planning',
        'Cooking comforting meals together',
        'Reviewing goals and progress'
      ]
    };
    
    return activities[phase] || [];
  }
}
