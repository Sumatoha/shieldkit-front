import type { Severity, Tier } from "./constants";

export interface User {
  id: string;
  email: string;
  github_username: string;
  avatar_url: string;
  tier: Tier;
  created_at: string;
}

export interface Repo {
  id: string;
  github_id: number;
  name: string;
  full_name: string;
  owner: string;
  description: string;
  default_branch: string;
  language: string;
  last_scan_score: number | null;
  last_scan_date: string | null;
  connected_at: string;
}

export interface Scan {
  id: string;
  repo_id: string;
  repo_name: string;
  repo_full_name: string;
  branch: string;
  commit_sha: string;
  status: "pending" | "running" | "completed" | "failed";
  score: number | null;
  total_findings: number;
  critical_count: number;
  high_count: number;
  medium_count: number;
  low_count: number;
  info_count: number;
  files_scanned: number;
  duration_ms: number;
  triggered_by: "manual" | "webhook" | "schedule";
  created_at: string;
  completed_at: string | null;
}

export interface Finding {
  id: string;
  scan_id: string;
  severity: Severity;
  category: string;
  title: string;
  description: string;
  file_path: string;
  line_number: number;
  code_snippet: string;
  fix_prompt: string | null;
  status: "open" | "fixed" | "ignored";
  confidence: number;
  created_at: string;
}

export interface Dependency {
  name: string;
  version: string;
  latest_version: string | null;
  is_direct: boolean;
  is_dev: boolean;
  license: string;
  vulnerabilities: DependencyVulnerability[];
  dependencies: string[];
}

export interface DependencyVulnerability {
  id: string;
  severity: Severity;
  title: string;
  description: string;
  fixed_in: string | null;
}

export interface DashboardStats {
  connected_repos: number;
  average_score: number;
  open_findings: number;
  scans_this_month: number;
  recent_scans: Scan[];
  severity_breakdown: Record<Severity, number>;
  category_breakdown: Record<string, number>;
  score_trend: Array<{ date: string; score: number }>;
}

export interface Usage {
  tier: Tier;
  scans_used: number;
  scans_limit: number;
  fix_prompts_used: number;
  fix_prompts_limit: number;
  repos_used: number;
  repos_limit: number;
}

export interface FixPromptResponse {
  finding_id: string;
  prompt: string;
  cursor_prompt: string;
  claude_code_prompt: string;
  confidence: number;
}

export interface ApiError {
  error: string;
  code: string;
  status: number;
}

export interface FindingFilters {
  severity?: Severity;
  category?: string;
  status?: "open" | "fixed" | "ignored";
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
