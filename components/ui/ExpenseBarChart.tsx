// components/ExpenseBarChart.tsx
'use client'

import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Dummy data for the bar graph
const data = [
  { name: 'Food', expenses: 8000 },
  { name: 'Rent', expenses: 15000 },
  { name: 'Utilities', expenses: 5000 },
  { name: 'Transport', expenses: 3000 },
  { name: 'Shopping', expenses: 5000 },
];

// Custom bar shape with bluish shadow
const CustomBar = (props: any) => {
  const { fill, x, y, width, height } = props;
  
  return (
    <g>
     
      {/* Main bar */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={fill}
        stroke="#9CA3AF"
        strokeWidth={1}
        rx={2}
      />
    </g>
  );
};

const ExpenseBarChart = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-gray-500">Loading chart...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px] shadow-xl shadow-blue-400/40 rounded-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
          <Bar dataKey="expenses" fill="#FFFFFF" maxBarSize={40} shape={<CustomBar />} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseBarChart;