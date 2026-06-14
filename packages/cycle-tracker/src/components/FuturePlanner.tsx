"use client";

import { useState, useEffect } from "react";
import { CyclePhase } from "@/types/cycle";
import {
  predictFutureCycle,
  getUpcomingPhaseChanges,
  getBestDatesForActivities,
} from "@/lib/prediction";
import { phaseInformation } from "@/lib/phaseData";

interface FuturePlannerProps {
  cycleStartDate: Date | null;
}

export default function FuturePlanner({ cycleStartDate }: FuturePlannerProps) {
  const [prediction, setPrediction] = useState<any>(null);
  const [selectedActivity, setSelectedActivity] = useState<
    "romantic" | "social" | "energetic" | "relaxing"
  >("romantic");

  useEffect(() => {
    if (cycleStartDate) {
      const pred = predictFutureCycle(cycleStartDate);
      setPrediction(pred);
    }
  }, [cycleStartDate]);

  if (!cycleStartDate || !prediction) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">🔮 Future Planning</h3>
        <div className="text-center py-8 text-gray-500">
          Start a cycle to unlock future planning features
        </div>
      </div>
    );
  }

  const upcomingChanges = getUpcomingPhaseChanges(prediction);
  const bestDates = getBestDatesForActivities(prediction, selectedActivity);

  const getPhaseIcon = (phase: CyclePhase) => {
    const icons = {
      menstrual: "🌹",
      follicular: "🌱",
      ovulation: "✨",
      luteal: "🌙",
    };
    return icons[phase];
  };

  const getActivityIcon = (
    type: "romantic" | "social" | "energetic" | "relaxing",
  ) => {
    const icons = {
      romantic: "💕",
      social: "👥",
      energetic: "⚡",
      relaxing: "🧘",
    };
    return icons[type];
  };

  const daysUntilNextPeriod = Math.floor(
    (prediction.nextPeriod.getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24),
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6">🔮 Plan Ahead</h3>

      {/* Key Dates */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-pink-800">Next Period</p>
              <p className="text-lg font-bold text-pink-600">
                {prediction.nextPeriod.toLocaleDateString()}
              </p>
              <p className="text-sm text-pink-600">
                {daysUntilNextPeriod > 0
                  ? `${daysUntilNextPeriod} days away`
                  : "Expected today"}
              </p>
            </div>
            <div className="text-3xl">🌹</div>
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-800">
                Next Ovulation
              </p>
              <p className="text-lg font-bold text-yellow-600">
                {prediction.nextOvulation.toLocaleDateString()}
              </p>
              <p className="text-sm text-yellow-600">
                Peak energy & connection time
              </p>
            </div>
            <div className="text-3xl">✨</div>
          </div>
        </div>
      </div>

      {/* Upcoming Phase Changes */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">🔄 Upcoming Phase Changes</h4>
        <div className="space-y-2">
          {upcomingChanges.map((change, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{getPhaseIcon(change.phase)}</span>
                <div>
                  <p className="font-medium">
                    {phaseInformation[change.phase].name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {change.date.toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-700">
                  {change.daysUntil === 0
                    ? "Today"
                    : change.daysUntil === 1
                      ? "Tomorrow"
                      : `${change.daysUntil} days`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Planning */}
      <div>
        <h4 className="font-semibold mb-3">📅 Best Dates for Activities</h4>

        <div className="flex space-x-2 mb-4">
          {(["romantic", "social", "energetic", "relaxing"] as const).map(
            (type) => (
              <button
                key={type}
                onClick={() => setSelectedActivity(type)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedActivity === type
                    ? "bg-pink-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {getActivityIcon(type)}{" "}
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ),
          )}
        </div>

        <div className="space-y-2">
          {bestDates.map((date, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-pink-50 rounded-lg"
            >
              <div>
                <p className="font-medium">
                  {date.date.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="text-sm text-gray-600">
                  {phaseInformation[date.phase].name} • Day {date.cycleDay}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-pink-600">
                  {date.daysUntil === 0
                    ? "Today"
                    : date.daysUntil === 1
                      ? "Tomorrow"
                      : `${date.daysUntil} days`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <h4 className="font-semibold text-purple-800 mb-2">💡 Planning Tips</h4>
        <ul className="text-sm text-purple-700 space-y-1">
          <li>• Plan romantic dates during ovulation for peak connection</li>
          <li>• Schedule important conversations for the follicular phase</li>
          <li>• Plan cozy activities during the luteal phase</li>
          <li>• Be extra supportive during the menstrual phase</li>
        </ul>
      </div>
    </div>
  );
}
