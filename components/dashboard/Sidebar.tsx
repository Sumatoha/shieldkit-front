"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  LayoutDashboard,
  GitFork,
  Scan,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { useUser, useUsage } from "@/lib/hooks/useUser";
import Badge from "@/components/shared/Badge";
import { logout } from "@/lib/auth";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/repos", label: "Repositories", icon: GitFork },
  { href: "/dashboard/scans", label: "Scans", icon: Scan },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useUser();
  const { usage } = useUsage();

  return (
    <aside
      className={cn(
        "h-screen sticky top-0 border-r border-border bg-surface flex flex-col transition-all duration-300",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-16 border-b border-border shrink-0">
        <Shield size={22} className="text-brand-500 shrink-0" />
        {!collapsed && (
          <span className="font-bold text-ink text-sm">ShieldKit</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-brand-50 text-brand-600"
                  : "text-ink2 hover:text-ink hover:bg-bg"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon size={18} className="shrink-0" />
              {!collapsed && item.label}
            </Link>
          );
        })}

        {/* Upgrade CTA */}
        {!collapsed && user?.tier === "free" && (
          <Link
            href="/dashboard/upgrade"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-brand-500 hover:bg-brand-50 transition-colors mt-4"
          >
            <Sparkles size={18} className="shrink-0" />
            Upgrade to Pro
          </Link>
        )}
      </nav>

      {/* Usage + User */}
      {!collapsed && (
        <div className="px-3 py-4 border-t border-border space-y-3">
          {usage && usage.scans_limit < Infinity && (
            <div className="text-xs text-ink3">
              <div className="flex justify-between mb-1">
                <span>Scans</span>
                <span>
                  {usage.scans_used}/{usage.scans_limit}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-bg overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand-500 transition-all"
                  style={{
                    width: `${Math.min(100, (usage.scans_used / usage.scans_limit) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}

          {user && (
            <div className="flex items-center gap-2">
              {user.avatar_url ? (
                <Image
                  src={user.avatar_url}
                  alt={user.github_username}
                  width={28}
                  height={28}
                  className="rounded-full"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-xs font-bold text-brand-600">
                  {user.github_username.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-ink truncate">
                  {user.github_username}
                </p>
              </div>
              <Badge
                variant="tier"
                className={cn(
                  "text-[10px]",
                  user.tier === "free" && "bg-transparent border border-border text-ink3"
                )}
              >
                {user.tier}
              </Badge>
            </div>
          )}
        </div>
      )}

      {/* Collapse + Logout */}
      <div className="px-2 py-2 border-t border-border flex items-center gap-1">
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="p-2 rounded-md text-ink3 hover:text-ink hover:bg-bg transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
        {!collapsed && (
          <button
            onClick={logout}
            className="p-2 rounded-md text-ink3 hover:text-severity-critical hover:bg-severity-critical/10 transition-colors ml-auto"
            aria-label="Log out"
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </aside>
  );
}
