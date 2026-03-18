"use client";

import { useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { useScan } from "@/lib/hooks/useScan";
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";
import Badge from "@/components/shared/Badge";
import Skeleton from "@/components/shared/Skeleton";
import ScoreCard from "@/components/dashboard/ScoreCard";
import ScanProgress from "@/components/dashboard/ScanProgress";
import FindingsTable from "@/components/dashboard/FindingsTable";
import FixPromptModal from "@/components/dashboard/FixPromptModal";
import SeverityIcon from "@/components/icons/SeverityIcon";
import { SEVERITY_CONFIG, SEVERITY_ORDER } from "@/lib/constants";
import { formatDate, truncateHash, cn } from "@/lib/utils";
import {
  Download,
  FileCode2,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import type { Finding } from "@/lib/types";

type Tab = "findings" | "dependencies" | "heatmap";

export default function ScanDetailPage() {
  const params = useParams();
  const scanId = typeof params.id === "string" ? params.id : "";
  const { scan, isLoading } = useScan(scanId);
  const [activeTab, setActiveTab] = useState<Tab>("findings");
  const [fixModalOpen, setFixModalOpen] = useState(false);
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(null);

  const handleFixPrompt = useCallback((findingId: string) => {
    // We'll pass a minimal Finding object; the modal fetches the full fix
    setSelectedFinding({
      id: findingId,
      scan_id: scanId,
      severity: "info",
      category: "",
      title: "",
      description: "",
      file_path: "",
      line_number: 0,
      code_snippet: "",
      fix_prompt: null,
      status: "open",
      confidence: 0,
      created_at: "",
    });
    setFixModalOpen(true);
  }, [scanId]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-6 w-64" />
        <div className="flex gap-6">
          <Skeleton className="h-40 w-40 rounded-xl" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
      </div>
    );
  }

  if (!scan) {
    return (
      <div className="text-center py-20">
        <p className="text-ink2">Scan not found.</p>
        <Link
          href="/dashboard/scans"
          className="text-sm font-medium text-brand-500 hover:text-brand-600 mt-2 inline-block"
        >
          ← Back to scans
        </Link>
      </div>
    );
  }

  const isRunning = scan.status === "pending" || scan.status === "running";

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-ink3">
        <Link href="/dashboard" className="hover:text-ink transition-colors">
          Dashboard
        </Link>
        <ChevronRight size={12} />
        <Link
          href="/dashboard/scans"
          className="hover:text-ink transition-colors"
        >
          Scans
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink2">
          {scan.repo_full_name} @ {truncateHash(scan.commit_sha)}
        </span>
      </nav>

      {/* Running state */}
      {isRunning && (
        <Card>
          <ScanProgress status={scan.status} />
        </Card>
      )}

      {/* Hero row */}
      {!isRunning && scan.score !== null && (
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Score gauge */}
          <ScoreCard score={scan.score} size={160} />

          {/* Severity summary */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap gap-2">
              {SEVERITY_ORDER.map((sev) => {
                const count =
                  sev === "critical"
                    ? scan.critical_count
                    : sev === "high"
                      ? scan.high_count
                      : sev === "medium"
                        ? scan.medium_count
                        : sev === "low"
                          ? scan.low_count
                          : scan.info_count;
                return (
                  <Badge
                    key={sev}
                    variant="severity"
                    color={SEVERITY_CONFIG[sev].color}
                  >
                    <SeverityIcon severity={sev} size={6} className="mr-1" />
                    {count} {SEVERITY_CONFIG[sev].label}
                  </Badge>
                );
              })}
            </div>

            <p className="text-sm text-ink2">
              Scanned{" "}
              <span className="font-medium text-ink">
                {scan.files_scanned} files
              </span>{" "}
              in{" "}
              <span className="font-medium text-ink">
                {(scan.duration_ms / 1000).toFixed(1)}s
              </span>
            </p>

            <div className="text-xs text-ink3 space-y-1">
              <p>
                Branch:{" "}
                <span className="code-font text-ink2">{scan.branch}</span>
              </p>
              <p>
                Commit:{" "}
                <span className="code-font text-ink2">
                  {truncateHash(scan.commit_sha)}
                </span>
              </p>
              <p>Date: {formatDate(scan.created_at)}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Download size={14} />}>
                Export Markdown
              </Button>
              <Button variant="secondary" size="sm" icon={<FileCode2 size={14} />}>
                Generate Rules
              </Button>
              <Button variant="secondary" size="sm" icon={<RefreshCw size={14} />}>
                Re-scan
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      {!isRunning && (
        <>
          <div className="border-b border-border">
            <nav className="flex gap-6 -mb-px">
              {(
                [
                  { key: "findings", label: `Findings (${scan.total_findings})` },
                  { key: "dependencies", label: "Dependencies" },
                  { key: "heatmap", label: "Heatmap" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "pb-3 text-sm font-medium border-b-2 transition-colors",
                    activeTab === tab.key
                      ? "border-brand-500 text-ink"
                      : "border-transparent text-ink3 hover:text-ink2"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab content */}
          {activeTab === "findings" && (
            <FindingsTable scanId={scanId} onFixPrompt={handleFixPrompt} />
          )}
          {activeTab === "dependencies" && (
            <Card>
              <p className="text-sm text-ink3 text-center py-12">
                Dependency visualization — coming in Phase 7
              </p>
            </Card>
          )}
          {activeTab === "heatmap" && (
            <Card>
              <p className="text-sm text-ink3 text-center py-12">
                Security heatmap — coming in Phase 7
              </p>
            </Card>
          )}
        </>
      )}

      {/* Fix Prompt Modal */}
      <FixPromptModal
        open={fixModalOpen}
        onClose={() => {
          setFixModalOpen(false);
          setSelectedFinding(null);
        }}
        finding={selectedFinding}
      />
    </div>
  );
}
