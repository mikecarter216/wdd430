"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from "recharts";

const data = [
  { country: "USA", population: 331000000 },
  { country: "India", population: 1380000000 },
  { country: "China", population: 1439000000 },
  { country: "Nigeria", population: 206000000 },
  { country: "Brazil", population: 213000000 },
];

export default function PopulationChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="country" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="population" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
