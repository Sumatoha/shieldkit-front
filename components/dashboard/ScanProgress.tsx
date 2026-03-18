"use client";

import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { key: "clone", label: "Cloning repository" },
  { key: "scan", label: "Scanning files" },
  { key: "analyze", label: "Analyzing findings" },
  { key: "score", label: "Calculating score" },
];

interface ScanProgressProps {
  status: "pending" | "running" | "completed" | "failed";
  className?: string;
}

function getActiveStep(status: string): number {
  switch (status) {
    case "pending":
      return 0;
    case "running":
      return 1;
    case "completed":
      return 4;
    case "failed":
      return -1;
    default:
      return 0;
  }
}

export default function ScanProgress({ status, className }: ScanProgressProps) {
  const activeStep = getActiveStep(status);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {steps.map((step, i) => {
        const completed = i < activeStep;
        const active = i === activeStep;

        return (
          <motion.div
            key={step.key}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.15 }}
            className="flex items-center gap-2"
          >
            <div
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium border transition-colors",
                completed && "bg-brand-500 border-brand-500 text-white",
                active && "border-brand-500 text-brand-500 bg-brand-50",
                !completed && !active && "border-border text-ink3 bg-bg"
              )}
            >
              {completed ? (
                <Check size={14} />
              ) : active ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                i + 1
              )}
            </div>
            <span
              className={cn(
                "text-xs font-medium hidden sm:inline",
                completed || active ? "text-ink" : "text-ink3"
              )}
            >
              {step.label}
            </span>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "w-8 h-px",
                  completed ? "bg-brand-500" : "bg-border"
                )}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
