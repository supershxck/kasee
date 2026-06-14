"use client";

import Link from "next/link";
import ItemsTab from "../components/ItemsTab";
import ThemeToggle from "../components/ThemeToggle";

export default function ItemsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-2 inline-block"
            >
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Manage Items
            </h1>
          </div>
          <ThemeToggle />
        </div>

        <ItemsTab />
      </div>
    </div>
  );
}
