"use client";

import { useState } from "react";
import Link from "next/link";
import CategoriesTab from "../components/CategoriesTab";
import ItemsTab from "../components/ItemsTab";
import ThemeToggle from "../components/ThemeToggle";

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState("categories");

  const tabs = [
    { id: "categories", label: "Categories" },
    { id: "items", label: "Items" },
  ];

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
              Manage Categories & Items
            </h1>
          </div>
          <ThemeToggle />
        </div>

        <div className="mb-8">
          <nav className="flex space-x-4 border-b border-gray-200 dark:border-gray-700">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium ${
                  activeTab === tab.id
                    ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div>
          {activeTab === "categories" && <CategoriesTab />}
          {activeTab === "items" && <ItemsTab />}
        </div>
      </div>
    </div>
  );
}
