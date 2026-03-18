"use client";

import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";
import ScoreCard from "./ScoreCard";
import { GitFork, Scan } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Repo } from "@/lib/types";

interface RepoCardProps {
  repo: Repo;
  onScan: (repoId: string) => void;
  scanning?: boolean;
}

export default function RepoCard({ repo, onScan, scanning }: RepoCardProps) {
  return (
    <Card hover className="flex items-center gap-6">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <GitFork size={14} className="text-ink3 shrink-0" />
          <h3 className="text-sm font-semibold text-ink truncate">
            {repo.full_name}
          </h3>
        </div>
        {repo.description && (
          <p className="text-xs text-ink3 truncate mb-2">{repo.description}</p>
        )}
        <div className="flex items-center gap-3 text-xs text-ink3">
          {repo.language && <span>{repo.language}</span>}
          {repo.last_scan_date && (
            <span>Last scan: {formatDate(repo.last_scan_date)}</span>
          )}
        </div>
      </div>

      {repo.last_scan_score !== null && (
        <ScoreCard score={repo.last_scan_score} size={56} />
      )}

      <Button
        variant="secondary"
        size="sm"
        icon={<Scan size={14} />}
        onClick={() => onScan(repo.id)}
        loading={scanning}
      >
        Scan
      </Button>
    </Card>
  );
}
