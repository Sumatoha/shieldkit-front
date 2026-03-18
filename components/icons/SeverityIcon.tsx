import { SEVERITY_CONFIG, type Severity } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SeverityIconProps {
  severity: Severity;
  size?: number;
  pulse?: boolean;
  className?: string;
}

export default function SeverityIcon({
  severity,
  size = 8,
  pulse = false,
  className,
}: SeverityIconProps) {
  const config = SEVERITY_CONFIG[severity];
  const shouldPulse = pulse || severity === "critical";

  return (
    <span
      className={cn(
        "inline-block rounded-full shrink-0",
        shouldPulse && "animate-pulse-critical",
        className
      )}
      style={{
        width: size,
        height: size,
        backgroundColor: config.color,
      }}
      aria-label={config.label}
      role="img"
    />
  );
}
