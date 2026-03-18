"use client";

import { useDashboard } from "@/lib/hooks/useDashboard";
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";
import { SkeletonCard, SkeletonTable } from "@/components/shared/Skeleton";
import EmptyState from "@/components/dashboard/EmptyState";
import SeverityDonut from "@/components/visualizations/SeverityDonut";
import TrendLine from "@/components/visualizations/TrendLine";
import CategoryBreakdown from "@/components/visualizations/CategoryBreakdown";
import SeverityIcon from "@/components/icons/SeverityIcon";
import {
  GitFork,
  Gauge,
  AlertTriangle,
  Scan,
  Plus,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { formatDate, scoreToGrade } from "@/lib/utils";

function MetricCard({
  icon,
  label,
  value,
  suffix,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  suffix?: string;
}) {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg bg-bg flex items-center justify-center text-ink3">
          {icon}
        </div>
        <span className="text-xs font-medium text-ink3 uppercase tracking-wide">
          {label}
        </span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="score-font text-2xl text-ink">{value}</span>
        {suffix && <span className="text-sm text-ink3">{suffix}</span>}
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const { dashboard, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <SkeletonTable rows={5} />
            </Card>
          </div>
          <div>
            <SkeletonCard />
          </div>
        </div>
      </div>
    );
  }

  if (!dashboard || dashboard.connected_repos === 0) {
    return (
      <EmptyState
        icon={<GitFork size={24} />}
        title="No repositories connected"
        description="Connect your first GitHub repository to start scanning for security issues."
        action={
          <Link href="/dashboard/repos">
            <Button icon={<Plus size={16} />}>Connect Repository</Button>
          </Link>
        }
      />
    );
  }

  const grade = scoreToGrade(dashboard.average_score);

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={<GitFork size={16} />}
          label="Repos"
          value={dashboard.connected_repos}
        />
        <MetricCard
          icon={<Gauge size={16} />}
          label="Avg Score"
          value={`${dashboard.average_score} (${grade})`}
        />
        <MetricCard
          icon={<AlertTriangle size={16} />}
          label="Open Findings"
          value={dashboard.open_findings}
        />
        <MetricCard
          icon={<Scan size={16} />}
          label="Scans This Month"
          value={dashboard.scans_this_month}
        />
      </div>

      {/* Main content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent scans table */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-ink">Recent Scans</h2>
              <Link
                href="/dashboard/scans"
                className="text-xs font-medium text-brand-500 hover:text-brand-600"
              >
                View all →
              </Link>
            </div>

            {dashboard.recent_scans.length === 0 ? (
              <p className="text-sm text-ink3 py-8 text-center">
                No scans yet. Trigger your first scan from the repos page.
              </p>
            ) : (
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-6 pb-3">
                        Repository
                      </th>
                      <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-3 pb-3">
                        Score
                      </th>
                      <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-3 pb-3">
                        Findings
                      </th>
                      <th className="text-left text-xs font-medium text-ink3 uppercase tracking-wide px-3 pb-3">
                        Date
                      </th>
                      <th className="px-6 pb-3" />
                    </tr>
                  </thead>
                  <tbody>
                    {dashboard.recent_scans.map((scan) => (
                      <tr
                        key={scan.id}
                        className="border-b border-border/50 last:border-0 hover:bg-bg/60 transition-colors"
                      >
                        <td className="px-6 py-3">
                          <span className="font-medium text-ink">
                            {scan.repo_full_name}
                          </span>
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
                          <div className="flex items-center gap-1.5">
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
                              {scan.total_findings} total
                            </span>
                          </div>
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
            )}
          </Card>

          {/* Score Trend */}
          <Card>
            <h2 className="text-sm font-semibold text-ink mb-4">
              Score Trend
            </h2>
            <TrendLine data={dashboard.score_trend} />
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-sm font-semibold text-ink mb-4">
              Findings by Severity
            </h2>
            <SeverityDonut data={dashboard.severity_breakdown} />
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-ink mb-4">
              Findings by Category
            </h2>
            <CategoryBreakdown data={dashboard.category_breakdown} />
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-ink mb-4">
              Quick Actions
            </h2>
            <div className="space-y-2">
              <Link href="/dashboard/repos" className="block">
                <Button variant="secondary" className="w-full justify-start" icon={<Plus size={16} />}>
                  Connect Repo
                </Button>
              </Link>
              <Link href="/dashboard/scans" className="block">
                <Button variant="secondary" className="w-full justify-start" icon={<Scan size={16} />}>
                  Run Scan
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
