"use client";

import useSWR from "swr";
import { api } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";

export function useDashboard() {
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated() ? "/dashboard" : null,
    () => api.getDashboard()
  );

  return {
    dashboard: data,
    error,
    isLoading,
    mutate,
  };
}
