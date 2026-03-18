"use client";

import useSWR from "swr";
import { api } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";

export function useUser() {
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated() ? "/me" : null,
    () => api.getMe()
  );

  return {
    user: data,
    error,
    isLoading,
    mutate,
  };
}

export function useUsage() {
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated() ? "/account/usage" : null,
    () => api.getUsage()
  );

  return {
    usage: data,
    error,
    isLoading,
    mutate,
  };
}
