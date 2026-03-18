"use client";

import { gradeToColor, scoreToGrade } from "@/lib/utils";
import { motion } from "framer-motion";

interface ScoreCardProps {
  score: number;
  size?: number;
  label?: string;
}

export default function ScoreCard({ score, size = 120, label }: ScoreCardProps) {
  const grade = scoreToGrade(score);
  const color = gradeToColor(grade);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = score / 100;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative inline-flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E8E6E1"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference * (1 - progress) }}
            transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="score-font text-2xl text-ink">{score}</span>
          <span className="text-xs font-medium" style={{ color }}>
            {grade}
          </span>
        </div>
      </div>
      {label && <span className="text-xs text-ink3">{label}</span>}
    </div>
  );
}
