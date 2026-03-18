"use client";

import { useState } from "react";
import { useRepos } from "@/lib/hooks/useRepos";
import { api } from "@/lib/api";
import { useToast } from "@/components/shared/Toast";
import RepoCard from "@/components/dashboard/RepoCard";
import EmptyState from "@/components/dashboard/EmptyState";
import Button from "@/components/shared/Button";
import { SkeletonCard } from "@/components/shared/Skeleton";
import { GitFork, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ReposPage() {
  const { repos, isLoading } = useRepos();
  const { toast } = useToast();
  const router = useRouter();
  const [scanningId, setScanningId] = useState<string | null>(null);

  async function handleScan(repoId: string) {
    setScanningId(repoId);
    try {
      const scan = await api.triggerScan(repoId);
      toast("Scan started!", "success");
      router.push(`/dashboard/scans/${scan.id}`);
    } catch (err) {
      toast(
        err instanceof Error ? err.message : "Failed to start scan",
        "error"
      );
    } finally {
      setScanningId(null);
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <EmptyState
        icon={<GitFork size={24} />}
        title="No repositories connected"
        description="Connect your GitHub repositories to start scanning for security vulnerabilities."
        action={
          <Button icon={<Plus size={16} />}>Connect Repository</Button>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink2">
          {repos.length} {repos.length === 1 ? "repository" : "repositories"}{" "}
          connected
        </p>
        <Button size="sm" icon={<Plus size={14} />}>
          Connect Repo
        </Button>
      </div>

      {repos.map((repo) => (
        <RepoCard
          key={repo.id}
          repo={repo}
          onScan={handleScan}
          scanning={scanningId === repo.id}
        />
      ))}
    </div>
  );
}
