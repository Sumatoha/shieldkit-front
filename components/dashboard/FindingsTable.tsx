"use client";

import { useState } from "react";
import { useFindings } from "@/lib/hooks/useFindings";
import FindingCard from "./FindingCard";
import Skeleton from "@/components/shared/Skeleton";
import { SEVERITY_ORDER, SEVERITY_CONFIG, CATEGORY_CONFIG } from "@/lib/constants";
import type { Severity } from "@/lib/constants";
import type { FindingFilters } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FindingsTableProps {
  scanId: string;
  onFixPrompt: (findingId: string) => void;
}

export default function FindingsTable({ scanId, onFixPrompt }: FindingsTableProps) {
  const [filters, setFilters] = useState<FindingFilters>({});
  const { findings, total, isLoading } = useFindings(scanId, filters);

  function toggleSeverity(sev: Severity) {
    setFilters((prev) => ({
      ...prev,
      severity: prev.severity === sev ? undefined : sev,
    }));
  }

  function toggleCategory(cat: string) {
    setFilters((prev) => ({
      ...prev,
      category: prev.category === cat ? undefined : cat,
    }));
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {/* Severity filters */}
        {SEVERITY_ORDER.map((sev) => {
          const config = SEVERITY_CONFIG[sev];
          const active = filters.severity === sev;
          return (
            <button
              key={sev}
              onClick={() => toggleSeverity(sev)}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
                active
                  ? "border-current"
                  : "border-border text-ink3 hover:text-ink2 hover:border-ink3/30"
              )}
              style={active ? { color: config.color, borderColor: config.color, backgroundColor: `${config.color}10` } : undefined}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: config.color }}
              />
              {config.label}
            </button>
          );
        })}

        <div className="w-px h-6 bg-border self-center mx-1" />

        {/* Category filters */}
        {Object.entries(CATEGORY_CONFIG).map(([key, config]) => {
          const active = filters.category === key;
          return (
            <button
              key={key}
              onClick={() => toggleCategory(key)}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
                active
                  ? "border-current"
                  : "border-border text-ink3 hover:text-ink2 hover:border-ink3/30"
              )}
              style={active ? { color: config.color, borderColor: config.color, backgroundColor: `${config.color}10` } : undefined}
            >
              {config.label}
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <p className="text-xs text-ink3">{total} findings</p>

      {/* Findings list */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : findings.length === 0 ? (
        <p className="text-sm text-ink3 text-center py-12">
          No findings match the selected filters.
        </p>
      ) : (
        <div className="space-y-3">
          {findings.map((finding) => (
            <FindingCard
              key={finding.id}
              finding={finding}
              onFixPrompt={onFixPrompt}
            />
          ))}
        </div>
      )}
    </div>
  );
}
