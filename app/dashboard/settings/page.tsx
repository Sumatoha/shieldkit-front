"use client";

import Image from "next/image";
import { useUser, useUsage } from "@/lib/hooks/useUser";
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";
import TierBadge from "@/components/dashboard/TierBadge";
import UsageBar from "@/components/dashboard/UsageBar";
import { SkeletonCard } from "@/components/shared/Skeleton";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const { user, isLoading: userLoading } = useUser();
  const { usage, isLoading: usageLoading } = useUsage();

  if (userLoading || usageLoading) {
    return (
      <div className="space-y-6 max-w-2xl">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Account */}
      <Card>
        <h2 className="text-sm font-semibold text-ink mb-4">Account</h2>
        {user && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {user.avatar_url ? (
                <Image
                  src={user.avatar_url}
                  alt={user.github_username}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-lg font-bold text-brand-600">
                  {user.github_username.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-medium text-ink">{user.github_username}</p>
                <p className="text-sm text-ink3">{user.email}</p>
              </div>
              <TierBadge tier={user.tier} className="ml-auto" />
            </div>
          </div>
        )}
      </Card>

      {/* Usage */}
      {usage && (
        <Card>
          <h2 className="text-sm font-semibold text-ink mb-4">Usage</h2>
          <div className="space-y-4">
            <UsageBar
              used={usage.scans_used}
              limit={usage.scans_limit}
              label="Scans this month"
            />
            <UsageBar
              used={usage.fix_prompts_used}
              limit={usage.fix_prompts_limit}
              label="Fix prompts this month"
            />
            <UsageBar
              used={usage.repos_used}
              limit={usage.repos_limit}
              label="Connected repositories"
            />
          </div>

          {user?.tier === "free" && (
            <div className="mt-6 pt-4 border-t border-border">
              <Link href="/dashboard/upgrade">
                <Button size="sm">Upgrade to Pro</Button>
              </Link>
            </div>
          )}
        </Card>
      )}

      {/* Billing */}
      <Card>
        <h2 className="text-sm font-semibold text-ink mb-4">Billing</h2>
        <p className="text-sm text-ink2 mb-4">
          Manage your subscription and payment methods.
        </p>
        <Button
          variant="secondary"
          size="sm"
          icon={<ExternalLink size={14} />}
        >
          Manage Billing
        </Button>
      </Card>

      {/* Danger Zone */}
      <Card>
        <h2 className="text-sm font-semibold text-severity-critical mb-4">
          Danger Zone
        </h2>
        <p className="text-sm text-ink2 mb-4">
          Disconnect your GitHub account and delete all data.
        </p>
        <Button variant="danger" size="sm">
          Delete Account
        </Button>
      </Card>
    </div>
  );
}
