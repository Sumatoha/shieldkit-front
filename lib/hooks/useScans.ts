"use client";

import useSWR from "swr";
import { api } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";

export function useScans(page = 1, limit = 20) {
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated() ? ["/scans", page, limit] : null,
    () => api.getScans(page, limit)
  );

  return {
    scans: data?.data ?? [],
    total: data?.total ?? 0,
    error,
    isLoading,
    mutate,
  };
}
