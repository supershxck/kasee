"use client";

import { useState, useEffect } from "react";
import { Bar, Pie, Line } from "react-chartjs-2";
import Link from "next/link";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
);

interface Item {
  id: string;
  name: string;
  quantity: number;
  attributes: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  category: string;
  notes: string;
}

interface Category {
  name: string;
}

export default function DashboardTab() {
  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState("overview");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [itemsRes, categoriesRes] = await Promise.all([
        fetch("/api/items"),
        fetch("/api/categories"),
      ]);
      const itemsData = await itemsRes.json();
      const categoriesData = await categoriesRes.json();
      setItems(itemsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error("Failed to fetch data", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (categoryName: string) => {
    if (!confirm(`Delete category "${categoryName}" and all its items?`))
      return;
    try {
      const res = await fetch(`/api/categories/${categoryName}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchData();
        if (activeSubTab === categoryName) {
          setActiveSubTab("overview");
        }
      }
    } catch (error) {
      console.error("Failed to delete category", error);
    }
  };

  const subTabs = [
    { id: "overview", label: "Overview" },
    ...categories.map((cat) => ({ id: cat.name, label: cat.name })),
  ];

  if (loading) return <div>Loading...</div>;

  const totalItems = items.length;
  const totalCategories = categories.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  // Helper functions for different chart types
  const getCategoryPieData = (categoryItems: Item[]) => ({
    labels: categoryItems.map((item) => item.name),
    datasets: [
      {
        data: categoryItems.map((item) => item.quantity),
        backgroundColor: [
          "#3B82F6",
          "#10B981",
          "#F59E0B",
          "#EF4444",
          "#8B5CF6",
          "#EC4899",
          "#14B8A6",
          "#F97316",
          "#6366F1",
          "#84CC16",
        ],
      },
    ],
  });

  const getCategoryBarData = (categoryItems: Item[]) => ({
    labels: categoryItems.map((item) => item.name),
    datasets: [
      {
        label: "Quantity",
        data: categoryItems.map((item) => item.quantity),
        backgroundColor: "#3B82F6",
      },
    ],
  });

  const getCategoryLineData = (categoryItems: Item[]) => ({
    labels: categoryItems.map((item) => item.name),
    datasets: [
      {
        label: "Quantity Trend",
        data: categoryItems.map((item) => item.quantity),
        borderColor: "#10B981",
        backgroundColor: "#10B981",
        tension: 0.1,
      },
    ],
  });

  const getPieOptions = () => ({
    responsive: true,
    plugins: {
      legend: { position: "bottom" as const },
    },
  });

  const getBarOptions = () => ({
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true },
    },
  });

  return (
    <div>
      <div className="mb-8">
        <nav className="flex space-x-4 border-b border-gray-200 dark:border-gray-700">
          {subTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium ${
                activeSubTab === tab.id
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
        {activeSubTab === "overview" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {totalItems}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">Total Items</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {totalCategories}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">Categories</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {totalQuantity}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Total Quantity
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Link
                href="/categories"
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Manage Categories
              </Link>
              <Link
                href="/items"
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Manage Items
              </Link>
            </div>
          </div>
        )}

        {categories.map((category) => {
          const categoryItems = items.filter(
            (item) => item.category === category.name,
          );
          if (categoryItems.length === 0) return null;

          // Generate unique visualization based on category name
          const visualizationType = category.name.length % 3;
          const chartData =
            visualizationType === 0
              ? getCategoryPieData(categoryItems)
              : visualizationType === 1
                ? getCategoryBarData(categoryItems)
                : getCategoryLineData(categoryItems);

          const chartOptions =
            visualizationType === 0 ? getPieOptions() : getBarOptions();

          return (
            <div key={category.name}>
              {activeSubTab === category.name && (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {category.name} Analysis
                    </h3>
                    <button
                      onClick={() => deleteCategory(category.name)}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                    >
                      Delete Category
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {categoryItems.length}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">Items</p>
                    </div>
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {categoryItems.reduce(
                          (sum, item) => sum + item.quantity,
                          0,
                        )}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        Total Quantity
                      </p>
                    </div>
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        $
                        {categoryItems
                          .filter(
                            (item) =>
                              (item.attributes as { price?: string })?.price,
                          )
                          .reduce((sum, item) => {
                            const price = parseFloat(
                              (
                                item.attributes as { price?: string }
                              )?.price?.replace("$", "") || "0",
                            );
                            return sum + price * item.quantity;
                          }, 0)
                          .toFixed(2)}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        Total Value
                      </p>
                    </div>
                  </div>
                  {visualizationType === 0 && (
                    <Pie data={chartData} options={chartOptions} />
                  )}
                  {visualizationType === 1 && (
                    <Bar data={chartData} options={chartOptions} />
                  )}
                  {visualizationType === 2 && (
                    <Line data={chartData} options={chartOptions} />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
