"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { CATEGORY_CONFIG } from "@/lib/constants";

interface CategoryBreakdownProps {
  data: Record<string, number>;
}

export default function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  const chartData = Object.entries(data)
    .map(([key, value]) => ({
      name: CATEGORY_CONFIG[key]?.label ?? key,
      value,
      color: CATEGORY_CONFIG[key]?.color ?? "#6B7280",
    }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px] text-sm text-ink3">
        No findings
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData} layout="vertical" barSize={16}>
        <XAxis
          type="number"
          tick={{ fontSize: 11, fill: "#A8A49C" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fontSize: 11, fill: "#6B6962" }}
          tickLine={false}
          axisLine={false}
          width={90}
        />
        <Tooltip
          contentStyle={{
            background: "#FFFFFF",
            border: "1px solid #E8E6E1",
            borderRadius: "8px",
            fontSize: "12px",
          }}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]} fill="#0ABF86" />
      </BarChart>
    </ResponsiveContainer>
  );
}
