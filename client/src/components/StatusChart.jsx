import React from 'react'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

if (typeof window !== 'undefined' && ChartJS && ChartJS.register) {
  ChartJS.register(ArcElement, Tooltip, Legend)
}

const StatusChart = ({ breakdown = {} }) => {
  const labels = Object.keys(breakdown)
  const data = Object.values(breakdown)
  const colors = ['#60A5FA', '#34D399', '#FBBF24', '#F87171', '#C4B5FD']
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors.slice(0, labels.length),
        hoverOffset: 6,
      },
    ],
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-medium mb-3">Status distribution</h3>
      {labels.length === 0 ? (
        <div className="text-slate-600">No data</div>
      ) : (
        <div className="max-w-xs mx-auto">
          <Doughnut data={chartData} />
        </div>
      )}
    </div>
  )
}

export default StatusChart
