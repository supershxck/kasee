"use client";

import DashboardTab from "./components/DashboardTab";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Asset Tracker
          </h1>
          <ThemeToggle />
        </div>

        <DashboardTab />
      </div>
    </div>
  );
}
