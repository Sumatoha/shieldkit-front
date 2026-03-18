import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "severity" | "tier" | "status";
  color?: string;
  bgColor?: string;
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  color,
  bgColor,
  className,
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase whitespace-nowrap";

  const style = color || bgColor
    ? {
        color: color ?? undefined,
        backgroundColor: bgColor ?? (color ? `${color}1A` : undefined),
      }
    : undefined;

  const variantClasses = {
    default: "bg-bg text-ink2 border border-border",
    severity: "", // uses inline style
    tier: "bg-brand-500 text-white",
    status: "bg-bg text-ink2",
  };

  return (
    <span
      className={cn(baseClasses, variantClasses[variant], className)}
      style={style}
    >
      {children}
    </span>
  );
}
