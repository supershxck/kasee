interface CycleEntry {
  id: string;
  startDate: Date;
  endDate?: Date;
  cycleLength?: number;
  notes?: string;
}

interface CycleAnalysis {
  averageLength: number;
  regularityScore: number; // 0-100, higher = more regular
  trend: 'stable' | 'increasing' | 'decreasing' | 'irregular';
  confidenceLevel: 'high' | 'medium' | 'low';
  nextPeriodPrediction: {
    date: Date;
    confidence: number;
    range: { min: Date; max: Date };
  };
  insights: string[];
  statistics: {
    totalCycles: number;
    shortestCycle: number;
    longestCycle: number;
    standardDeviation: number;
    medianLength: number;
  };
}

export class CycleAnalyzer {
  private cycles: CycleEntry[] = [];

  constructor(cycles: CycleEntry[]) {
    this.cycles = cycles.filter(c => c.cycleLength && c.cycleLength > 0).sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  }

  analyze(): CycleAnalysis {
    if (this.cycles.length === 0) {
      return this.createEmptyAnalysis();
    }

    const lengths = this.cycles.map(c => c.cycleLength!);
    const averageLength = this.calculateAverage(lengths);
    const regularityScore = this.calculateRegularityScore(lengths);
    const trend = this.detectTrend(lengths);
    const confidenceLevel = this.calculateConfidenceLevel(lengths.length, regularityScore);
    const nextPeriodPrediction = this.predictNextPeriod(averageLength, trend);
    const insights = this.generateInsights(lengths, trend, regularityScore);
    const statistics = this.calculateStatistics(lengths);

    return {
      averageLength: Math.round(averageLength),
      regularityScore,
      trend,
      confidenceLevel,
      nextPeriodPrediction,
      insights,
      statistics: {
        totalCycles: lengths.length,
        shortestCycle: Math.min(...lengths),
        longestCycle: Math.max(...lengths),
        standardDeviation: this.calculateStandardDeviation(lengths, averageLength),
        medianLength: this.calculateMedian(lengths)
      }
    };
  }

  private createEmptyAnalysis(): CycleAnalysis {
    const today = new Date();
    return {
      averageLength: 28,
      regularityScore: 0,
      trend: 'stable',
      confidenceLevel: 'low',
      nextPeriodPrediction: {
        date: new Date(today.getTime() + 28 * 24 * 60 * 60 * 1000),
        confidence: 0,
        range: { min: today, max: today }
      },
      insights: ['No historical data available yet'],
      statistics: {
        totalCycles: 0,
        shortestCycle: 0,
        longestCycle: 0,
        standardDeviation: 0,
        medianLength: 0
      }
    };
  }

  private calculateAverage(lengths: number[]): number {
    return lengths.reduce((sum, length) => sum + length, 0) / lengths.length;
  }

  private calculateRegularityScore(lengths: number[]): number {
    if (lengths.length < 2) return 0;

    const average = this.calculateAverage(lengths);
    const deviations = lengths.map(length => Math.abs(length - average));
    const avgDeviation = deviations.reduce((sum, dev) => sum + dev, 0) / deviations.length;

    // Convert deviation to regularity score (0-100)
    // Lower deviation = higher regularity
    const maxExpectedDeviation = 5; // 5 days is considered highly irregular
    const regularityScore = Math.max(0, 100 - (avgDeviation / maxExpectedDeviation) * 100);

    return Math.round(regularityScore);
  }

  private detectTrend(lengths: number[]): 'stable' | 'increasing' | 'decreasing' | 'irregular' {
    if (lengths.length < 3) return 'stable';

    // Calculate trend using linear regression slope
    const n = lengths.length;
    const sumX = (n * (n - 1)) / 2;
    const sumY = lengths.reduce((sum, length) => sum + length, 0);
    const sumXY = lengths.reduce((sum, length, index) => sum + length * index, 0);
    const sumXX = (n * (n - 1) * (2 * n - 1)) / 6;

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);

    const threshold = 0.5; // Minimum slope to detect trend

    if (Math.abs(slope) < threshold) return 'stable';
    if (slope > threshold) return 'increasing';
    if (slope < -threshold) return 'decreasing';

    return 'irregular';
  }

  private calculateConfidenceLevel(totalCycles: number, regularityScore: number): 'high' | 'medium' | 'low' {
    if (totalCycles >= 6 && regularityScore >= 80) return 'high';
    if (totalCycles >= 3 && regularityScore >= 60) return 'medium';
    return 'low';
  }

  private predictNextPeriod(averageLength: number, trend: string): CycleAnalysis['nextPeriodPrediction'] {
    if (this.cycles.length === 0) {
      const today = new Date();
      return {
        date: new Date(today.getTime() + averageLength * 24 * 60 * 60 * 1000),
        confidence: 0,
        range: { min: today, max: today }
      };
    }

    const lastCycle = this.cycles[this.cycles.length - 1];
    const lastStartDate = lastCycle.startDate;

    // Adjust prediction based on trend
    let adjustedLength = averageLength;
    if (trend === 'increasing') adjustedLength += 0.5;
    if (trend === 'decreasing') adjustedLength -= 0.5;

    const predictedDate = new Date(lastStartDate.getTime() + adjustedLength * 24 * 60 * 60 * 1000);

    // Calculate confidence and range
    const regularityScore = this.calculateRegularityScore(this.cycles.map(c => c.cycleLength!));
    const confidence = Math.min(100, regularityScore + (this.cycles.length * 10));

    // Range based on standard deviation
    const stdDev = this.calculateStandardDeviation(this.cycles.map(c => c.cycleLength!), averageLength);
    const rangeDays = Math.max(1, stdDev);

    const range = {
      min: new Date(predictedDate.getTime() - rangeDays * 24 * 60 * 60 * 1000),
      max: new Date(predictedDate.getTime() + rangeDays * 24 * 60 * 60 * 1000)
    };

    return {
      date: predictedDate,
      confidence,
      range
    };
  }

  private generateInsights(lengths: number[], trend: string, regularityScore: number): string[] {
    const insights: string[] = [];

    if (lengths.length >= 3) {
      if (regularityScore >= 80) {
        insights.push('Your cycles are highly regular - excellent for prediction accuracy!');
      } else if (regularityScore >= 60) {
        insights.push('Your cycles show moderate regularity with some natural variation.');
      } else {
        insights.push('Your cycles vary significantly - tracking more cycles will improve predictions.');
      }

      if (trend === 'increasing') {
        insights.push('Your cycle lengths are gradually increasing over time.');
      } else if (trend === 'decreasing') {
        insights.push('Your cycle lengths are gradually decreasing over time.');
      } else if (trend === 'stable') {
        insights.push('Your cycle lengths remain consistently stable.');
      }

      const average = this.calculateAverage(lengths);
      if (average < 25) {
        insights.push('Your cycles are shorter than average - consider consulting healthcare if concerned.');
      } else if (average > 35) {
        insights.push('Your cycles are longer than average - consider consulting healthcare if concerned.');
      }
    }

    if (lengths.length >= 6) {
      const stdDev = this.calculateStandardDeviation(lengths, this.calculateAverage(lengths));
      if (stdDev <= 2) {
        insights.push('Exceptionally regular cycles - you\'re in the top 10% of regularity!');
      } else if (stdDev <= 4) {
        insights.push('Very regular cycles - great for planning and predictability.');
      }
    }

    return insights;
  }

  private calculateStatistics(lengths: number[]): CycleAnalysis['statistics'] {
    const sorted = [...lengths].sort((a, b) => a - b);

    return {
      totalCycles: lengths.length,
      shortestCycle: sorted[0],
      longestCycle: sorted[sorted.length - 1],
      standardDeviation: this.calculateStandardDeviation(lengths, this.calculateAverage(lengths)),
      medianLength: this.calculateMedian(sorted)
    };
  }

  private calculateStandardDeviation(lengths: number[], mean: number): number {
    if (lengths.length < 2) return 0;

    const squaredDiffs = lengths.map(length => Math.pow(length - mean, 2));
    const avgSquaredDiff = squaredDiffs.reduce((sum, diff) => sum + diff, 0) / squaredDiffs.length;

    return Math.sqrt(avgSquaredDiff);
  }

  private calculateMedian(sortedLengths: number[]): number {
    const mid = Math.floor(sortedLengths.length / 2);
    return sortedLengths.length % 2 === 0
      ? (sortedLengths[mid - 1] + sortedLengths[mid]) / 2
      : sortedLengths[mid];
  }
}

// Utility functions for cycle analysis
export const analyzeCycleHistory = (cycles: CycleEntry[]): CycleAnalysis => {
  const analyzer = new CycleAnalyzer(cycles);
  return analyzer.analyze();
};

export const getCyclePredictionAccuracy = (analysis: CycleAnalysis): string => {
  const { confidenceLevel, regularityScore, statistics } = analysis;

  if (confidenceLevel === 'high') {
    return `High accuracy (${regularityScore}% regular, ${statistics.totalCycles} cycles tracked)`;
  } else if (confidenceLevel === 'medium') {
    return `Medium accuracy (${regularityScore}% regular, ${statistics.totalCycles} cycles tracked)`;
  } else {
    return `Basic accuracy (${statistics.totalCycles} cycles tracked - add more data for better predictions)`;
  }
};
