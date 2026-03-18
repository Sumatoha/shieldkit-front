"use client";

import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/repos": "Repositories",
  "/dashboard/scans": "Scans",
  "/dashboard/settings": "Settings",
  "/dashboard/upgrade": "Upgrade",
};

function getTitle(pathname: string): string {
  // Exact match first
  if (pageTitles[pathname]) return pageTitles[pathname];
  // Scan detail
  if (pathname.startsWith("/dashboard/scans/")) return "Scan Detail";
  return "Dashboard";
}

export default function Topbar() {
  const pathname = usePathname();
  const title = getTitle(pathname);

  return (
    <header className="h-16 border-b border-border bg-surface/80 backdrop-blur-sm flex items-center px-8 sticky top-0 z-10">
      <h1 className="text-xl font-bold text-ink">{title}</h1>
    </header>
  );
}
