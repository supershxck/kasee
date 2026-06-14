"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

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

export default function CategoryPage() {
  const params = useParams();
  const categoryName = params.name as string;
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({
    name: "",
    quantity: 1,
    price: "",
    notes: "",
  });

  const fetchItems = useCallback(async () => {
    try {
      const res = await fetch(`/api/categories/${categoryName}/items`);
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Failed to fetch items", error);
    } finally {
      setLoading(false);
    }
  }, [categoryName]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const addItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("addItem called with", newItem);
    if (!newItem.name.trim()) {
      alert("Please enter a name");
      return;
    }
    try {
      const attributes = { price: newItem.price };
      const res = await fetch(`/api/categories/${categoryName}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newItem.name,
          quantity: newItem.quantity,
          attributes,
          notes: newItem.notes,
        }),
      });
      console.log("API response status:", res.status);
      if (res.ok) {
        alert("Item added successfully");
        setNewItem({ name: "", quantity: 1, price: "", notes: "" });
        fetchItems();
      } else {
        const errorData = await res.json();
        console.error("API error:", errorData);
        alert("Failed to add item: " + (errorData.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Failed to add item", error);
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    try {
      const res = await fetch(`/api/categories/${categoryName}/items/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchItems();
      }
    } catch (error) {
      console.error("Failed to delete item", error);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800 mr-4">
            ← Back
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Category: {categoryName}
          </h1>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
          <form onSubmit={addItem} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) =>
                  setNewItem({ ...newItem, name: e.target.value })
                }
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
                placeholder="Item name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Quantity
              </label>
              <input
                type="number"
                value={newItem.quantity}
                onChange={(e) =>
                  setNewItem({
                    ...newItem,
                    quantity: parseInt(e.target.value) || 1,
                  })
                }
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                min="1"
                placeholder="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Price
              </label>
              <input
                type="text"
                value={newItem.price}
                onChange={(e) =>
                  setNewItem({ ...newItem, price: e.target.value })
                }
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., $19.99"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Notes
              </label>
              <textarea
                value={newItem.notes}
                onChange={(e) =>
                  setNewItem({ ...newItem, notes: e.target.value })
                }
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                rows={3}
                placeholder="Additional notes..."
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Add Item
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Items</h2>
          {items.length === 0 ? (
            <p className="text-gray-500">No items yet. Add one above!</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="border border-gray-200 rounded-md p-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium">{item.name}</h3>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                      {(item.attributes as { price?: string })?.price && (
                        <p className="text-gray-600">
                          Price:{" "}
                          {(item.attributes as { price?: string })?.price}
                        </p>
                      )}
                      {item.notes && (
                        <p className="text-gray-600 mt-2">{item.notes}</p>
                      )}
                    </div>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
