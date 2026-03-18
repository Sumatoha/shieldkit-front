"use client";

import useSWR from "swr";
import { api } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";
import type { FindingFilters } from "@/lib/types";

export function useFindings(scanId: string | null, filters?: FindingFilters) {
  const key =
    isAuthenticated() && scanId
      ? [`/scans/${scanId}/findings`, JSON.stringify(filters)]
      : null;

  const { data, error, isLoading, mutate } = useSWR(key, () =>
    api.getFindings(scanId!, filters)
  );

  return {
    findings: data?.data ?? [],
    total: data?.total ?? 0,
    error,
    isLoading,
    mutate,
  };
}
