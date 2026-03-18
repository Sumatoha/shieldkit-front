"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface TrendLineProps {
  data: Array<{ date: string; score: number }>;
}

export default function TrendLine({ data }: TrendLineProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px] text-sm text-ink3">
        No scan history yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: "#A8A49C" }}
          tickLine={false}
          axisLine={{ stroke: "#E8E6E1" }}
          tickFormatter={(v: string) =>
            new Date(v).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          }
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fontSize: 11, fill: "#A8A49C" }}
          tickLine={false}
          axisLine={false}
          width={30}
        />
        <Tooltip
          contentStyle={{
            background: "#FFFFFF",
            border: "1px solid #E8E6E1",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          labelFormatter={(v) =>
            new Date(String(v)).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
            })
          }
        />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#0ABF86"
          strokeWidth={2}
          dot={{ r: 4, fill: "#0ABF86", stroke: "#FFFFFF", strokeWidth: 2 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
