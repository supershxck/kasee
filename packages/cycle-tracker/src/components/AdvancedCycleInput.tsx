"use client";

import { useState, useEffect } from "react";
import {
  format,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
} from "date-fns";

interface CycleEntry {
  id: string;
  startDate: Date;
  endDate?: Date;
  cycleLength?: number;
  notes?: string;
}

interface AdvancedCycleInputProps {
  onCyclesComplete: (cycles: CycleEntry[]) => void;
  onSkip: () => void;
}

export default function AdvancedCycleInput({
  onCyclesComplete,
  onSkip,
}: AdvancedCycleInputProps) {
  const [step, setStep] = useState<"intro" | "method" | "calendar" | "review">(
    "intro",
  );
  const [inputMethod, setInputMethod] = useState<"calendar" | "manual">(
    "calendar",
  );
  const [cycles, setCycles] = useState<CycleEntry[]>([]);
  const [currentCycle, setCurrentCycle] = useState<Partial<CycleEntry>>({});
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  // Generate calendar dates for the current month
  const calendarDays = eachDayOfInterval({
    start: startOfMonth(calendarMonth),
    end: endOfMonth(calendarMonth),
  });

  const handleDateClick = (date: Date) => {
    if (selectedDates.some((selected) => isSameDay(selected, date))) {
      // Remove date if already selected
      setSelectedDates((prev) =>
        prev.filter((selected) => !isSameDay(selected, date)),
      );
    } else {
      // Add date to selection
      setSelectedDates((prev) =>
        [...prev, date].sort((a, b) => a.getTime() - b.getTime()),
      );
    }
  };

  const convertDatesToCycles = () => {
    const newCycles: CycleEntry[] = [];
    for (let i = 0; i < selectedDates.length - 1; i++) {
      const startDate = selectedDates[i];
      const endDate = selectedDates[i + 1];
      const cycleLength = Math.round(
        (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      newCycles.push({
        id: `cycle-${i + 1}`,
        startDate,
        endDate,
        cycleLength,
        notes: `Cycle ${i + 1}`,
      });
    }
    return newCycles;
  };

  const addManualCycle = () => {
    if (currentCycle.startDate) {
      const newCycle: CycleEntry = {
        id: `cycle-${cycles.length + 1}`,
        startDate: currentCycle.startDate,
        endDate: currentCycle.endDate,
        cycleLength: currentCycle.cycleLength,
        notes: currentCycle.notes || `Cycle ${cycles.length + 1}`,
      };
      setCycles((prev) => [...prev, newCycle]);
      setCurrentCycle({});
    }
  };

  const removeCycle = (id: string) => {
    setCycles((prev) => prev.filter((cycle) => cycle.id !== id));
  };

  const completeSetup = () => {
    const finalCycles =
      inputMethod === "calendar" ? convertDatesToCycles() : cycles;
    onCyclesComplete(finalCycles);
  };

  const getAverageCycleLength = () => {
    const lengths = cycles
      .filter((c) => c.cycleLength)
      .map((c) => c.cycleLength!);
    if (lengths.length === 0) return null;
    return Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          📅 Advanced Cycle Setup
        </h2>
        <p className="text-gray-600">
          Enter your past cycles for more accurate predictions and personalized
          insights
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-4">
          {["intro", "method", "calendar", "review"].map((stepName, index) => (
            <div key={stepName} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === stepName
                    ? "bg-pink-500 text-white"
                    : ["intro", "method", "calendar", "review"].indexOf(step) >
                        index
                      ? "bg-green-500 text-white"
                      : "bg-gray-200 text-gray-500"
                }`}
              >
                {index + 1}
              </div>
              {index < 3 && (
                <div
                  className={`w-12 h-0.5 mx-2 ${
                    ["intro", "method", "calendar", "review"].indexOf(step) >
                    index
                      ? "bg-green-500"
                      : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      {step === "intro" && (
        <div className="text-center space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">
              Why Past Cycles Matter
            </h3>
            <div className="text-blue-700 space-y-2 text-sm">
              <p>
                📊 <strong>Accurate Predictions:</strong> Historical data
                improves future cycle predictions by up to 85%
              </p>
              <p>
                🎯 <strong>Personalized Insights:</strong> Discover your unique
                patterns and irregularities
              </p>
              <p>
                💡 <strong>Better Planning:</strong> Anticipate changes and plan
                activities with confidence
              </p>
              <p>
                🔬 <strong>Health Tracking:</strong> Monitor cycle regularity
                and detect potential concerns
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => setStep("method")}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-6 rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all font-semibold shadow-lg"
            >
              Continue Setup 💕
            </button>
            <button
              onClick={onSkip}
              className="bg-gray-100 text-gray-700 py-4 px-6 rounded-lg hover:bg-gray-200 transition-all font-medium"
            >
              Skip for Now ➡️
            </button>
          </div>
        </div>
      )}

      {step === "method" && (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-center mb-6">
            How would you like to enter your cycles?
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => {
                setInputMethod("calendar");
                setStep("calendar");
              }}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                inputMethod === "calendar"
                  ? "border-pink-500 bg-pink-50"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">📅</span>
                <div>
                  <h4 className="font-semibold">Visual Calendar</h4>
                  <p className="text-sm text-gray-600">
                    Click dates on a calendar
                  </p>
                </div>
              </div>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Intuitive visual interface</li>
                <li>• Automatic cycle length calculation</li>
                <li>• Great for regular cycles</li>
                <li>• Quick setup (3-6 months)</li>
              </ul>
            </button>

            <button
              onClick={() => {
                setInputMethod("manual");
                setStep("calendar");
              }}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                inputMethod === "manual"
                  ? "border-pink-500 bg-pink-50"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">📝</span>
                <div>
                  <h4 className="font-semibold">Manual Entry</h4>
                  <p className="text-sm text-gray-600">Enter dates manually</p>
                </div>
              </div>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Detailed cycle information</li>
                <li>• Add notes and symptoms</li>
                <li>• Perfect for irregular cycles</li>
                <li>• More comprehensive tracking</li>
              </ul>
            </button>
          </div>
        </div>
      )}

      {step === "calendar" && inputMethod === "calendar" && (
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">
              Select Your Period Start Dates
            </h3>
            <p className="text-gray-600 mb-6">
              Click on the first day of each period for the last 3-6 months.
              We'll calculate the rest automatically.
            </p>
          </div>

          {/* Month Navigation */}
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => setCalendarMonth((prev) => subMonths(prev, 1))}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              ← Previous
            </button>
            <h4 className="font-semibold">
              {format(calendarMonth, "MMMM yyyy")}
            </h4>
            <button
              onClick={() => setCalendarMonth((prev) => subMonths(prev, -1))}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              Next →
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 mb-6">
            {/* Header row */}
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (dayName) => (
                <div
                  key={dayName}
                  className="text-center font-semibold text-gray-600 py-2"
                >
                  {dayName}
                </div>
              ),
            )}
            {/* Calendar days */}
            {calendarDays.map((day: Date) => {
              const isSelected = selectedDates.some((selected) =>
                isSameDay(selected, day),
              );
              const isToday = isSameDay(day, new Date());

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => handleDateClick(day)}
                  className={`h-10 w-10 rounded-full text-sm transition-all ${
                    isSelected
                      ? "bg-pink-500 text-white shadow-lg"
                      : isToday
                        ? "bg-blue-100 text-blue-600 border-2 border-blue-300"
                        : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {format(day, "d")}
                </button>
              );
            })}
          </div>

          {/* Selected Dates Summary */}
          {selectedDates.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">
                Selected Period Start Dates:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedDates.map((date, index) => (
                  <span
                    key={index}
                    className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm"
                  >
                    {format(date, "MMM d, yyyy")}
                  </span>
                ))}
              </div>
              {selectedDates.length > 1 && (
                <p className="text-sm text-gray-600 mt-2">
                  This will create {selectedDates.length - 1} cycle records
                </p>
              )}
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={() => setStep("method")}
              className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep("review")}
              disabled={selectedDates.length < 2}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 px-6 rounded-lg hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Review Cycles →
            </button>
          </div>
        </div>
      )}

      {step === "calendar" && inputMethod === "manual" && (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-center mb-6">
            Add Cycle Details
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Period Start Date *
              </label>
              <input
                type="date"
                value={
                  currentCycle.startDate
                    ? format(currentCycle.startDate, "yyyy-MM-dd")
                    : ""
                }
                onChange={(e) =>
                  setCurrentCycle((prev) => ({
                    ...prev,
                    startDate: e.target.value
                      ? new Date(e.target.value)
                      : undefined,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                aria-label="Period start date"
                placeholder="Select period start date"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Next Period Start Date
              </label>
              <input
                type="date"
                value={
                  currentCycle.endDate
                    ? format(currentCycle.endDate, "yyyy-MM-dd")
                    : ""
                }
                onChange={(e) =>
                  setCurrentCycle((prev) => ({
                    ...prev,
                    endDate: e.target.value
                      ? new Date(e.target.value)
                      : undefined,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                aria-label="Next period start date"
                placeholder="Select next period start date"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes (optional)
            </label>
            <textarea
              value={currentCycle.notes || ""}
              onChange={(e) =>
                setCurrentCycle((prev) => ({
                  ...prev,
                  notes: e.target.value,
                }))
              }
              placeholder="Any notes about this cycle (symptoms, irregularities, etc.)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none h-20"
            />
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setStep("method")}
              className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200"
            >
              ← Back
            </button>
            <button
              onClick={addManualCycle}
              disabled={!currentCycle.startDate}
              className="bg-green-500 text-white py-3 px-6 rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Cycle +
            </button>
          </div>

          {/* Added Cycles */}
          {cycles.length > 0 && (
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Added Cycles:</h4>
              <div className="space-y-2">
                {cycles.map((cycle) => (
                  <div
                    key={cycle.id}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <span className="font-medium">
                        {format(cycle.startDate, "MMM d, yyyy")}
                      </span>
                      {cycle.endDate && (
                        <span className="text-gray-600 ml-2">
                          → {format(cycle.endDate, "MMM d, yyyy")}(
                          {cycle.cycleLength} days)
                        </span>
                      )}
                      {cycle.notes && (
                        <div className="text-sm text-gray-600 mt-1">
                          {cycle.notes}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => removeCycle(cycle.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStep("review")}
                className="w-full mt-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 px-6 rounded-lg hover:from-pink-600 hover:to-purple-600"
              >
                Review {cycles.length} Cycles →
              </button>
            </div>
          )}
        </div>
      )}

      {step === "review" && (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-center mb-6">
            Review Your Cycle Data
          </h3>

          {(() => {
            const finalCycles =
              inputMethod === "calendar" ? convertDatesToCycles() : cycles;
            const avgLength = getAverageCycleLength();

            return (
              <>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-2xl mb-1">📊</div>
                    <div className="text-lg font-bold text-blue-600">
                      {finalCycles.length}
                    </div>
                    <div className="text-sm text-blue-700">Cycles Recorded</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <div className="text-2xl mb-1">📏</div>
                    <div className="text-lg font-bold text-green-600">
                      {avgLength ? `${avgLength} days` : "N/A"}
                    </div>
                    <div className="text-sm text-green-700">Average Length</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg text-center">
                    <div className="text-2xl mb-1">📅</div>
                    <div className="text-lg font-bold text-purple-600">
                      {finalCycles.length > 0
                        ? format(
                            finalCycles[finalCycles.length - 1].startDate,
                            "MMM yyyy",
                          )
                        : "N/A"}
                    </div>
                    <div className="text-sm text-purple-700">Most Recent</div>
                  </div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    🎯 Prediction Accuracy Improvement
                  </h4>
                  <p className="text-yellow-700 text-sm">
                    With {finalCycles.length} cycles of historical data, your
                    future predictions will be{" "}
                    {finalCycles.length >= 3
                      ? "highly accurate"
                      : finalCycles.length >= 2
                        ? "moderately accurate"
                        : "somewhat accurate"}
                    .
                    {avgLength &&
                      ` Based on your ${avgLength}-day average cycle.`}
                  </p>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setStep("calendar")}
                    className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200"
                  >
                    ← Edit Cycles
                  </button>
                  <button
                    onClick={completeSetup}
                    className="bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 px-6 rounded-lg hover:from-pink-600 hover:to-purple-600 font-semibold"
                  >
                    Complete Setup 💕
                  </button>
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
