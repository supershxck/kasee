'use client'

import { useState, useEffect } from 'react'
import { Bar } from 'react-chartjs-2'
import Link from 'next/link'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export default function VizPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/items')
      const data = await res.json()
      setItems(data)
    } catch (error) {
      console.error('Failed to fetch items', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="p-8">Loading...</div>

  // Group items by category and count
  const categoryCounts = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1
    return acc
  }, {})

  const data = {
    labels: Object.keys(categoryCounts),
    datasets: [
      {
        label: 'Number of Items',
        data: Object.values(categoryCounts),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Items per Category',
      },
    },
  }

  // For clothes, group by color if available
  const clothesItems = items.filter(item => item.category === 'Clothes')
  const colorCounts = clothesItems.reduce((acc, item) => {
    const color = item.attributes?.color || 'Unknown'
    acc[color] = (acc[color] || 0) + 1
    return acc
  }, {})

  const colorData = {
    labels: Object.keys(colorCounts),
    datasets: [
      {
        label: 'Number of Clothes',
        data: Object.values(colorCounts),
        backgroundColor: 'rgba(153, 102, 255, 0.6)',
        borderColor: 'rgba(153, 102, 255, 1)',
        borderWidth: 1,
      },
    ],
  }

  const colorOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Clothes by Color',
      },
    },
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800 mr-4">← Back</Link>
          <h1 className="text-3xl font-bold text-gray-900">Data Visualization</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Bar data={data} options={options} />
          </div>

          {clothesItems.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Bar data={colorData} options={colorOptions} />
            </div>
          )}
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Item Summary</h2>
          <p>Total items: {items.length}</p>
          <p>Categories: {Object.keys(categoryCounts).length}</p>
          {clothesItems.length > 0 && <p>Clothes colors: {Object.keys(colorCounts).length}</p>}
        </div>
      </div>
    </div>
  )
}
