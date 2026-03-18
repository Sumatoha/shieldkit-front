"use client";

import useSWR from "swr";
import { api } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";

export function useRepos() {
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated() ? "/repos" : null,
    () => api.getRepos()
  );

  return {
    repos: data ?? [],
    error,
    isLoading,
    mutate,
  };
}
