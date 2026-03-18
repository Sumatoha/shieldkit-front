"use client";

import { useState } from "react";
import { useScans } from "@/lib/hooks/useScans";
import Card from "@/components/shared/Card";
import { SkeletonTable } from "@/components/shared/Skeleton";
import EmptyState from "@/components/dashboard/EmptyState";
import SeverityIcon from "@/components/icons/SeverityIcon";
import { Scan, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default function ScansPage() {
  const [page, setPage] = useState(1);
  const { scans, total, isLoading } = useScans(page);
  const totalPages = Math.ceil(total / 20);

  if (isLoading) {
    return (
      <Card>
        <SkeletonTable rows={8} />
      </Card>
    );
  }

  if (scans.length === 0) {
    return (
      <EmptyState
        icon={<Scan size={24} />}
        title="No scans yet"
        description="Trigger a scan from one of your connected repositories to see results here."
        action={
          <Link
            href="/dashboard/repos"
            className="text-sm font-medium text-brand-500 hover:text-brand-600"
          >
            Go to Repositories →
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-6 py-3">
                  Repository
                </th>
                <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-3 py-3">
                  Score
                </th>
                <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-3 py-3">
                  Findings
                </th>
                <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-3 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-3 py-3">
                  Date
                </th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {scans.map((scan) => (
                <tr
                  key={scan.id}
                  className="border-b border-border/50 last:border-0 hover:bg-bg/60 transition-colors"
                >
                  <td className="px-6 py-3">
                    <div>
                      <span className="font-medium text-ink">
                        {scan.repo_full_name}
                      </span>
                      <span className="text-xs text-ink3 ml-2 code-font">
                        {scan.commit_sha.slice(0, 7)}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    {scan.score !== null ? (
                      <span className="score-font font-bold text-ink">
                        {scan.score}
                      </span>
                    ) : (
                      <span className="text-ink3">—</span>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      {scan.critical_count > 0 && (
                        <span className="flex items-center gap-1">
                          <SeverityIcon severity="critical" />
                          <span className="text-xs">{scan.critical_count}</span>
                        </span>
                      )}
                      {scan.high_count > 0 && (
                        <span className="flex items-center gap-1">
                          <SeverityIcon severity="high" />
                          <span className="text-xs">{scan.high_count}</span>
                        </span>
                      )}
                      <span className="text-xs text-ink3">
                        {scan.total_findings}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        scan.status === "completed"
                          ? "text-brand-500"
                          : scan.status === "failed"
                            ? "text-severity-critical"
                            : "text-ink3"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          scan.status === "completed"
                            ? "bg-brand-500"
                            : scan.status === "failed"
                              ? "bg-severity-critical"
                              : "bg-ink3"
                        }`}
                      />
                      {scan.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-xs text-ink3">
                    {formatDate(scan.created_at)}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <Link
                      href={`/dashboard/scans/${scan.id}`}
                      className="text-xs font-medium text-brand-500 hover:text-brand-600 inline-flex items-center gap-1"
                    >
                      View <ArrowRight size={12} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-md text-ink3 hover:text-ink hover:bg-bg disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm text-ink2">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-md text-ink3 hover:text-ink hover:bg-bg disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
