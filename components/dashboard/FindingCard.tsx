"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import SeverityIcon from "@/components/icons/SeverityIcon";
import Badge from "@/components/shared/Badge";
import Button from "@/components/shared/Button";
import { SEVERITY_CONFIG, CATEGORY_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Finding } from "@/lib/types";

interface FindingCardProps {
  finding: Finding;
  onFixPrompt: (findingId: string) => void;
}

export default function FindingCard({ finding, onFixPrompt }: FindingCardProps) {
  const [expanded, setExpanded] = useState(false);
  const sevConfig = SEVERITY_CONFIG[finding.severity];
  const catConfig = CATEGORY_CONFIG[finding.category];

  return (
    <div className="border border-border rounded-xl bg-surface overflow-hidden">
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-bg/40 transition-colors"
      >
        <SeverityIcon severity={finding.severity} size={10} />
        <div className="flex-1 min-w-0">
          <span className="text-sm font-medium text-ink">{finding.title}</span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-ink3 code-font truncate">
              {finding.file_path}:{finding.line_number}
            </span>
          </div>
        </div>
        <Badge variant="severity" color={sevConfig.color} className="shrink-0">
          {sevConfig.label}
        </Badge>
        {catConfig && (
          <Badge variant="severity" color={catConfig.color} className="shrink-0">
            {catConfig.label}
          </Badge>
        )}
        <ChevronDown
          size={16}
          className={cn(
            "text-ink3 transition-transform shrink-0",
            expanded && "rotate-180"
          )}
        />
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-0 space-y-4 border-t border-border/50">
              {/* Description */}
              <p className="text-sm text-ink2 leading-relaxed mt-4">
                {finding.description}
              </p>

              {/* Code snippet */}
              {finding.code_snippet && (
                <div className="rounded-lg bg-[#1A1917] text-[#E8E6E1] p-4 overflow-x-auto">
                  <pre className="text-xs code-font leading-relaxed">
                    {finding.code_snippet}
                  </pre>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  icon={<Sparkles size={14} />}
                  onClick={() => onFixPrompt(finding.id)}
                >
                  Get Fix Prompt
                </Button>
                {finding.confidence > 0 && (
                  <span className="text-xs text-ink3">
                    {Math.round(finding.confidence * 100)}% confidence
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
