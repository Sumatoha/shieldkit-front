"use client";

import useSWR from "swr";
import { api } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";

export function useScan(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated() && id ? [`/scans/${id}`] : null,
    () => api.getScan(id!),
    {
      refreshInterval: (latestData) =>
        latestData?.status === "running" || latestData?.status === "pending"
          ? 2000
          : 0,
    }
  );

  return {
    scan: data,
    error,
    isLoading,
    mutate,
  };
}
