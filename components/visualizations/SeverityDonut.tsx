"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { SEVERITY_CONFIG, SEVERITY_ORDER, type Severity } from "@/lib/constants";

interface SeverityDonutProps {
  data: Record<Severity, number>;
}

export default function SeverityDonut({ data }: SeverityDonutProps) {
  const chartData = SEVERITY_ORDER.map((sev) => ({
    name: SEVERITY_CONFIG[sev].label,
    value: data[sev] ?? 0,
    color: SEVERITY_CONFIG[sev].color,
  })).filter((d) => d.value > 0);

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px] text-sm text-ink3">
        No findings
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={2}
          dataKey="value"
        >
          {chartData.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "#FFFFFF",
            border: "1px solid #E8E6E1",
            borderRadius: "8px",
            fontSize: "12px",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
