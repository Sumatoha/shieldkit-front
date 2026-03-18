"use client";

import useSWR from "swr";
import { api } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";

export function useDependencies(scanId: string | null) {
  const { data, error, isLoading } = useSWR(
    isAuthenticated() && scanId ? [`/scans/${scanId}/dependencies`] : null,
    () => api.getDependencies(scanId!)
  );

  return {
    dependencies: data ?? [],
    error,
    isLoading,
  };
}
