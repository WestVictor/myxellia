"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { chartData } from "../data";

export default function MultiBarChart() {
  return (
    <div className="w-full h-64 text-[#919191] text-xs">
      <ResponsiveContainer width="100%" height="100%" className="">
        <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="seriesA" fill="#2563eb" />  
          <Bar dataKey="seriesB" fill="#dc2626" /> 
          <Bar dataKey="seriesC" fill="#16a34a" />  
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
