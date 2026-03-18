export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api/v1";

export const SEVERITY_ORDER = ["critical", "high", "medium", "low", "info"] as const;
export type Severity = (typeof SEVERITY_ORDER)[number];

export const SEVERITY_CONFIG: Record<Severity, { label: string; color: string; bgClass: string; textClass: string }> = {
  critical: { label: "Critical", color: "#DC2626", bgClass: "bg-severity-critical/10", textClass: "text-severity-critical" },
  high: { label: "High", color: "#EA580C", bgClass: "bg-severity-high/10", textClass: "text-severity-high" },
  medium: { label: "Medium", color: "#D97706", bgClass: "bg-severity-medium/10", textClass: "text-severity-medium" },
  low: { label: "Low", color: "#2563EB", bgClass: "bg-severity-low/10", textClass: "text-severity-low" },
  info: { label: "Info", color: "#6B7280", bgClass: "bg-severity-info/10", textClass: "text-severity-info" },
};

export const CATEGORY_CONFIG: Record<string, { label: string; color: string }> = {
  secret: { label: "Secrets", color: "#7C3AED" },
  dependency: { label: "Dependencies", color: "#2563EB" },
  sast: { label: "Code Analysis", color: "#DB2777" },
  iac: { label: "Infrastructure", color: "#0891B2" },
  config: { label: "Configuration", color: "#6B7280" },
};

export const TIER_LIMITS = {
  free: { scansPerMonth: 3, fixPromptsPerMonth: 3, repos: 1 },
  pro: { scansPerMonth: Infinity, fixPromptsPerMonth: Infinity, repos: 10 },
  team: { scansPerMonth: Infinity, fixPromptsPerMonth: Infinity, repos: 50 },
} as const;

export type Tier = keyof typeof TIER_LIMITS;
