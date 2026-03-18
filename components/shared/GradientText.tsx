import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  from?: string;
  to?: string;
  className?: string;
}

export default function GradientText({
  children,
  from = "#0ABF86",
  to = "#2563EB",
  className,
}: GradientTextProps) {
  return (
    <span
      className={cn("bg-clip-text text-transparent bg-gradient-to-r", className)}
      style={{
        backgroundImage: `linear-gradient(to right, ${from}, ${to})`,
      }}
    >
      {children}
    </span>
  );
}
