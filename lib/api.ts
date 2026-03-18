import { getToken, logout } from "./auth";
import { API_URL } from "./constants";
import type {
  DashboardStats,
  Dependency,
  Finding,
  FindingFilters,
  FixPromptResponse,
  PaginatedResponse,
  Repo,
  Scan,
  Usage,
  User,
} from "./types";

class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

function buildQuery(params?: Record<string, string | number | undefined>): string {
  if (!params) return "";
  const entries = Object.entries(params).filter(
    (entry): entry is [string, string | number] => entry[1] !== undefined
  );
  if (entries.length === 0) return "";
  return "?" + new URLSearchParams(
    entries.map(([k, v]) => [k, String(v)])
  ).toString();
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    if (res.status === 401) {
      logout();
      throw new ApiClientError(401, "unauthorized", "Session expired");
    }

    let errorBody: { error?: string; code?: string } = {};
    try {
      errorBody = await res.json();
    } catch {
      // non-JSON error response
    }

    throw new ApiClientError(
      res.status,
      errorBody.code ?? "unknown",
      errorBody.error ?? `Request failed with status ${res.status}`
    );
  }

  return res.json() as Promise<T>;
}

export const api = {
  // Auth
  exchangeCode: (code: string) =>
    request<{ token: string; user: User }>("/auth/github/callback", {
      method: "POST",
      body: JSON.stringify({ code }),
    }),

  // User
  getMe: () => request<User>("/me"),
  getUsage: () => request<Usage>("/account/usage"),

  // Repos
  getRepos: () => request<Repo[]>("/repos"),
  getGithubRepos: () => request<Repo[]>("/github/repos"),
  connectRepo: (githubId: number) =>
    request<Repo>("/repos", {
      method: "POST",
      body: JSON.stringify({ github_id: githubId }),
    }),
  disconnectRepo: (repoId: string) =>
    request<void>(`/repos/${repoId}`, { method: "DELETE" }),

  // Scans
  getScans: (page = 1, limit = 20) =>
    request<PaginatedResponse<Scan>>(`/scans${buildQuery({ page, limit })}`),
  getScan: (id: string) => request<Scan>(`/scans/${id}`),
  triggerScan: (repoId: string) =>
    request<Scan>("/scans", {
      method: "POST",
      body: JSON.stringify({ repo_id: repoId }),
    }),

  // Findings
  getFindings: (scanId: string, filters?: FindingFilters) =>
    request<PaginatedResponse<Finding>>(
      `/scans/${scanId}/findings${buildQuery(filters as Record<string, string | number | undefined>)}`
    ),

  // Dependencies
  getDependencies: (scanId: string) =>
    request<Dependency[]>(`/scans/${scanId}/dependencies`),

  // Fix prompts
  generateFix: (findingId: string) =>
    request<FixPromptResponse>(`/findings/${findingId}/fix-prompt`, {
      method: "POST",
    }),

  // Rules
  generateRules: (repoId: string) =>
    request<{ rules: string }>(`/repos/${repoId}/generate-rules`, {
      method: "POST",
    }),

  // Dashboard
  getDashboard: () => request<DashboardStats>("/dashboard"),
} as const;

export { ApiClientError };
