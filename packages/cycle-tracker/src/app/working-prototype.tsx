"use client";

import { useState, useEffect } from "react";
import { CyclePhase } from "@/types/cycle";
import { phaseInformation, getPhaseByDay, getCycleDay } from "@/lib/phaseData";
import {
  analyzeCycleHistory,
  getCyclePredictionAccuracy,
} from "@/lib/cycleAnalysis";
import {
  getMoonPhase,
  getNextFullMoon,
  getNextNewMoon,
} from "@/lib/lunarCycle";
import LunarCalendar from "@/components/LunarCalendar";
import DataVisualization from "@/components/DataVisualization";
import AdvancedCycleInput from "@/components/AdvancedCycleInput";
import CategorizedAdvice from "@/components/CategorizedAdvice";
import ObsidianExport from "@/components/ObsidianExport";

export default function WorkingPrototype() {
  const [cycleStartDate, setCycleStartDate] = useState<Date | null>(null);
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [cycleHistory, setCycleHistory] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const [savedNotes, setSavedNotes] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<
    "overview" | "advice" | "lunar" | "analytics" | "export"
  >("overview");

  // Load saved data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("cycle-notes");
    if (saved) {
      setSavedNotes(JSON.parse(saved));
    }
    const savedCycle = localStorage.getItem("cycle-start");
    if (savedCycle) {
      setCycleStartDate(new Date(savedCycle));
    }
    const savedLength = localStorage.getItem("cycle-length");
    if (savedLength) {
      setCycleLength(parseInt(savedLength));
    }
    const savedHistory = localStorage.getItem("cycle-history");
    if (savedHistory) {
      setCycleHistory(JSON.parse(savedHistory));
    }
  }, []);

  const currentPhase = cycleStartDate
    ? getPhaseByDay(
        getCycleDay(cycleStartDate, currentDate, cycleLength),
        cycleLength,
      )
    : null;

  const phaseInfo = currentPhase ? phaseInformation[currentPhase] : null;
  const todayMoonPhase = getMoonPhase(currentDate);

  // Use cycle analysis for better predictions when historical data is available
  const cycleAnalysis =
    cycleHistory.length > 0 ? analyzeCycleHistory(cycleHistory) : null;
  const predictionAccuracy = cycleAnalysis
    ? getCyclePredictionAccuracy(cycleAnalysis)
    : "Basic accuracy";

  // Use analyzed cycle length if available, otherwise use the set length
  const analyzedCycleLength = cycleAnalysis
    ? cycleAnalysis.averageLength
    : cycleLength;

  const handleStartCycle = () => {
    const newStartDate = new Date();
    setCycleStartDate(newStartDate);
    localStorage.setItem("cycle-start", newStartDate.toISOString());
  };

  // Calculate days until next period using cycle analysis if available
  const daysUntilNextPeriod = (() => {
    if (!cycleStartDate) return null;

    if (cycleAnalysis && cycleAnalysis.nextPeriodPrediction.confidence > 50) {
      // Use analyzed prediction
      const predictedDate = cycleAnalysis.nextPeriodPrediction.date;
      return Math.ceil(
        (predictedDate.getTime() - currentDate.getTime()) /
          (1000 * 60 * 60 * 24),
      );
    } else {
      // Fallback to simple calculation
      const currentDay = getCycleDay(
        cycleStartDate,
        currentDate,
        analyzedCycleLength,
      );
      return analyzedCycleLength - currentDay + 1;
    }
  })();

  const handleSaveNote = () => {
    if (notes.trim() && currentPhase) {
      const newNote = {
        id: Date.now(),
        date: new Date().toISOString(),
        note: notes,
        phase: currentPhase,
        moonPhase: todayMoonPhase.name,
      };
      const updatedNotes = [...savedNotes, newNote];
      setSavedNotes(updatedNotes);
      localStorage.setItem("cycle-notes", JSON.stringify(updatedNotes));
      setNotes("");
    }
  };

  const nextFullMoon = getNextFullMoon(currentDate);
  const nextNewMoon = getNextNewMoon(currentDate);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            🌙 Cycle Companion 💕
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Track Her Rhythm, Understand the Moon, Deepen Your Connection
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1 flex space-x-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "overview"
                  ? "bg-pink-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              📊 Overview
            </button>
            <button
              onClick={() => setActiveTab("advice")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "advice"
                  ? "bg-pink-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              💡 Advice
            </button>
            <button
              onClick={() => setActiveTab("lunar")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "lunar"
                  ? "bg-pink-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              🌙 Lunar Calendar
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "analytics"
                  ? "bg-pink-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              📈 Analytics
            </button>
            <button
              onClick={() => setActiveTab("export")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "export"
                  ? "bg-pink-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              📄 Export
            </button>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Cycle Input Card */}
            {!cycleStartDate ? (
              <AdvancedCycleInput
                onCyclesComplete={(cycles) => {
                  if (cycles.length > 0) {
                    // Calculate average cycle length and set most recent cycle
                    const validCycles = cycles.filter((c) => c.cycleLength);
                    const avgLength =
                      validCycles.length > 0
                        ? Math.round(
                            validCycles.reduce(
                              (sum, c) => sum + c.cycleLength!,
                              0,
                            ) / validCycles.length,
                          )
                        : 28;

                    const mostRecentCycle = cycles.sort(
                      (a, b) => b.startDate.getTime() - a.startDate.getTime(),
                    )[0];

                    setCycleLength(avgLength);
                    setCycleStartDate(mostRecentCycle.startDate);
                    setCycleHistory(cycles);

                    // Save to localStorage
                    localStorage.setItem(
                      "cycle-start",
                      mostRecentCycle.startDate.toISOString(),
                    );
                    localStorage.setItem("cycle-length", avgLength.toString());
                    localStorage.setItem(
                      "cycle-history",
                      JSON.stringify(cycles),
                    );
                  }
                }}
                onSkip={() => {
                  // Use default setup
                  const today = new Date();
                  setCycleStartDate(today);
                  setCycleLength(28);
                  localStorage.setItem("cycle-start", today.toISOString());
                  localStorage.setItem("cycle-length", "28");
                }}
              />
            ) : (
              <>
                {/* Current Status Dashboard */}
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-center">
                      <div className="text-3xl mb-2">📅</div>
                      <div className="text-sm text-gray-600 mb-1">
                        Cycle Day
                      </div>
                      <div className="text-2xl font-bold text-pink-600">
                        {getCycleDay(cycleStartDate, currentDate, cycleLength)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-center">
                      <div className="text-3xl mb-2">
                        {currentPhase === "menstrual"
                          ? "🌹"
                          : currentPhase === "follicular"
                            ? "🌱"
                            : currentPhase === "ovulation"
                              ? "✨"
                              : "🌙"}
                      </div>
                      <div className="text-sm text-gray-600 mb-1">
                        Current Phase
                      </div>
                      <div
                        className={`text-lg font-bold px-3 py-1 rounded-lg inline-block ${
                          currentPhase === "menstrual"
                            ? "bg-red-100 text-red-700"
                            : currentPhase === "follicular"
                              ? "bg-green-100 text-green-700"
                              : currentPhase === "ovulation"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {phaseInfo?.name}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">
                      {currentPhase === "menstrual"
                        ? "🌹"
                        : currentPhase === "follicular"
                          ? "🌱"
                          : currentPhase === "ovulation"
                            ? "✨"
                            : "🌙"}
                    </div>
                    <div className="text-sm text-gray-600 mb-1">
                      Current Phase
                    </div>
                    <div
                      className={`text-lg font-bold px-3 py-1 rounded-lg inline-block ${
                        currentPhase === "menstrual"
                          ? "bg-red-100 text-red-700"
                          : currentPhase === "follicular"
                            ? "bg-green-100 text-green-700"
                            : currentPhase === "ovulation"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {phaseInfo?.name}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">📏</div>
                    <div className="text-sm text-gray-600 mb-1">
                      Cycle Length
                    </div>
                    <div className="text-2xl font-bold text-indigo-600">
                      {analyzedCycleLength} days
                    </div>
                    {cycleAnalysis && cycleHistory.length > 1 && (
                      <div className="text-xs text-gray-500 mt-1">
                        {cycleAnalysis.trend !== "stable" &&
                          `${cycleAnalysis.trend} trend`}
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">⏰</div>
                    <div className="text-sm text-gray-600 mb-1">
                      Next Period
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      {daysUntilNextPeriod !== null
                        ? `${daysUntilNextPeriod} days`
                        : "N/A"}
                    </div>
                    {cycleAnalysis && (
                      <div className="text-xs text-gray-500 mt-1">
                        {cycleAnalysis.confidenceLevel} confidence
                      </div>
                    )}
                  </div>
                </div>

                {/* Cycle History Summary */}
                {cycleHistory.length > 1 && cycleAnalysis && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3">
                      Your Cycle Patterns &amp; Insights
                    </h4>
                    <div className="grid md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="font-medium text-blue-700">
                          Cycles Tracked:
                        </span>
                        <div className="text-blue-800 font-bold">
                          {cycleAnalysis.statistics.totalCycles}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-blue-700">
                          Average Length:
                        </span>
                        <div className="text-blue-800 font-bold">
                          {cycleAnalysis.averageLength} days
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-blue-700">
                          Regularity:
                        </span>
                        <div className="text-blue-800 font-bold">
                          {cycleAnalysis.regularityScore}%
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-blue-700">
                          Prediction:
                        </span>
                        <div className="text-blue-800 font-bold capitalize">
                          {cycleAnalysis.confidenceLevel}
                        </div>
                      </div>
                    </div>

                    {/* Cycle Insights */}
                    {cycleAnalysis.insights.length > 0 && (
                      <div className="border-t border-blue-200 pt-3 mt-3">
                        <div className="text-xs text-blue-700 mb-2 font-medium">
                          Key Insights:
                        </div>
                        <ul className="text-xs text-blue-600 space-y-1">
                          {cycleAnalysis.insights
                            .slice(0, 2)
                            .map((insight, index) => (
                              <li key={index}>• {insight}</li>
                            ))}
                        </ul>
                      </div>
                    )}

                    {/* Cycle Statistics */}
                    <div className="border-t border-blue-200 pt-3 mt-3 grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-blue-700">Shortest:</span>
                        <span className="text-blue-800 font-medium ml-1">
                          {cycleAnalysis.statistics.shortestCycle}d
                        </span>
                      </div>
                      <div>
                        <span className="text-blue-700">Longest:</span>
                        <span className="text-blue-800 font-medium ml-1">
                          {cycleAnalysis.statistics.longestCycle}d
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Phase Information */}
                {phaseInfo && (
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <span className="text-3xl mr-3">
                        {currentPhase === "menstrual"
                          ? "🌹"
                          : currentPhase === "follicular"
                            ? "🌱"
                            : currentPhase === "ovulation"
                              ? "✨"
                              : "🌙"}
                      </span>
                      <h3
                        className={`text-xl font-semibold ${
                          currentPhase === "menstrual"
                            ? "text-red-600"
                            : currentPhase === "follicular"
                              ? "text-green-600"
                              : currentPhase === "ovulation"
                                ? "text-yellow-600"
                                : "text-blue-600"
                        }`}
                      >
                        {phaseInfo?.name} - Understanding Her Now
                      </h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <span className="mr-2">💭</span>
                          What She Might Be Feeling
                        </h4>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">
                              💖 Emotional:
                            </p>
                            <ul className="list-disc list-inside text-sm text-gray-600 ml-4 space-y-1">
                              {phaseInfo?.emotional.map((emotion, idx) => (
                                <li key={idx}>{emotion}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">
                              🌸 Physical:
                            </p>
                            <ul className="list-disc list-inside text-sm text-gray-600 ml-4 space-y-1">
                              {phaseInfo?.physical.map((physical, idx) => (
                                <li key={idx}>{physical}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <span className="mr-2">💝</span>
                          How You Can Support Her
                        </h4>
                        <div className="space-y-2">
                          {phaseInfo?.partnerTips.map((tip, idx) => (
                            <div
                              key={idx}
                              className="flex items-start space-x-2 p-2 bg-pink-50 rounded-lg"
                            >
                              <span className="text-pink-500 text-lg">💕</span>
                              <span className="text-sm text-gray-700">
                                {tip}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Daily Notes */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <span className="mr-2">📝</span>
                    Daily Observations
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    Record your observations, her mood, special moments, or
                    anything that helps you understand her better...
                  </p>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How is she feeling today? What did you notice? Any special moments?"
                    className="w-full p-3 border border-gray-300 rounded-lg resize-none h-24 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSaveNote}
                    className="mt-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all font-medium shadow-md"
                  >
                    Save Observation 💕
                  </button>
                </div>

                {/* Upcoming Events */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <span className="mr-2">🔮</span>
                    Upcoming Celestial Events
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-yellow-800">
                            Next Full Moon
                          </p>
                          <p className="text-yellow-700">
                            {nextFullMoon.toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-3xl">🌕</div>
                      </div>
                    </div>
                    <div className="p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-400">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-indigo-800">
                            Next New Moon
                          </p>
                          <p className="text-indigo-700">
                            {nextNewMoon.toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-3xl">🌑</div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Advice Tab */}
        {activeTab === "advice" && (
          <CategorizedAdvice
            currentPhase={currentPhase}
            cycleDay={
              cycleStartDate
                ? getCycleDay(cycleStartDate, currentDate, cycleLength)
                : 0
            }
            cycleLength={cycleLength}
          />
        )}

        {/* Lunar Calendar Tab */}
        {activeTab === "lunar" && (
          <LunarCalendar cycleStartDate={cycleStartDate} />
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && <DataVisualization />}

        {/* Export Tab */}
        {activeTab === "export" && <ObsidianExport />}
      </div>
    </div>
  );
}
